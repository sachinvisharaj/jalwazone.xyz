import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import UserTypes "../types/user";
import WalletTypes "../types/wallet";

mixin (
  users : List.List<UserTypes.User>,
  sessions : Map.Map<Text, Nat>,
  transactions : List.List<WalletTypes.Transaction>,
  txState : { var nextTxId : Nat },
  depositSettings : { var settings : WalletTypes.DepositSettings },
  withdrawalSettings : { var settings : WalletTypes.WithdrawalSettings },
  adminState : { var adminSessionToken : ?Text },
  paymentQR : { var qrData : Text },
  depositRequests : List.List<WalletTypes.DepositRequest>,
  drState : { var nextRequestId : Nat }
) {
  func isAdminAuth(token : Text) : Bool {
    switch (adminState.adminSessionToken) {
      case (?t) t == token;
      case null false;
    };
  };
  func resolveWalletUser(token : Text) : ?UserTypes.User {
    switch (sessions.get(token)) {
      case null null;
      case (?uid) users.find(func(u) { u.id == uid });
    };
  };

  func recordTx(userId : Nat, kind : WalletTypes.TxKind, amount : Nat, note : Text) {
    let tx : WalletTypes.Transaction = {
      id = txState.nextTxId;
      userId;
      kind;
      amount;
      note;
      createdAt = Time.now();
    };
    transactions.add(tx);
    txState.nextTxId += 1;
  };

  /// Get wallet balance for authenticated user
  public shared query func getBalance(token : Text) : async { #ok : Nat; #err : Text } {
    switch (resolveWalletUser(token)) {
      case null { #err "Not authenticated" };
      case (?u) { #ok(u.balance) };
    };
  };

  /// Simulate a deposit (adds to balance)
  public shared func deposit(token : Text, amount : Nat) : async WalletTypes.WalletResult {
    switch (resolveWalletUser(token)) {
      case null { #err "Not authenticated" };
      case (?user) {
        let ds = depositSettings.settings;
        if (not ds.enabled) { return #err "Deposits are currently disabled" };
        if (amount < ds.minAmount) { return #err ("Minimum deposit is " # ds.minAmount.toText()) };
        if (amount > ds.maxAmount) { return #err ("Maximum deposit is " # ds.maxAmount.toText()) };
        user.balance += amount;
        recordTx(user.id, #deposit, amount, "Deposit");
        #ok(user.balance);
      };
    };
  };

  /// Simulate a withdrawal (subtracts from balance)
  public shared func withdraw(token : Text, amount : Nat) : async WalletTypes.WalletResult {
    switch (resolveWalletUser(token)) {
      case null { #err "Not authenticated" };
      case (?user) {
        let ws = withdrawalSettings.settings;
        if (not ws.enabled) { return #err "Withdrawals are currently disabled" };
        if (amount < ws.minAmount) { return #err ("Minimum withdrawal is " # ws.minAmount.toText()) };
        if (amount > ws.maxAmount) { return #err ("Maximum withdrawal is " # ws.maxAmount.toText()) };
        if (user.balance < amount) { return #err "Insufficient balance" };
        user.balance -= amount;
        recordTx(user.id, #withdrawal, amount, "Withdrawal");
        #ok(user.balance);
      };
    };
  };

  /// Get transaction history for authenticated user
  public shared query func getTransactions(token : Text) : async { #ok : [WalletTypes.Transaction]; #err : Text } {
    switch (resolveWalletUser(token)) {
      case null { #err "Not authenticated" };
      case (?user) {
        let uid = user.id;
        #ok(transactions.filter(func(tx) { tx.userId == uid }).toArray());
      };
    };
  };

  /// Get deposit settings (public)
  public shared query func getDepositSettings() : async WalletTypes.DepositSettings {
    depositSettings.settings;
  };

  /// Get withdrawal settings (public)
  public shared query func getWithdrawalSettings() : async WalletTypes.WithdrawalSettings {
    withdrawalSettings.settings;
  };

  /// Get current payment QR code / UPI ID (public)
  public shared query func getPaymentQR() : async Text {
    paymentQR.qrData;
  };

  /// Admin: set payment QR code / UPI ID
  public shared func adminSetPaymentQR(adminToken : Text, qrData : Text) : async { #ok; #err : Text } {
    if (not isAdminAuth(adminToken)) { return #err "Not authorized" };
    paymentQR.qrData := qrData;
    #ok;
  };

  /// User: submit a deposit request with UTR number
  public shared func submitDepositRequest(token : Text, amount : Nat, utrNumber : Text) : async { #ok : Nat; #err : Text } {
    switch (resolveWalletUser(token)) {
      case null { #err "Not authenticated" };
      case (?user) {
        let ds = depositSettings.settings;
        if (not ds.enabled) { return #err "Deposits are currently disabled" };
        if (amount < ds.minAmount) { return #err ("Minimum deposit is " # ds.minAmount.toText()) };
        if (amount > ds.maxAmount) { return #err ("Maximum deposit is " # ds.maxAmount.toText()) };
        let reqId = drState.nextRequestId;
        let now = Time.now();
        let req : WalletTypes.DepositRequest = {
          id = reqId;
          userId = user.id;
          amount;
          utrNumber;
          status = #pending;
          createdAt = now;
          updatedAt = now;
          adminNote = null;
        };
        depositRequests.add(req);
        drState.nextRequestId += 1;
        #ok(reqId);
      };
    };
  };

  /// User: get own deposit requests
  public shared query func getMyDepositRequests(token : Text) : async { #ok : [WalletTypes.DepositRequest]; #err : Text } {
    switch (resolveWalletUser(token)) {
      case null { #err "Not authenticated" };
      case (?user) {
        let uid = user.id;
        #ok(depositRequests.filter(func(r) { r.userId == uid }).toArray());
      };
    };
  };

  /// Admin: get all deposit requests
  public shared query func adminGetDepositRequests(adminToken : Text) : async { #ok : [WalletTypes.DepositRequest]; #err : Text } {
    if (not isAdminAuth(adminToken)) { return #err "Not authorized" };
    #ok(depositRequests.toArray());
  };

  /// Admin: approve a deposit request — credits user balance
  public shared func adminApproveDeposit(adminToken : Text, requestId : Nat) : async { #ok; #err : Text } {
    if (not isAdminAuth(adminToken)) { return #err "Not authorized" };
    switch (depositRequests.find(func(r) { r.id == requestId })) {
      case null { #err "Request not found" };
      case (?req) {
        if (req.status != #pending) { return #err "Request is not pending" };
        switch (users.find(func(u) { u.id == req.userId })) {
          case null { #err "User not found" };
          case (?user) {
            user.balance += req.amount;
            recordTx(user.id, #deposit, req.amount, "Deposit approved (UTR: " # req.utrNumber # ")");
            depositRequests.mapInPlace(func(r) {
              if (r.id == requestId) {
                { r with status = #approved; updatedAt = Time.now() };
              } else { r };
            });
            #ok;
          };
        };
      };
    };
  };

  /// Admin: reject a deposit request
  public shared func adminRejectDeposit(adminToken : Text, requestId : Nat, reason : Text) : async { #ok; #err : Text } {
    if (not isAdminAuth(adminToken)) { return #err "Not authorized" };
    switch (depositRequests.find(func(r) { r.id == requestId })) {
      case null { #err "Request not found" };
      case (?req) {
        if (req.status != #pending) { return #err "Request is not pending" };
        depositRequests.mapInPlace(func(r) {
          if (r.id == requestId) {
            { r with status = #rejected; updatedAt = Time.now(); adminNote = ?reason };
          } else { r };
        });
        #ok;
      };
    };
  };

  /// Admin: add balance to any user account
  public shared func adminAddBalance(adminToken : Text, userId : WalletTypes.UserId, amount : Nat) : async { #ok; #err : Text } {
    if (not isAdminAuth(adminToken)) { return #err "Not authorized" };
    switch (users.find(func(u) { u.id == userId })) {
      case null { #err "User not found" };
      case (?user) {
        user.balance += amount;
        recordTx(user.id, #adminCredit, amount, "Admin credit");
        #ok;
      };
    };
  };

  /// Admin: update deposit settings
  public shared func adminSetDepositSettings(adminToken : Text, settings : WalletTypes.DepositSettings) : async { #ok; #err : Text } {
    if (isAdminAuth(adminToken)) {
      depositSettings.settings := settings;
      return #ok;
    };
    switch (resolveWalletUser(adminToken)) {
      case null { #err "Not authorized" };
      case (?admin) {
        if (not admin.isAdmin) { return #err "Not authorized" };
        depositSettings.settings := settings;
        #ok;
      };
    };
  };

  /// Admin: update withdrawal settings
  public shared func adminSetWithdrawalSettings(adminToken : Text, settings : WalletTypes.WithdrawalSettings) : async { #ok; #err : Text } {
    if (isAdminAuth(adminToken)) {
      withdrawalSettings.settings := settings;
      return #ok;
    };
    switch (resolveWalletUser(adminToken)) {
      case null { #err "Not authorized" };
      case (?admin) {
        if (not admin.isAdmin) { return #err "Not authorized" };
        withdrawalSettings.settings := settings;
        #ok;
      };
    };
  };
};
