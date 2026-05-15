import CommonTypes "common";

module {
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;

  /// Phase of an Aviator round
  public type RoundPhase = {
    #waiting;   // accepting bets
    #flying;    // multiplier climbing
    #crashed;   // round ended
  };

  /// A single Aviator round record
  public type Round = {
    id : Nat;
    crashPoint : Nat;        // crash multiplier * 100 (e.g. 150 = 1.50x)
    startTime : Timestamp;
    crashTime : ?Timestamp;
    phase : RoundPhase;
    manualCrashOverride : ?Nat; // admin override for next crash point (* 100)
  };

  /// Public view of a round (no crash point until after crash)
  public type RoundPublic = {
    id : Nat;
    phase : RoundPhase;
    startTime : Timestamp;
    crashPoint : ?Nat;       // only revealed after crash
    crashTime : ?Timestamp;
  };

  /// A bet placed by a user in an Aviator round
  public type AviatorBet = {
    id : Nat;
    userId : UserId;
    roundId : Nat;
    amount : Nat;
    placedAt : Timestamp;
    cashOutMultiplier : ?Nat; // multiplier * 100 at which user cashed out (null = lost)
    settled : Bool;
    won : ?Bool;
    payout : Nat;
  };

  /// Request to place an Aviator bet
  public type AviatorBetRequest = {
    amount : Nat;
  };

  /// Request to cash out
  public type CashOutRequest = {
    betId : Nat;
    multiplierX100 : Nat; // current multiplier * 100
  };

  /// Generic result type
  public type AviatorResult = {
    #ok : Nat; // bet id or payout
    #err : Text;
  };

  /// Summary of a completed round for history
  public type RoundSummary = {
    id : Nat;
    crashPoint : Nat; // multiplier * 100
    startTime : Timestamp;
    crashTime : ?Timestamp;
  };
};
