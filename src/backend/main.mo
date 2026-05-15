import List "mo:core/List";
import Map "mo:core/Map";
import UserTypes "types/user";
import WalletTypes "types/wallet";
import WinGoTypes "types/wingo";
import WalletLib "lib/wallet";
import UserMixin "mixins/user-api";
import WalletMixin "mixins/wallet-api";
import WinGoMixin "mixins/wingo-api";
import AviatorMixin "mixins/aviator-api";
import CRMixin "mixins/chickenroad-api";
import AviatorTypes "types/aviator";
import CRTypes "types/chickenroad";
import AdminMixin "mixins/admin-api";
import Migration "migration";

(with migration = Migration.run)
actor {
  // ── User state ────────────────────────────────────────────────────────────
  let users = List.empty<UserTypes.User>();
  let sessions = Map.empty<Text, Nat>(); // token -> userId
  let userState = { var nextUserId : Nat = 1 };

  // ── Wallet state ──────────────────────────────────────────────────────────
  let transactions = List.empty<WalletTypes.Transaction>();
  let txState = { var nextTxId : Nat = 1 };
  let depositSettingsHolder = { var settings : WalletTypes.DepositSettings = WalletLib.defaultDepositSettings() };
  let withdrawalSettingsHolder = { var settings : WalletTypes.WithdrawalSettings = WalletLib.defaultWithdrawalSettings() };

  // ── WinGo state ───────────────────────────────────────────────────────────
  let bets = List.empty<WinGoTypes.Bet>();
  let periods = Map.empty<Text, WinGoTypes.Period>();
  let betState = { var nextBetId : Nat = 1 };

  // ── Aviator state ─────────────────────────────────────────────────────────
  let aviatorRounds = List.empty<AviatorTypes.Round>();
  let aviatorBets = List.empty<AviatorTypes.AviatorBet>();
  let aviatorState = { var nextRoundId : Nat = 1; var nextBetId : Nat = 1; var currentRoundId : Nat = 0; var manualCrashOverride : ?Nat = null };

  // ── Chicken Road state ────────────────────────────────────────────────────
  let crRounds = List.empty<CRTypes.CRRound>();
  let crBets = List.empty<CRTypes.CRBet>();
  let crState = { var nextRoundId : Nat = 1; var nextBetId : Nat = 1; var currentRoundId : Nat = 0; var manualObstacleOverride : ?[Nat] = null };

  // ── Admin state ───────────────────────────────────────────────────────────
  let adminState = { var adminSessionToken : ?Text = null };

  // ── Payment QR state ──────────────────────────────────────────────────────
  let paymentQR = { var qrData : Text = "" };

  // ── Deposit request state ─────────────────────────────────────────────────
  let depositRequests = List.empty<WalletTypes.DepositRequest>();
  let drState = { var nextRequestId : Nat = 1 };

  // ── Mixin inclusions ──────────────────────────────────────────────────────
  include AdminMixin(adminState);
  include UserMixin(users, userState, sessions);
  include WalletMixin(users, sessions, transactions, txState, depositSettingsHolder, withdrawalSettingsHolder, adminState, paymentQR, depositRequests, drState);
  include WinGoMixin(users, sessions, bets, periods, betState, transactions, txState, adminState);
  include AviatorMixin(users, sessions, aviatorRounds, aviatorBets, aviatorState, transactions, txState, adminState);
  include CRMixin(users, sessions, crRounds, crBets, crState, transactions, txState, adminState);

};
