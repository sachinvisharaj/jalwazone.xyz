import List "mo:core/List";
import Map "mo:core/Map";
import UserTypes "types/user";
import WalletTypes "types/wallet";
import WinGoTypes "types/wingo";
import AviatorTypes "types/aviator";
import CRTypes "types/chickenroad";

module {
  // ── Old TxKind (no #adminCredit) ──────────────────────────────────────────
  type OldTxKind = {
    #deposit;
    #withdrawal;
    #betPlaced;
    #betWon;
    #betLost;
  };

  // ── Old Transaction (uses OldTxKind) ─────────────────────────────────────
  type OldTransaction = {
    id : Nat;
    userId : Nat;
    kind : OldTxKind;
    amount : Nat;
    note : Text;
    createdAt : Int;
  };

  // ── Old actor stable state (no paymentQR / depositRequests / drState) ─────
  public type OldActor = {
    users : List.List<UserTypes.User>;
    sessions : Map.Map<Text, Nat>;
    userState : { var nextUserId : Nat };

    transactions : List.List<OldTransaction>;
    txState : { var nextTxId : Nat };
    depositSettingsHolder : { var settings : WalletTypes.DepositSettings };
    withdrawalSettingsHolder : { var settings : WalletTypes.WithdrawalSettings };

    bets : List.List<WinGoTypes.Bet>;
    periods : Map.Map<Text, WinGoTypes.Period>;
    betState : { var nextBetId : Nat };

    aviatorRounds : List.List<AviatorTypes.Round>;
    aviatorBets : List.List<AviatorTypes.AviatorBet>;
    aviatorState : {
      var nextRoundId : Nat;
      var nextBetId : Nat;
      var currentRoundId : Nat;
      var manualCrashOverride : ?Nat;
    };

    crRounds : List.List<CRTypes.CRRound>;
    crBets : List.List<CRTypes.CRBet>;
    crState : {
      var nextRoundId : Nat;
      var nextBetId : Nat;
      var currentRoundId : Nat;
      var manualObstacleOverride : ?[Nat];
    };

    adminState : { var adminSessionToken : ?Text };
  };

  // ── New actor stable state (adds paymentQR, depositRequests, drState) ─────
  public type NewActor = {
    users : List.List<UserTypes.User>;
    sessions : Map.Map<Text, Nat>;
    userState : { var nextUserId : Nat };

    transactions : List.List<WalletTypes.Transaction>;
    txState : { var nextTxId : Nat };
    depositSettingsHolder : { var settings : WalletTypes.DepositSettings };
    withdrawalSettingsHolder : { var settings : WalletTypes.WithdrawalSettings };

    bets : List.List<WinGoTypes.Bet>;
    periods : Map.Map<Text, WinGoTypes.Period>;
    betState : { var nextBetId : Nat };

    aviatorRounds : List.List<AviatorTypes.Round>;
    aviatorBets : List.List<AviatorTypes.AviatorBet>;
    aviatorState : {
      var nextRoundId : Nat;
      var nextBetId : Nat;
      var currentRoundId : Nat;
      var manualCrashOverride : ?Nat;
    };

    crRounds : List.List<CRTypes.CRRound>;
    crBets : List.List<CRTypes.CRBet>;
    crState : {
      var nextRoundId : Nat;
      var nextBetId : Nat;
      var currentRoundId : Nat;
      var manualObstacleOverride : ?[Nat];
    };

    adminState : { var adminSessionToken : ?Text };

    paymentQR : { var qrData : Text };
    depositRequests : List.List<WalletTypes.DepositRequest>;
    drState : { var nextRequestId : Nat };
  };

  /// Migration run function — called once at upgrade time.
  /// Passes through all existing state and initialises the three new fields.
  public func run(old : OldActor) : NewActor {
    // Map old transactions: OldTxKind is a subtype of the new TxKind
    // (new TxKind simply adds #adminCredit), so we can cast each record.
    let newTransactions = old.transactions.map<OldTransaction, WalletTypes.Transaction>(
      func(tx) {
        {
          id = tx.id;
          userId = tx.userId;
          kind = tx.kind;
          amount = tx.amount;
          note = tx.note;
          createdAt = tx.createdAt;
        };
      }
    );

    {
      users = old.users;
      sessions = old.sessions;
      userState = old.userState;

      transactions = newTransactions;
      txState = old.txState;
      depositSettingsHolder = old.depositSettingsHolder;
      withdrawalSettingsHolder = old.withdrawalSettingsHolder;

      bets = old.bets;
      periods = old.periods;
      betState = old.betState;

      aviatorRounds = old.aviatorRounds;
      aviatorBets = old.aviatorBets;
      aviatorState = old.aviatorState;

      crRounds = old.crRounds;
      crBets = old.crBets;
      crState = old.crState;

      adminState = old.adminState;

      // New fields — initialised to empty/default
      paymentQR = { var qrData = "" };
      depositRequests = List.empty<WalletTypes.DepositRequest>();
      drState = { var nextRequestId = 1 };
    };
  };
};
