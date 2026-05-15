import CommonTypes "common";

module {
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;

  public type User = {
    id : UserId;
    phone : Text;
    var passwordHash : Text;
    var balance : Nat;
    createdAt : Timestamp;
    var isAdmin : Bool;
  };

  public type UserPublic = {
    id : UserId;
    phone : Text;
    balance : Nat;
    createdAt : Timestamp;
    isAdmin : Bool;
  };

  public type RegisterRequest = {
    phone : Text;
    password : Text;
  };

  public type LoginRequest = {
    phone : Text;
    password : Text;
  };

  public type AuthResult = {
    #ok : UserPublic;
    #err : Text;
  };
};
