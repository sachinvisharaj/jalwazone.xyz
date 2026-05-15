import WinGoTypes "../types/wingo";

module {
  public type Period = WinGoTypes.Period;
  public type WinGoResult = WinGoTypes.WinGoResult;
  public type PeriodType = WinGoTypes.PeriodType;
  public type Bet = WinGoTypes.Bet;
  public type BetTarget = WinGoTypes.BetTarget;

  let NS_PER_SEC : Nat = 1_000_000_000;

  /// Duration in nanoseconds for each period type
  public func periodDurationNs(pt : PeriodType) : Nat {
    switch pt {
      case (#sec30) { 30 * NS_PER_SEC };
      case (#min1) { 60 * NS_PER_SEC };
      case (#min3) { 3 * 60 * NS_PER_SEC };
      case (#min5) { 5 * 60 * NS_PER_SEC };
    };
  };

  /// Determine the color for a given number 0-9
  public func colorForNumber(n : Nat) : WinGoTypes.Color {
    // 0 = violet+red, 5 = violet+green; 1,3,7,9 = green; 2,4,6,8 = red
    switch (n % 10) {
      case 0 { #violet };
      case 5 { #violet };
      case 1 { #green };
      case 3 { #green };
      case 7 { #green };
      case 9 { #green };
      case _ { #red };
    };
  };

  /// Determine big/small for a given number 0-9
  public func sizeForNumber(n : Nat) : WinGoTypes.Size {
    if (n >= 5) { #big } else { #small };
  };

  /// Generate a pseudo-random WinGo result from a seed
  public func randomResult(seed : Nat) : WinGoResult {
    // LCG: next = (seed * 6364136223846793005 + 1442695040888963407) mod 2^32
    let h = (seed * 1_664_525 + 1_013_904_223) % 4_294_967_296;
    let n = h % 10;
    { number = n; color = colorForNumber(n); size = sizeForNumber(n) };
  };

  /// Check whether a bet target matches a result
  public func betMatches(target : BetTarget, result : WinGoResult) : Bool {
    switch target {
      case (#color c) { result.color == c };
      case (#number n) { result.number == n };
      case (#size s) { result.size == s };
    };
  };

  /// Calculate payout multiplier for a target type (x applied to stake)
  public func payoutMultiplier(target : BetTarget) : Nat {
    switch target {
      case (#color _) { 2 };   // 1:1 payout (2x back)
      case (#number _) { 9 };  // 8:1 payout (9x back)
      case (#size _) { 2 };    // 1:1 payout (2x back)
    };
  };
};
