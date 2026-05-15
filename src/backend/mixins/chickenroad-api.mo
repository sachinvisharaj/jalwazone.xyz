import List "mo:core/List";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import UserTypes "../types/user";
import CRTypes "../types/chickenroad";
import WalletTypes "../types/wallet";
import CRLib "../lib/chickenroad";

mixin (
  users : List.List<UserTypes.User>,
  sessions : Map.Map<Text, Nat>,
  crRounds : List.List<CRTypes.CRRound>,
  crBets : List.List<CRTypes.CRBet>,
  crState : {
    var nextRoundId : Nat;
    var nextBetId : Nat;
    var currentRoundId : Nat;
    var manualObstacleOverride : ?[Nat];
  },
  transactions : List.List<WalletTypes.Transaction>,
  txState : { var nextTxId : Nat },
  adminState : { var adminSessionToken : ?Text }
) {
  func isAdminAuthCR(token : Text) : Bool {
    switch (adminState.adminSessionToken) {
      case (?t) t == token;
      case null false;
    };
  };
  func resolveCRUser(token : Text) : ?UserTypes.User {
    switch (sessions.get(token)) {
      case null null;
      case (?uid) users.find(func(u) { u.id == uid });
    };
  };

  func recordCRTx(userId : Nat, kind : WalletTypes.TxKind, amount : Nat, note : Text) {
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

  func currentCRRound() : ?CRTypes.CRRound {
    if (crState.currentRoundId == 0) return null;
    crRounds.find(func(r) { r.id == crState.currentRoundId });
  };

  /// Get current Chicken Road round (public view)
  public shared query func getChickenRoadRound() : async ?CRTypes.CRRoundPublic {
    switch (currentCRRound()) {
      case null null;
      case (?r) ?CRLib.toPublic(r);
    };
  };

  /// Get last N completed Chicken Road rounds (history)
  public shared query func getChickenRoadHistory(count : Nat) : async [CRTypes.CRRoundSummary] {
    let result = List.empty<CRTypes.CRRoundSummary>();
    var collected = 0;
    crRounds.reverseForEach(func(r) {
      if (collected < count) {
        switch (r.phase) {
          case (#ended) {
            result.add(CRLib.toSummary(r));
            collected += 1;
          };
          case _ {};
        };
      };
    });
    result.toArray();
  };

  /// Admin: start a new Chicken Road round
  public shared func crStartRound(adminToken : Text) : async { #ok : Nat; #err : Text } {
    if (not isAdminAuthCR(adminToken)) {
      switch (resolveCRUser(adminToken)) {
        case null { return #err "Not authorized" };
        case (?admin) {
          if (not admin.isAdmin) { return #err "Not authorized" };
        };
      };
    };
    switch (currentCRRound()) {
      case (?r) {
        switch (r.phase) {
          case (#active) { return #err "A round is already active" };
          case _ {};
        };
      };
      case null {};
    };
    let now = Time.now();
    let roundId = crState.nextRoundId;
    let totalLanes = CRLib.defaultLanes();
    let seed = (roundId * 1_664_525 + (if (now < 0) 0 else now.toNat())) % 4_294_967_296;
    let obstacleLanes = switch (crState.manualObstacleOverride) {
      case (?obs) obs;
      case null CRLib.generateObstacleLanes(seed, totalLanes, CRLib.defaultObstacleCount());
    };
    crState.manualObstacleOverride := null;
    let round : CRTypes.CRRound = {
      id = roundId;
      totalLanes;
      obstacleLanes;
      phase = #active;
      startTime = now;
      endTime = null;
      manualObstacleOverride = null;
    };
    crRounds.add(round);
    crState.nextRoundId += 1;
    crState.currentRoundId := roundId;
    #ok(roundId);
  };

  /// Admin: end the current Chicken Road round
  public shared func crEndRound(adminToken : Text) : async { #ok; #err : Text } {
    if (not isAdminAuthCR(adminToken)) {
      switch (resolveCRUser(adminToken)) {
        case null { return #err "Not authorized" };
        case (?admin) {
          if (not admin.isAdmin) { return #err "Not authorized" };
        };
      };
    };
    switch (currentCRRound()) {
      case null { #err "No active round" };
      case (?round) {
        switch (round.phase) {
          case (#active) {
            let now = Time.now();
            crRounds.mapInPlace(func(r) {
              if (r.id == round.id) { { r with phase = #ended; endTime = ?now } } else r;
            });
            // Settle all unsettled bets — those still in the round lose
            crBets.mapInPlace(func(bet) {
              if (bet.roundId == round.id and not bet.settled) {
                switch (users.find(func(u) { u.id == bet.userId })) {
                  case null {};
                  case (?u) { recordCRTx(u.id, #betLost, bet.amount, "Chicken Road: round ended") };
                };
                { bet with settled = true; won = ?false; payout = 0 };
              } else bet;
            });
            crState.currentRoundId := 0;
            #ok;
          };
          case _ { #err "Round is not active" };
        };
      };
    };
  };

  /// Place a bet on the current Chicken Road round
  public shared func placeChickenRoadBet(token : Text, req : CRTypes.CRBetRequest) : async CRTypes.CRResult {
    switch (resolveCRUser(token)) {
      case null { #err "Not authenticated" };
      case (?user) {
        switch (currentCRRound()) {
          case null { #err "No active round" };
          case (?round) {
            switch (round.phase) {
              case (#active) {
                if (user.balance < req.amount) {
                  return #err "Insufficient balance";
                };
                // Check user doesn't already have an active bet this round
                switch (crBets.find(func(b) { b.userId == user.id and b.roundId == round.id and not b.settled })) {
                  case (?_) { return #err "Already have an active bet in this round" };
                  case null {};
                };
                user.balance -= req.amount;
                recordCRTx(user.id, #betPlaced, req.amount, "Chicken Road: bet placed");
                let bet : CRTypes.CRBet = {
                  id = crState.nextBetId;
                  userId = user.id;
                  roundId = round.id;
                  amount = req.amount;
                  placedAt = Time.now();
                  currentLane = 0;
                  cashedOut = false;
                  cashOutLane = null;
                  settled = false;
                  won = null;
                  payout = 0;
                };
                crBets.add(bet);
                crState.nextBetId += 1;
                #ok(bet.id);
              };
              case _ { #err "Round is not active" };
            };
          };
        };
      };
    };
  };

  /// Hop to next lane in Chicken Road
  public shared func chickenRoadHop(token : Text, req : CRTypes.CRHopRequest) : async CRTypes.CRHopResult {
    switch (resolveCRUser(token)) {
      case null { #err "Not authenticated" };
      case (?user) {
        switch (crBets.find(func(b) { b.id == req.betId and b.userId == user.id })) {
          case null { #err "Bet not found" };
          case (?bet) {
            if (bet.settled or bet.cashedOut) { return #err "Bet already settled" };
            switch (crRounds.find(func(r) { r.id == bet.roundId })) {
              case null { #err "Round not found" };
              case (?round) {
                switch (round.phase) {
                  case (#active) {
                    let nextLane = bet.currentLane + 1;
                    if (nextLane > round.totalLanes) {
                      return #err "Already at the end";
                    };
                    // Check for obstacle (0-indexed lane)
                    if (CRLib.hasObstacle(nextLane - 1, round.obstacleLanes)) {
                      // Crashed!
                      crBets.mapInPlace(func(b) {
                        if (b.id == bet.id) {
                          { b with settled = true; won = ?false; payout = 0; currentLane = nextLane };
                        } else b;
                      });
                      recordCRTx(user.id, #betLost, bet.amount, "Chicken Road: hit obstacle");
                      #crashed nextLane;
                    } else {
                      // Safe hop
                      crBets.mapInPlace(func(b) {
                        if (b.id == bet.id) { { b with currentLane = nextLane } } else b;
                      });
                      // If reached last lane, auto cash out
                      if (nextLane == round.totalLanes) {
                        let payout = CRLib.calcPayout(bet.amount, nextLane);
                        user.balance += payout;
                        recordCRTx(user.id, #betWon, payout, "Chicken Road: finished all lanes");
                        crBets.mapInPlace(func(b) {
                          if (b.id == bet.id) {
                            { b with settled = true; won = ?true; cashedOut = true; cashOutLane = ?nextLane; payout };
                          } else b;
                        });
                        #cashedOut payout;
                      } else {
                        #safe nextLane;
                      };
                    };
                  };
                  case _ { #err "Round is not active" };
                };
              };
            };
          };
        };
      };
    };
  };

  /// Cash out from a Chicken Road bet at current lane
  public shared func cashOutChickenRoad(token : Text, betId : Nat) : async CRTypes.CRResult {
    switch (resolveCRUser(token)) {
      case null { #err "Not authenticated" };
      case (?user) {
        switch (crBets.find(func(b) { b.id == betId and b.userId == user.id })) {
          case null { #err "Bet not found" };
          case (?bet) {
            if (bet.settled or bet.cashedOut) { return #err "Bet already settled" };
            if (bet.currentLane == 0) { return #err "Must hop at least one lane before cashing out" };
            switch (crRounds.find(func(r) { r.id == bet.roundId })) {
              case null { #err "Round not found" };
              case (?round) {
                switch (round.phase) {
                  case (#active) {
                    let payout = CRLib.calcPayout(bet.amount, bet.currentLane);
                    user.balance += payout;
                    recordCRTx(user.id, #betWon, payout, "Chicken Road: cashed out");
                    crBets.mapInPlace(func(b) {
                      if (b.id == bet.id) {
                        { b with settled = true; won = ?true; cashedOut = true; cashOutLane = ?bet.currentLane; payout };
                      } else b;
                    });
                    #ok(payout);
                  };
                  case _ { #err "Round is not active" };
                };
              };
            };
          };
        };
      };
    };
  };

  /// Admin: set manual obstacle override for next round
  public shared func crSetObstacleOverride(adminToken : Text, obstacleLanes : [Nat]) : async { #ok; #err : Text } {
    if (isAdminAuthCR(adminToken)) {
      crState.manualObstacleOverride := ?obstacleLanes;
      return #ok;
    };
    switch (resolveCRUser(adminToken)) {
      case null { #err "Not authorized" };
      case (?admin) {
        if (not admin.isAdmin) { return #err "Not authorized" };
        crState.manualObstacleOverride := ?obstacleLanes;
        #ok;
      };
    };
  };

  /// Admin: clear obstacle override
  public shared func crClearObstacleOverride(adminToken : Text) : async { #ok; #err : Text } {
    if (isAdminAuthCR(adminToken)) {
      crState.manualObstacleOverride := null;
      return #ok;
    };
    switch (resolveCRUser(adminToken)) {
      case null { #err "Not authorized" };
      case (?admin) {
        if (not admin.isAdmin) { return #err "Not authorized" };
        crState.manualObstacleOverride := null;
        #ok;
      };
    };
  };

  /// Get my Chicken Road bets
  public shared query func getMyChickenRoadBets(token : Text) : async { #ok : [CRTypes.CRBet]; #err : Text } {
    switch (resolveCRUser(token)) {
      case null { #err "Not authenticated" };
      case (?user) {
        let uid = user.id;
        #ok(crBets.filter(func(b) { b.userId == uid }).toArray());
      };
    };
  };
};
