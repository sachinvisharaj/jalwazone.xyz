import WalletTypes "../types/wallet";

module {
  public type Transaction = WalletTypes.Transaction;
  public type DepositSettings = WalletTypes.DepositSettings;
  public type WithdrawalSettings = WalletTypes.WithdrawalSettings;

  /// Default deposit settings
  public func defaultDepositSettings() : DepositSettings {
    { minAmount = 100; maxAmount = 1_000_000; enabled = true };
  };

  /// Default withdrawal settings
  public func defaultWithdrawalSettings() : WithdrawalSettings {
    { minAmount = 100; maxAmount = 1_000_000; enabled = true };
  };
};
