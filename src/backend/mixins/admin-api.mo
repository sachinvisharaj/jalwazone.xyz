import Time "mo:core/Time";

mixin (
  adminState : { var adminSessionToken : ?Text }
) {
  /// Admin login — returns a session token on success
  public shared func adminLogin(password : Text) : async { #ok : Text; #err : Text } {
    if (password == "jalwa11760000") {
      let token = "admin_jalwa_" # debug_show(Time.now());
      adminState.adminSessionToken := ?token;
      #ok(token);
    } else {
      #err("Invalid password");
    };
  };

  /// Validate an admin session token
  public shared query func isAdminToken(token : Text) : async Bool {
    switch (adminState.adminSessionToken) {
      case (?t) t == token;
      case null false;
    };
  };
};
