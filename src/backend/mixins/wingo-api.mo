import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import UserTypes "../types/user";
import WinGoTypes "../types/wingo";
import WalletTypes "../types/wallet";
import WinGoLib "../lib/wingo";

mixin (
  users : List.List<UserTypes.User>,
  sessions : Map.Map<Text, Nat>,
  bets : List.List<WinGoTypes.Bet>,
  periods : Map.Map<Text, WinGoTypes.Period>,
  betState : { var nextBetId : Nat },
  transactions : List.List<WalletTypes.Transaction>,
  txState : { var nextTxId : Nat },
  adminState : { var adminSessionToken : ?Text }
) {
  func isAdminAuthWingo(token : Text) : Bool {
    switch (adminState.adminSessionToken) {
      case (?t) t == token;
      case null false;
    };
  };
  func periodKey(pt : WinGoTypes.PeriodType, num : Nat) : Text {
    let tag = switch pt {
      case (#sec30) "sec30";
      case (#min1) "min1";
      case (#min3) "min3";
      case (#min5) "min5";
    };
    tag # "_" # num.toText();
  };

  func resolveWingoUser(token : Text) : ?UserTypes.User {
    switch (sessions.get(token)) {
      case null null;
      case (?uid) users.find(func(u) { u.id == uid });
    };
  };

  /// Compute the current period number and start/end times for a period type
  func computeCurrentPeriod(pt : WinGoTypes.PeriodType) : (Nat, Int, Int) {
    let durNs = WinGoLib.periodDurationNs(pt);
    let now = Time.now();
    let nowNat = if (now < 0) 0 else now.toNat();
    let periodNum = nowNat / durNs;
    let startNs = (periodNum * durNs).toInt();
    let endNs = ((periodNum + 1) * durNs).toInt();
    (periodNum, startNs, endNs);
  };

  /// Ensure period record exists in map; returns mutable reference to it
  func getOrCreatePeriod(pt : WinGoTypes.PeriodType) : WinGoTypes.Period {
    let (num, startNs, endNs) = computeCurrentPeriod(pt);
    let key = periodKey(pt, num);
    switch (periods.get(key)) {
      case (?p) p;
      case null {
        let p : WinGoTypes.Period = {
          periodType = pt;
          periodNumber = num;
          startTime = startNs;
          endTime = endNs;
          result = null;
          manualOverride = null;
        };
        periods.add(key, p);
        p;
      };
    };
  };

  func periodToState(p : WinGoTypes.Period) : WinGoTypes.PeriodState {
    {
      periodType = p.periodType;
      periodNumber = p.periodNumber;
      startTime = p.startTime;
      endTime = p.endTime;
      hasResult = switch (p.result) { case null false; case _ true };
      result = p.result;
    };
  };

  /// Derive a seed from period info
  func periodSeed(pt : WinGoTypes.PeriodType, num : Nat) : Nat {
    let tag : Nat = switch pt {
      case (#sec30) 1;
      case (#min1) 2;
      case (#min3) 3;
      case (#min5) 4;
    };
    (tag * 1_000_003 + num) % 4_294_967_296;
  };

  func recordWingoTx(userId : Nat, kind : WalletTypes.TxKind, amount : Nat, note : Text) {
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

  /// Get current period state for a period type
  public shared query func getCurrentPeriod(periodType : WinGoTypes.PeriodType) : async WinGoTypes.PeriodState {
    let (num, startNs, endNs) = computeCurrentPeriod(periodType);
    let key = periodKey(periodType, num);
    switch (periods.get(key)) {
      case (?p) periodToState(p);
      case null {
        {
          periodType;
          periodNumber = num;
          startTime = startNs;
          endTime = endNs;
          hasResult = false;
          result = null;
        };
      };
    };
  };

  /// Get period result history (last N periods)
  public shared query func getPeriodHistory(periodType : WinGoTypes.PeriodType, count : Nat) : async [WinGoTypes.PeriodState] {
    let (curNum, _, _) = computeCurrentPeriod(periodType);
    let result = List.empty<WinGoTypes.PeriodState>();
    var i = 0;
    var num = if (curNum > 0) curNum - 1 else 0;
    label hist while (i < count and num > 0) {
      let key = periodKey(periodType, num);
      switch (periods.get(key)) {
        case (?p) { result.add(periodToState(p)); i += 1 };
        case null {};
      };
      if (num == 0) { break hist };
      num -= 1;
    };
    result.toArray();
  };

  /// Place a bet on a period
  public shared func placeBet(token : Text, req : WinGoTypes.BetRequest) : async WinGoTypes.BetResult {
    switch (resolveWingoUser(token)) {
      case null { #err "Not authenticated" };
      case (?user) {
        let (curNum, _, curEnd) = computeCurrentPeriod(req.periodType);
        if (req.periodNumber != curNum) {
          return #err "Bet period is not current";
        };
        let now = Time.now();
        if (now >= curEnd) {
          return #err "Period has ended";
        };
        if (user.balance < req.amount) {
          return #err "Insufficient balance";
        };
        user.balance -= req.amount;
        recordWingoTx(user.id, #betPlaced, req.amount, "Bet placed");
        let bet : WinGoTypes.Bet = {
          id = betState.nextBetId;
          userId = user.id;
          periodType = req.periodType;
          periodNumber = req.periodNumber;
          target = req.target;
          amount = req.amount;
          placedAt = now;
          settled = false;
          won = null;
          payout = 0;
        };
        bets.add(bet);
        betState.nextBetId += 1;
        ignore getOrCreatePeriod(req.periodType);
        #ok(bet.id);
      };
    };
  };

  /// Get bets placed by authenticated user
  public shared query func getMyBets(token : Text, periodType : ?WinGoTypes.PeriodType) : async { #ok : [WinGoTypes.Bet]; #err : Text } {
    switch (resolveWingoUser(token)) {
      case null { #err "Not authenticated" };
      case (?user) {
        let uid = user.id;
        let filtered = bets.filter(func(b) {
          b.userId == uid and (switch periodType {
            case null true;
            case (?pt) switch (b.periodType, pt) {
            case (#sec30, #sec30) true;
            case (#min1, #min1) true;
            case (#min3, #min3) true;
            case (#min5, #min5) true;
            case _ false;
          };
          })
        });
        #ok(filtered.toArray());
      };
    };
  };

  /// Admin: set manual result override for a period
  public shared func adminSetManualResult(adminToken : Text, req : WinGoTypes.ManualOverrideRequest) : async { #ok; #err : Text } {
    if (not isAdminAuthWingo(adminToken)) {
      switch (resolveWingoUser(adminToken)) {
        case null { return #err "Not authorized" };
        case (?admin) {
          if (not admin.isAdmin) { return #err "Not authorized" };
        };
      };
    };
    let key = periodKey(req.periodType, req.periodNumber);
    let existing = switch (periods.get(key)) {
      case (?p) p;
      case null {
        let durNs = WinGoLib.periodDurationNs(req.periodType);
        let startNs = (req.periodNumber * durNs).toInt();
        let endNs = ((req.periodNumber + 1) * durNs).toInt();
        {
          periodType = req.periodType;
          periodNumber = req.periodNumber;
          startTime = startNs;
          endTime = endNs;
          result = null;
          manualOverride = null;
        };
      };
    };
    periods.add(key, { existing with manualOverride = ?req.result });
    #ok;
  };

  /// Admin: clear manual result override (revert to random)
  public shared func adminClearManualResult(adminToken : Text, periodType : WinGoTypes.PeriodType, periodNumber : Nat) : async { #ok; #err : Text } {
    if (not isAdminAuthWingo(adminToken)) {
      switch (resolveWingoUser(adminToken)) {
        case null { return #err "Not authorized" };
        case (?admin) {
          if (not admin.isAdmin) { return #err "Not authorized" };
        };
      };
    };
    let key = periodKey(periodType, periodNumber);
    switch (periods.get(key)) {
      case null { #err "Period not found" };
      case (?p) {
        periods.add(key, { p with manualOverride = null });
        #ok;
      };
    };
  };

  /// Settle all expired unsettled periods; returns count of periods settled
  public shared func settlePeriods() : async Nat {
    let now = Time.now();
    var settled = 0;
    for ((key, period) in periods.entries()) {
      let unsettled = switch (period.result) { case null true; case _ false };
      if (unsettled and now >= period.endTime) {
        // Determine result: use manual override if set, otherwise random
        let winResult = switch (period.manualOverride) {
          case (?r) r;
          case null {
            let seed = periodSeed(period.periodType, period.periodNumber);
            WinGoLib.randomResult(seed);
          };
        };
        periods.add(key, { period with result = ?winResult });
        // Settle bets for this period
        let pt = period.periodType;
        let pnum = period.periodNumber;
        bets.mapInPlace(func(bet) {
          if (bet.periodType == pt and bet.periodNumber == pnum and not bet.settled) {
            let won = WinGoLib.betMatches(bet.target, winResult);
            let payout = if (won) { bet.amount * WinGoLib.payoutMultiplier(bet.target) } else 0;
            if (won) {
              switch (users.find(func(u) { u.id == bet.userId })) {
                case null {};
                case (?u) {
                  u.balance += payout;
                  recordWingoTx(u.id, #betWon, payout, "Bet won");
                };
              };
            } else {
              switch (users.find(func(u) { u.id == bet.userId })) {
                case null {};
                case (?u) { recordWingoTx(u.id, #betLost, bet.amount, "Bet lost") };
              };
            };
            { bet with settled = true; won = ?won; payout };
          } else bet;
        });
        settled += 1;
      };
    };
    settled;
  };
};
