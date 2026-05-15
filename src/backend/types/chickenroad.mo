import CommonTypes "common";

module {
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;

  /// Phase of a Chicken Road round
  public type CRPhase = {
    #waiting;
    #active;
    #ended;
  };

  /// A single Chicken Road round
  public type CRRound = {
    id : Nat;
    totalLanes : Nat;           // default 10
    obstacleLanes : [Nat];      // 0-indexed lane indices that have obstacles
    phase : CRPhase;
    startTime : Timestamp;
    endTime : ?Timestamp;
    manualObstacleOverride : ?[Nat]; // admin can override obstacle layout
  };

  /// Public view of a Chicken Road round (obstacles hidden until ended)
  public type CRRoundPublic = {
    id : Nat;
    totalLanes : Nat;
    phase : CRPhase;
    startTime : Timestamp;
    endTime : ?Timestamp;
    obstacleLanes : ?[Nat];     // only revealed after round ends
  };

  /// A bet placed by a user in a Chicken Road round
  public type CRBet = {
    id : Nat;
    userId : UserId;
    roundId : Nat;
    amount : Nat;
    placedAt : Timestamp;
    currentLane : Nat;          // how many lanes successfully hopped (0 = start)
    cashedOut : Bool;
    cashOutLane : ?Nat;         // which lane the user cashed out at
    settled : Bool;
    won : ?Bool;
    payout : Nat;
  };

  /// Request to place a Chicken Road bet
  public type CRBetRequest = {
    amount : Nat;
  };

  /// Request to hop to the next lane
  public type CRHopRequest = {
    betId : Nat;
  };

  /// Generic result
  public type CRResult = {
    #ok : Nat; // bet id or payout
    #err : Text;
  };

  /// Result of a hop action
  public type CRHopResult = {
    #safe : Nat;     // new lane number
    #crashed : Nat;  // lane where crash happened
    #cashedOut : Nat; // payout amount
    #err : Text;
  };

  /// Summary of a completed round for history
  public type CRRoundSummary = {
    id : Nat;
    totalLanes : Nat;
    obstacleLanes : [Nat];
    startTime : Timestamp;
    endTime : ?Timestamp;
  };
};
