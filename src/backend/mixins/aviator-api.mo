import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import UserTypes "../types/user";
import AviatorTypes "../types/aviator";
import WalletTypes "../types/wallet";
import AviatorLib "../lib/aviator";

mixin (
  users : List.List<UserTypes.User>,
  sessions : Map.Map<Text, Nat>,
  aviatorRounds : List.List<AviatorTypes.Round>,
  aviatorBets : List.List<AviatorTypes.AviatorBet>,
  aviatorState : {
    var nextRoundId : Nat;
    var nextBetId : Nat;
    var currentRoundId : Nat; // 0 means no active round
    var manualCrashOverride : ?Nat;
  },
  transactions : List.List<WalletTypes.Transaction>,
  txState : { var nextTxId : Nat },
  adminState : { var adminSessionToken : ?Text }
) {
  func isAdminAuthAviator(token : Text) : Bool {
    switch (adminState.adminSessionToken) {
      case (?t) t == token;
      case null false;
    };
  };
  func resolveAviatorUser(token : Text) : ?UserTypes.User {
    switch (sessions.get(token)) {
      case null null;
      case (?uid) users.find(func(u) { u.id == uid });
    };
  };

  func recordAviatorTx(userId : Nat, kind : WalletTypes.TxKind, amount : Nat, note : Text) {
    let tx : WalletTypes.Transaction = {
      id = txState.nextTxId;
      userId;
      kind;
      amount;
      note;
      createdAt = Time.now();
    };
    transactions.add(tx);
    txState.nextTxId += 1;
  };

  func currentAviatorRound() : ?AviatorTypes.Round {
    if (aviatorState.currentRoundId == 0) return null;
    aviatorRounds.find(func(r) { r.id == aviatorState.currentRoundId });
  };

  /// Get the current Aviator round (public view)
  public shared query func getAviatorRound() : async ?AviatorTypes.RoundPublic {
    switch (currentAviatorRound()) {
      case null null;
      case (?r) ?AviatorLib.toPublic(r);
    };
  };

  /// Get last N completed Aviator rounds (history)
  public shared query func getAviatorHistory(count : Nat) : async [AviatorTypes.RoundSummary] {
    let result = List.empty<AviatorTypes.RoundSummary>();
    var collected = 0;
    // Iterate in reverse order (newest first)
    aviatorRounds.reverseForEach(func(r) {
      if (collected < count) {
        switch (r.phase) {
          case (#crashed) {
            result.add(AviatorLib.toSummary(r));
            collected += 1;
          };
          case _ {};
        };
      };
    });
    result.toArray();
  };

  /// Admin: start a new Aviator round (moves from waiting to flying)
  public shared func aviatorStartRound(adminToken : Text) : async { #ok : Nat; #err : Text } {
    if (not isAdminAuthAviator(adminToken)) { return #err "Not authorized" };
    switch (currentAviatorRound()) {
      case (?r) {
        switch (r.phase) {
          case (#flying) { return #err "A round is already flying" };
          case _ {};
        };
      };
      case null {};
    };
    let now = Time.now();
    let roundId = aviatorState.nextRoundId;
    let seed = (roundId * 1_664_525 + (if (now < 0) 0 else now.toNat())) % 4_294_967_296;
    let crashPoint = switch (aviatorState.manualCrashOverride) {
      case (?cp) cp;
      case null AviatorLib.generateCrashPoint(seed);
    };
    aviatorState.manualCrashOverride := null;
    let round : AviatorTypes.Round = {
      id = roundId;
      crashPoint;
      startTime = now;
      crashTime = null;
      phase = #flying;
      manualCrashOverride = null;
    };
    aviatorRounds.add(round);
    aviatorState.nextRoundId += 1;
    aviatorState.currentRoundId := roundId;
    #ok(roundId);
  };

  /// Admin: crash the current round at a given multiplier
  public shared func aviatorCrashRound(adminToken : Text, finalMultiplierX100 : Nat) : async { #ok; #err : Text } {
    if (not isAdminAuthAviator(adminToken)) { return #err "Not authorized" };
    switch (currentAviatorRound()) {
      case null { #err "No active round" };
      case (?round) {
        switch (round.phase) {
          case (#flying) {
            let now = Time.now();
            let actualCrash = if (finalMultiplierX100 < 100) 100 else finalMultiplierX100;
            aviatorRounds.mapInPlace(func(r) {
              if (r.id == round.id) {
                { r with phase = #crashed; crashTime = ?now; crashPoint = actualCrash };
              } else r;
            });
            aviatorBets.mapInPlace(func(bet) {
              if (bet.roundId == round.id and not bet.settled) {
                switch (users.find(func(u) { u.id == bet.userId })) {
                  case null {};
                  case (?u) { recordAviatorTx(u.id, #betLost, bet.amount, "Aviator: crashed") };
                };
                { bet with settled = true; won = ?false; payout = 0 };
              } else bet;
            });
            aviatorState.currentRoundId := 0;
            #ok;
          };
          case _ { #err "Round is not flying" };
        };
      };
    };
  };

  /// Place a bet on the current flying round
  public shared func placeAviatorBet(token : Text, req : AviatorTypes.AviatorBetRequest) : async AviatorTypes.AviatorResult {
    switch (resolveAviatorUser(token)) {
      case null { #err "Not authenticated" };
      case (?user) {
        switch (currentAviatorRound()) {
          case null { #err "No active round" };
          case (?round) {
            switch (round.phase) {
              case (#flying) {
                if (user.balance < req.amount) {
                  return #err "Insufficient balance";
                };
                user.balance -= req.amount;
                recordAviatorTx(user.id, #betPlaced, req.amount, "Aviator: bet placed");
                let bet : AviatorTypes.AviatorBet = {
                  id = aviatorState.nextBetId;
                  userId = user.id;
                  roundId = round.id;
                  amount = req.amount;
                  placedAt = Time.now();
                  cashOutMultiplier = null;
                  settled = false;
                  won = null;
                  payout = 0;
                };
                aviatorBets.add(bet);
                aviatorState.nextBetId += 1;
                #ok(bet.id);
              };
              case _ { #err "Round is not accepting bets" };
            };
          };
        };
      };
    };
  };

  /// Cash out an active Aviator bet at the current multiplier
  public shared func cashOutAviator(token : Text, req : AviatorTypes.CashOutRequest) : async AviatorTypes.AviatorResult {
    switch (resolveAviatorUser(token)) {
      case null { #err "Not authenticated" };
      case (?user) {
        // Find the bet
        switch (aviatorBets.find(func(b) { b.id == req.betId and b.userId == user.id })) {
          case null { #err "Bet not found" };
          case (?bet) {
            if (bet.settled) { return #err "Bet already settled" };
            // Verify round is still flying
            switch (aviatorRounds.find(func(r) { r.id == bet.roundId })) {
              case null { #err "Round not found" };
              case (?round) {
                switch (round.phase) {
                  case (#flying) {
                    // Clamp to crash point if multiplier exceeds it
                    let mult = if (req.multiplierX100 > round.crashPoint) round.crashPoint else req.multiplierX100;
                    let payout = AviatorLib.calcPayout(bet.amount, mult);
                    // Credit user
                    user.balance += payout;
                    recordAviatorTx(user.id, #betWon, payout, "Aviator: cashed out");
                    // Update bet
                    aviatorBets.mapInPlace(func(b) {
                      if (b.id == bet.id) {
                        { b with settled = true; won = ?true; cashOutMultiplier = ?mult; payout };
                      } else b;
                    });
                    #ok(payout);
                  };
                  case (#crashed) { #err "Round already crashed" };
                  case _ { #err "Round not active" };
                };
              };
            };
          };
        };
      };
    };
  };

  /// Admin: set crash multiplier override for the next round
  public shared func aviatorSetOverride(adminToken : Text, crashPointX100 : Nat) : async { #ok; #err : Text } {
    if (not isAdminAuthAviator(adminToken)) { return #err "Not authorized" };
    aviatorState.manualCrashOverride := ?crashPointX100;
    #ok;
  };

  /// Admin: clear override
  public shared func aviatorClearOverride(adminToken : Text) : async { #ok; #err : Text } {
    if (not isAdminAuthAviator(adminToken)) { return #err "Not authorized" };
    aviatorState.manualCrashOverride := null;
    #ok;
  };

  /// Get my Aviator bets
  public shared query func getMyAviatorBets(token : Text) : async { #ok : [AviatorTypes.AviatorBet]; #err : Text } {
    switch (resolveAviatorUser(token)) {
      case null { #err "Not authenticated" };
      case (?user) {
        let uid = user.id;
        #ok(aviatorBets.filter(func(b) { b.userId == uid }).toArray());
      };
    };
  };
};
