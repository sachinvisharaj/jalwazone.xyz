import CRTypes "../types/chickenroad";

module {
  public type CRRound = CRTypes.CRRound;
  public type CRBet = CRTypes.CRBet;

  let DEFAULT_LANES : Nat = 10;
  let DEFAULT_OBSTACLE_COUNT : Nat = 3; // 3 out of 10 lanes have obstacles

  /// Multiplier per successful lane hop (* 100)
  /// Lane 1: 120 (1.20x), lane 2: 144, etc.
  public func multiplierForLane(lane : Nat) : Nat {
    if (lane == 0) return 100;
    // 1.2^lane * 100, computed iteratively to stay integer
    var m : Nat = 100;
    var i : Nat = 0;
    while (i < lane) {
      m := m * 120 / 100;
      i += 1;
    };
    m;
  };

  /// Calculate payout: amount * multiplier / 100
  public func calcPayout(amount : Nat, lane : Nat) : Nat {
    amount * multiplierForLane(lane) / 100;
  };

  /// Generate obstacle lanes for a round using LCG seed.
  /// Returns array of obstacle lane indices (0-indexed).
  public func generateObstacleLanes(seed : Nat, totalLanes : Nat, obstacleCount : Nat) : [Nat] {
    // Use reservoir-style: pick obstacleCount unique lanes from 0..totalLanes-1
    // Simple approach: shuffle indices using LCG and take first obstacleCount
    let arr = Array.tabulate(totalLanes, func(i) { i });
    // Fisher-Yates with LCG
    let mutable = arr.toVarArray<Nat>();
    var s = seed;
    var i : Nat = totalLanes;
    while (i > 1) {
      i -= 1;
      s := (s * 1_664_525 + 1_013_904_223) % 4_294_967_296;
      let j = s % (i + 1);
      let tmp = mutable[i];
      mutable[i] := mutable[j];
      mutable[j] := tmp;
    };
    // Take first obstacleCount
    let count = if (obstacleCount > totalLanes) totalLanes else obstacleCount;
    Array.tabulate<Nat>(count, func(k) { mutable[k] });
  };

  /// Default lane count
  public func defaultLanes() : Nat { DEFAULT_LANES };

  /// Default obstacle count
  public func defaultObstacleCount() : Nat { DEFAULT_OBSTACLE_COUNT };

  /// Check if a lane has an obstacle
  public func hasObstacle(lane : Nat, obstacleLanes : [Nat]) : Bool {
    Array.find<Nat>(obstacleLanes, func(l) { l == lane }) != null;
  };

  /// Convert a round to its public view (hide obstacles until ended)
  public func toPublic(round : CRRound) : CRTypes.CRRoundPublic {
    let obstacleLanes = switch (round.phase) {
      case (#ended) ?round.obstacleLanes;
      case _ null;
    };
    {
      id = round.id;
      totalLanes = round.totalLanes;
      phase = round.phase;
      startTime = round.startTime;
      endTime = round.endTime;
      obstacleLanes;
    };
  };

  /// Build a round summary for history
  public func toSummary(round : CRRound) : CRTypes.CRRoundSummary {
    {
      id = round.id;
      totalLanes = round.totalLanes;
      obstacleLanes = round.obstacleLanes;
      startTime = round.startTime;
      endTime = round.endTime;
    };
  };
};
