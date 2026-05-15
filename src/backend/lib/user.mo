import Nat32 "mo:core/Nat32";
import Nat8 "mo:core/Nat8";
import UserTypes "../types/user";

module {
  public type User = UserTypes.User;
  public type UserPublic = UserTypes.UserPublic;

  /// Hash a plain-text password — simple deterministic XOR-accumulate hash encoded as hex-like text
  public func hashPassword(password : Text) : Text {
    var h : Nat32 = 5381;
    for (c in password.toIter()) {
      let code = Nat32.fromNat(Text.encodeUtf8(Text.fromChar(c))[0].toNat());
      h := ((h << 5) +% h) +% code;
    };
    h.toNat().toText();
  };

  /// Verify a password against its hash
  public func verifyPassword(password : Text, hash : Text) : Bool {
    hashPassword(password) == hash;
  };

  /// Convert internal User to public-safe UserPublic
  public func toPublic(user : User) : UserPublic {
    {
      id = user.id;
      phone = user.phone;
      balance = user.balance;
      createdAt = user.createdAt;
      isAdmin = user.isAdmin;
    };
  };
};
