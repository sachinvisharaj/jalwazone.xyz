import AviatorTypes "../types/aviator";

module {
  public type Round = AviatorTypes.Round;
  public type RoundPhase = AviatorTypes.RoundPhase;
  public type AviatorBet = AviatorTypes.AviatorBet;

  /// Multiplier increment per 100ms tick (1.02x growth rate, scaled *100)
  /// Starting at 100 (1.00x), each tick: new = old * 102 / 100
  /// We keep an integer counter of ticks to avoid floating point.

  /// Payout for a cashed-out bet: amount * multiplierX100 / 100
  public func calcPayout(amount : Nat, multiplierX100 : Nat) : Nat {
    amount * multiplierX100 / 100;
  };

  /// Generate a crash point using LCG-based exponential-ish distribution.
  /// Most crashes are early (100-200x range), occasional high ones.
  /// Returns crash point * 100 (e.g. 150 = 1.50x). Minimum is 100 (1.00x).
  public func generateCrashPoint(seed : Nat) : Nat {
    // LCG step
    let h = (seed * 1_664_525 + 1_013_904_223) % 4_294_967_296;
    // h is 0..4294967295. Map to exponential distribution.
    // P(crash <= x) = 1 - 1/(x/100). So x = 100 / (1 - u)
    // Use u = h / 4294967296. Avoid division by zero.
    // To keep it integer: crashX100 = 100 * 4294967296 / (4294967296 - h)
    // Clamp to 10000 (100x) max
    let denom = if (h >= 4_294_967_296) 1 else 4_294_967_296 - h;
    if (denom == 0) {
      // edge case: instant crash at 1.00x
      100;
    } else {
      let raw = 100 * 4_294_967_296 / denom;
      // clamp to sane max of 100x (10000 * 100 / 100 = 10000)
      if (raw > 10_000) 10_000 else if (raw < 100) 100 else raw;
    };
  };

  /// Convert a Round to its public view (hide crash point while flying)
  public func toPublic(round : Round) : AviatorTypes.RoundPublic {
    let crashPoint = switch (round.phase) {
      case (#crashed) ?round.crashPoint;
      case _ null;
    };
    {
      id = round.id;
      phase = round.phase;
      startTime = round.startTime;
      crashPoint;
      crashTime = round.crashTime;
    };
  };

  /// Build a round summary for history
  public func toSummary(round : Round) : AviatorTypes.RoundSummary {
    {
      id = round.id;
      crashPoint = round.crashPoint;
      startTime = round.startTime;
      crashTime = round.crashTime;
    };
  };
};
