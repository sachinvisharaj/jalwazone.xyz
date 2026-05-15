import CommonTypes "common";

module {
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;

  public type PeriodType = {
    #sec30;
    #min1;
    #min3;
    #min5;
  };

  public type Color = {
    #green;
    #violet;
    #red;
  };

  public type Size = {
    #big;
    #small;
  };

  public type WinGoResult = {
    number : Nat;  // 0-9
    color : Color;
    size : Size;
  };

  public type Period = {
    periodType : PeriodType;
    periodNumber : Nat;
    startTime : Timestamp;
    endTime : Timestamp;
    result : ?WinGoResult;
    manualOverride : ?WinGoResult;
  };

  public type BetTarget = {
    #color : Color;
    #number : Nat;
    #size : Size;
  };

  public type Bet = {
    id : Nat;
    userId : UserId;
    periodType : PeriodType;
    periodNumber : Nat;
    target : BetTarget;
    amount : Nat;
    placedAt : Timestamp;
    settled : Bool;
    won : ?Bool;
    payout : Nat;
  };

  public type BetRequest = {
    periodType : PeriodType;
    periodNumber : Nat;
    target : BetTarget;
    amount : Nat;
  };

  public type BetResult = {
    #ok : Nat;  // bet id
    #err : Text;
  };

  public type PeriodState = {
    periodType : PeriodType;
    periodNumber : Nat;
    startTime : Timestamp;
    endTime : Timestamp;
    hasResult : Bool;
    result : ?WinGoResult;
  };

  public type ManualOverrideRequest = {
    periodType : PeriodType;
    periodNumber : Nat;
    result : WinGoResult;
  };
};
