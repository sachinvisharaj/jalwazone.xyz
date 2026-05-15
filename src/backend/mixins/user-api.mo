import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import UserTypes "../types/user";
import UserLib "../lib/user";

mixin (
  users : List.List<UserTypes.User>,
  state : { var nextUserId : Nat },
  sessions : Map.Map<Text, Nat>  // token -> userId
) {
  /// Generate a simple session token from userId + timestamp
  func makeToken(userId : Nat) : Text {
    let t = Time.now();
    let abs = if (t < 0) { (-t).toNat() } else { t.toNat() };
    "tok_" # userId.toText() # "_" # abs.toText();
  };

  /// Resolve a token to a user
  func resolveUser(token : Text) : ?UserTypes.User {
    switch (sessions.get(token)) {
      case null null;
      case (?uid) users.find(func(u) { u.id == uid });
    };
  };

  /// Register a new user with phone and password
  public shared func register(req : UserTypes.RegisterRequest) : async UserTypes.AuthResult {
    switch (users.find(func(u) { u.phone == req.phone })) {
      case (?_) { return #err "Phone already registered" };
      case null {};
    };
    let user : UserTypes.User = {
      id = state.nextUserId;
      phone = req.phone;
      var passwordHash = UserLib.hashPassword(req.password);
      var balance = 0;
      createdAt = Time.now();
      var isAdmin = (state.nextUserId == 1); // first user is admin
    };
    users.add(user);
    state.nextUserId += 1;
    #ok(UserLib.toPublic(user));
  };

  /// Login with phone and password, returns session token
  public shared func login(req : UserTypes.LoginRequest) : async { #ok : { token : Text; user : UserTypes.UserPublic }; #err : Text } {
    switch (users.find(func(u) { u.phone == req.phone })) {
      case null { #err "User not found" };
      case (?user) {
        if (not UserLib.verifyPassword(req.password, user.passwordHash)) {
          #err "Invalid password";
        } else {
          let token = makeToken(user.id);
          sessions.add(token, user.id);
          #ok { token; user = UserLib.toPublic(user) };
        };
      };
    };
  };

  /// Get current user profile by session token
  public shared query func getProfile(token : Text) : async ?UserTypes.UserPublic {
    switch (resolveUser(token)) {
      case null null;
      case (?u) ?UserLib.toPublic(u);
    };
  };

  /// List all users (admin only)
  public shared query func listUsers(adminToken : Text) : async { #ok : [UserTypes.UserPublic]; #err : Text } {
    switch (resolveUser(adminToken)) {
      case null { #err "Not authenticated" };
      case (?admin) {
        if (not admin.isAdmin) { return #err "Not authorized" };
        #ok(users.map<UserTypes.User, UserTypes.UserPublic>(func(u) { UserLib.toPublic(u) }).toArray());
      };
    };
  };

  /// Get user by ID (admin only)
  public shared query func getUserById(adminToken : Text, userId : Nat) : async { #ok : UserTypes.UserPublic; #err : Text } {
    switch (resolveUser(adminToken)) {
      case null { #err "Not authenticated" };
      case (?admin) {
        if (not admin.isAdmin) { return #err "Not authorized" };
        switch (users.find(func(u) { u.id == userId })) {
          case null { #err "User not found" };
          case (?u) { #ok(UserLib.toPublic(u)) };
        };
      };
    };
  };
};
