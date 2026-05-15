import CommonTypes "common";

module {
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;

  public type TxKind = {
    #deposit;
    #withdrawal;
    #betPlaced;
    #betWon;
    #betLost;
    #adminCredit;
  };

  public type DepositStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type DepositRequest = {
    id : Nat;
    userId : UserId;
    amount : Nat;
    utrNumber : Text;
    status : DepositStatus;
    createdAt : Timestamp;
    updatedAt : Timestamp;
    adminNote : ?Text;
  };

  public type Transaction = {
    id : Nat;
    userId : UserId;
    kind : TxKind;
    amount : Nat;
    note : Text;
    createdAt : Timestamp;
  };

  public type DepositSettings = {
    minAmount : Nat;
    maxAmount : Nat;
    enabled : Bool;
  };

  public type WithdrawalSettings = {
    minAmount : Nat;
    maxAmount : Nat;
    enabled : Bool;
  };

  public type WalletResult = {
    #ok : Nat;  // new balance
    #err : Text;
  };
};
