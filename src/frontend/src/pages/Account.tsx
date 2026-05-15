import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStore } from "@/hooks/useAuthStore";
import {
  useBalance,
  useDeposit,
  useDepositSettings,
  useTransactions,
  useWithdraw,
  useWithdrawalSettings,
} from "@/hooks/useBackend";
import { useWalletStore } from "@/hooks/useWalletStore";
import { TxKind } from "@/types";
import type { Transaction } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  BarChart3,
  Bell,
  ChevronRight,
  Copy,
  CreditCard,
  Gift,
  Globe,
  History,
  RefreshCw,
  Star,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function formatBalance(n: bigint) {
  return (Number(n) / 100).toFixed(2);
}

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function DepositModal({
  open,
  onClose,
}: { open: boolean; onClose: () => void }) {
  const [amount, setAmount] = useState("");
  const { data: settings } = useDepositSettings();
  const deposit = useDeposit();
  const setBalance = useWalletStore((s) => s.setBalance);

  const minAmt = settings ? Number(settings.minAmount) / 100 : 100;
  const maxAmt = settings ? Number(settings.maxAmount) / 100 : 50000;
  const enabled = settings?.enabled ?? true;

  async function handleDeposit() {
    const num = Number.parseFloat(amount);
    if (Number.isNaN(num) || num <= 0) {
      toast.error("Enter a valid amount");
      return;
    }
    if (!enabled) {
      toast.error("Deposits are currently disabled");
      return;
    }
    if (num < minAmt) {
      toast.error(`Minimum deposit: ₹${minAmt}`);
      return;
    }
    if (num > maxAmt) {
      toast.error(`Maximum deposit: ₹${maxAmt}`);
      return;
    }
    try {
      const newBal = await deposit.mutateAsync(BigInt(Math.round(num * 100)));
      setBalance(newBal);
      toast.success(`₹${num.toFixed(2)} deposited successfully!`);
      setAmount("");
      onClose();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Deposit failed");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-sm mx-auto"
        style={{
          backgroundColor: "#0d1535",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <DialogHeader>
          <DialogTitle className="text-foreground font-display">
            Deposit Funds
          </DialogTitle>
        </DialogHeader>
        {!enabled && (
          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-3 text-sm text-destructive-foreground">
            Deposits are currently disabled by admin.
          </div>
        )}
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-muted-foreground">Amount (₹)</Label>
            <Input
              data-ocid="deposit.input"
              type="number"
              placeholder={`Min ₹${minAmt} · Max ₹${maxAmt}`}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-background border-border"
              disabled={!enabled}
            />
            <p className="text-xs text-muted-foreground">
              Min: ₹{minAmt} · Max: ₹{maxAmt}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[500, 1000, 5000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setAmount(String(v))}
                className="py-1.5 rounded-lg text-sm transition-colors-fast hover:opacity-90"
                style={{
                  backgroundColor: "rgba(0,201,167,0.15)",
                  color: "#00c9a7",
                  border: "1px solid rgba(0,201,167,0.3)",
                }}
              >
                ₹{v}
              </button>
            ))}
          </div>
          <Button
            data-ocid="deposit.submit_button"
            type="button"
            className="w-full font-display font-semibold"
            style={{
              background: "linear-gradient(135deg, #00c9a7, #00a885)",
              color: "#fff",
            }}
            onClick={handleDeposit}
            disabled={deposit.isPending || !enabled}
          >
            {deposit.isPending ? "Processing…" : "Deposit Now"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function WithdrawModal({
  open,
  onClose,
}: { open: boolean; onClose: () => void }) {
  const [amount, setAmount] = useState("");
  const { data: settings } = useWithdrawalSettings();
  const balance = useWalletStore((s) => s.balance);
  const setBalance = useWalletStore((s) => s.setBalance);
  const withdraw = useWithdraw();

  const minAmt = settings ? Number(settings.minAmount) / 100 : 500;
  const maxAmt = settings ? Number(settings.maxAmount) / 100 : 20000;
  const enabled = settings?.enabled ?? true;

  async function handleWithdraw() {
    const num = Number.parseFloat(amount);
    if (Number.isNaN(num) || num <= 0) {
      toast.error("Enter a valid amount");
      return;
    }
    if (!enabled) {
      toast.error("Withdrawals are currently disabled");
      return;
    }
    if (num < minAmt) {
      toast.error(`Minimum withdrawal: ₹${minAmt}`);
      return;
    }
    if (num > maxAmt) {
      toast.error(`Maximum withdrawal: ₹${maxAmt}`);
      return;
    }
    if (BigInt(Math.round(num * 100)) > balance) {
      toast.error("Insufficient balance");
      return;
    }
    try {
      const newBal = await withdraw.mutateAsync(BigInt(Math.round(num * 100)));
      setBalance(newBal);
      toast.success(`₹${num.toFixed(2)} withdrawal requested!`);
      setAmount("");
      onClose();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Withdrawal failed");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-sm mx-auto"
        style={{
          backgroundColor: "#0d1535",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <DialogHeader>
          <DialogTitle className="text-foreground font-display">
            Withdraw Funds
          </DialogTitle>
        </DialogHeader>
        {!enabled && (
          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-3 text-sm text-destructive-foreground">
            Withdrawals are currently disabled by admin.
          </div>
        )}
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-muted-foreground">Amount (₹)</Label>
            <Input
              data-ocid="withdraw.input"
              type="number"
              placeholder={`Min ₹${minAmt} · Max ₹${maxAmt}`}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-background border-border"
              disabled={!enabled}
            />
            <p className="text-xs text-muted-foreground">
              Available: ₹{formatBalance(balance)} · Min: ₹{minAmt} · Max: ₹
              {maxAmt}
            </p>
          </div>
          <Button
            data-ocid="withdraw.submit_button"
            type="button"
            className="w-full font-display font-semibold"
            style={{
              background: "#ef4444",
              color: "#fff",
            }}
            onClick={handleWithdraw}
            disabled={withdraw.isPending || !enabled}
          >
            {withdraw.isPending ? "Processing…" : "Withdraw Now"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function TxRow({ tx }: { tx: Transaction }) {
  const isCredit = tx.kind === TxKind.deposit || tx.kind === TxKind.betWon;
  const kindLabel: Record<TxKind, string> = {
    [TxKind.deposit]: "Deposit",
    [TxKind.withdrawal]: "Withdrawal",
    [TxKind.betPlaced]: "Bet Placed",
    [TxKind.betWon]: "Bet Won",
    [TxKind.betLost]: "Bet Lost",
    [TxKind.adminCredit]: "Admin Credit",
  };
  return (
    <div
      className="flex items-center justify-between py-3"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div>
        <span className="text-sm font-medium text-foreground">
          {kindLabel[tx.kind]}
        </span>
        <p className="text-xs text-muted-foreground mt-0.5">
          {formatDate(tx.createdAt)}
        </p>
      </div>
      <span
        className={`text-sm font-bold ${
          isCredit ? "text-game-green" : "text-game-red"
        }`}
      >
        {isCredit ? "+" : "-"}₹{formatBalance(tx.amount)}
      </span>
    </div>
  );
}

export function AccountPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const logoutStore = useAuthStore((s) => s.logout);
  const balance = useWalletStore((s) => s.balance);
  const [depositOpen, setDepositOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);

  useBalance();
  const { data: txns, isLoading: txLoading } = useTransactions();

  const uid = user ? String(user.id).padStart(8, "0") : "--------";
  const username = user?.phone ? `User_${user.phone.slice(-4)}` : "User";
  const lastLogin = new Date().toLocaleString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  function handleLogout() {
    logoutStore();
    navigate({ to: "/login" });
    toast.success("Logged out successfully");
  }

  function copyUID() {
    navigator.clipboard.writeText(uid);
    toast.success("UID copied!");
  }

  if (!isAuthenticated()) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 pb-24"
        style={{ backgroundColor: "#0a0e27" }}
        data-ocid="account.page"
      >
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mb-2"
          style={{
            background: "linear-gradient(135deg, #1a2456, #0d1535)",
            border: "2px solid rgba(0,201,167,0.3)",
          }}
        >
          <span className="text-3xl" style={{ color: "rgba(255,255,255,0.4)" }}>
            👤
          </span>
        </div>
        <p className="text-white font-semibold text-lg">Please log in</p>
        <p
          className="text-sm text-center"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          Sign in to access your account, wallet and game history.
        </p>
        <Button
          data-ocid="account.login_button"
          type="button"
          className="w-full max-w-xs font-semibold py-3"
          style={{
            background: "linear-gradient(135deg, #00c9a7, #00a885)",
            color: "#fff",
          }}
          onClick={() => navigate({ to: "/login" })}
        >
          Login / Register
        </Button>
      </div>
    );
  }

  const topActionButtons = [
    {
      icon: <Wallet className="w-5 h-5 text-white" />,
      label: "ARWallet",
      iconBg: "rgba(255,255,255,0.15)",
      action: () => navigate({ to: "/wallet" }),
      ocid: "account.arwallet_button",
    },
    {
      icon: <ArrowDownToLine className="w-5 h-5 text-white" />,
      label: "Deposit",
      iconBg: "#f59e0b",
      action: () => setDepositOpen(true),
      ocid: "account.deposit_button",
    },
    {
      icon: <ArrowUpFromLine className="w-5 h-5 text-white" />,
      label: "Withdraw",
      iconBg: "#3b82f6",
      action: () => setWithdrawOpen(true),
      ocid: "account.withdraw_button",
    },
    {
      icon: <Star className="w-5 h-5 text-white" />,
      label: "VIP",
      iconBg: "#eab308",
      action: () => navigate({ to: "/vip" }),
      ocid: "account.vip_button",
    },
  ];

  const gridMenuItems = [
    {
      icon: <CreditCard className="w-5 h-5" style={{ color: "#3b82f6" }} />,
      title: "Game History",
      subtitle: "Game records",
      iconBg: "rgba(59,130,246,0.15)",
      action: () => navigate({ to: "/wingo" }),
      ocid: "account.game_history_button",
    },
    {
      icon: <History className="w-5 h-5" style={{ color: "#00c9a7" }} />,
      title: "Transaction",
      subtitle: "Financial records",
      iconBg: "rgba(0,201,167,0.15)",
      action: () => navigate({ to: "/transaction-history" }),
      ocid: "account.transaction_button",
    },
    {
      icon: <Wallet className="w-5 h-5" style={{ color: "#ef4444" }} />,
      title: "Deposit",
      subtitle: "Make a deposit",
      iconBg: "rgba(239,68,68,0.15)",
      action: () => navigate({ to: "/deposit-history" }),
      ocid: "account.deposit_grid_button",
    },
    {
      icon: (
        <ArrowUpFromLine className="w-5 h-5" style={{ color: "#f59e0b" }} />
      ),
      title: "Withdraw",
      subtitle: "Withdraw funds",
      iconBg: "rgba(245,158,11,0.15)",
      action: () => navigate({ to: "/withdrawal-history" }),
      ocid: "account.withdraw_grid_button",
    },
  ];

  const listMenuItems = [
    {
      icon: <Bell className="w-5 h-5" style={{ color: "#f59e0b" }} />,
      label: "Notification",
      badge: 5,
      right: null as string | null,
      action: () => navigate({ to: "/notifications" }),
      ocid: "account.notification_button",
    },
    {
      icon: <Gift className="w-5 h-5" style={{ color: "#ec4899" }} />,
      label: "Gifts",
      badge: null as number | null,
      right: null as string | null,
      action: undefined as (() => void) | undefined,
      ocid: "account.gifts_button",
    },
    {
      icon: <BarChart3 className="w-5 h-5" style={{ color: "#8b5cf6" }} />,
      label: "Game statistics",
      badge: null as number | null,
      right: null as string | null,
      action: undefined as (() => void) | undefined,
      ocid: "account.game_stats_button",
    },
    {
      icon: <Globe className="w-5 h-5" style={{ color: "#00c9a7" }} />,
      label: "Language",
      badge: null as number | null,
      right: "English" as string | null,
      action: () => alert("English only for now"),
      ocid: "account.language_button",
    },
  ];

  return (
    <div
      className="min-h-screen pb-24"
      style={{ backgroundColor: "#0a0e27" }}
      data-ocid="account.page"
    >
      {/* Profile top section */}
      <div
        className="px-4 pt-6 pb-5"
        style={{
          backgroundColor: "#0d1535",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        {/* Avatar + name + VIP */}
        <div className="flex items-center gap-4 mb-4">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              background: "linear-gradient(135deg, #1e2c6e, #0d1535)",
              border: "2px solid rgba(0,201,167,0.4)",
              boxShadow: "0 0 20px rgba(0,201,167,0.2)",
            }}
          >
            <span className="text-xl font-bold" style={{ color: "#00c9a7" }}>
              {username.slice(0, 2).toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-white font-bold text-base truncate">
                {username}
              </span>
              <div
                className="flex items-center gap-1 px-2 py-0.5 rounded-full flex-shrink-0"
                style={{
                  background: "linear-gradient(135deg, #94a3b8, #64748b)",
                }}
              >
                <Star className="w-3 h-3 fill-white text-white" />
                <span className="text-white text-xs font-bold">1</span>
              </div>
            </div>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>
              Last login: {lastLogin}
            </p>
          </div>
        </div>

        {/* UID badge */}
        <button
          type="button"
          data-ocid="account.uid_copy"
          onClick={copyUID}
          className="flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full hover:opacity-80 transition-smooth"
          style={{
            backgroundColor: "rgba(245,158,11,0.15)",
            border: "1px solid rgba(245,158,11,0.3)",
          }}
        >
          <span className="text-xs font-medium" style={{ color: "#f59e0b" }}>
            UID | {uid}
          </span>
          <Copy className="w-3.5 h-3.5" style={{ color: "#f59e0b" }} />
        </button>

        {/* Balance card */}
        <div
          className="rounded-xl px-4 py-4 mb-4"
          style={{
            backgroundColor: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <p
            className="text-xs mb-1"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Total balance
          </p>
          <div className="flex items-center gap-3">
            <p className="text-white font-bold text-2xl font-display">
              ₹{formatBalance(balance)}
            </p>
            <button
              type="button"
              data-ocid="account.refresh_balance"
              className="ml-auto p-1.5 rounded-full hover:bg-white/10 transition-colors-fast"
            >
              <RefreshCw
                className="w-4 h-4"
                style={{ color: "rgba(255,255,255,0.5)" }}
              />
            </button>
          </div>
        </div>

        {/* Top 4 action buttons */}
        <div className="grid grid-cols-4 gap-2">
          {topActionButtons.map(({ icon, label, iconBg, action, ocid }) => (
            <button
              key={label}
              type="button"
              data-ocid={ocid}
              onClick={action}
              className="flex flex-col items-center gap-2 py-3 rounded-xl hover:opacity-80 transition-smooth"
              style={{
                backgroundColor: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ backgroundColor: iconBg }}
              >
                {icon}
              </div>
              <span
                className="text-xs"
                style={{ color: "rgba(255,255,255,0.8)" }}
              >
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 2x2 grid menu */}
      <div className="px-4 mt-4">
        <div className="grid grid-cols-2 gap-3">
          {gridMenuItems.map(
            ({ icon, title, subtitle, iconBg, action, ocid }) => (
              <button
                key={title}
                type="button"
                data-ocid={ocid}
                onClick={action}
                className="flex items-center gap-3 px-4 py-4 rounded-xl hover:opacity-80 transition-smooth"
                style={{
                  backgroundColor: "#0d1535",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: iconBg }}
                >
                  {icon}
                </div>
                <div className="flex-1 text-left min-w-0">
                  <p className="text-white text-sm font-medium truncate">
                    {title}
                  </p>
                  <p
                    className="text-xs truncate"
                    style={{ color: "rgba(255,255,255,0.45)" }}
                  >
                    {subtitle}
                  </p>
                </div>
                <ChevronRight
                  className="w-4 h-4 flex-shrink-0"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                />
              </button>
            ),
          )}
        </div>
      </div>

      {/* List menu items */}
      <div
        className="mx-4 mt-4 rounded-xl overflow-hidden"
        style={{
          backgroundColor: "#0d1535",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        {listMenuItems.map(
          ({ icon, label, badge, right, action, ocid }, idx) => (
            <button
              key={label}
              type="button"
              data-ocid={ocid}
              onClick={action}
              className="w-full flex items-center gap-3 px-4 py-4 hover:bg-white/5 transition-colors-fast"
              style={{
                borderBottom:
                  idx < listMenuItems.length - 1
                    ? "1px solid rgba(255,255,255,0.06)"
                    : "none",
              }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
              >
                {icon}
              </div>
              <span className="flex-1 text-left text-white text-sm font-medium">
                {label}
              </span>
              {badge !== null && (
                <span
                  className="text-white text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: "#ef4444" }}
                >
                  {badge}
                </span>
              )}
              {right && (
                <span
                  className="text-sm mr-1"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                >
                  {right}
                </span>
              )}
              <ChevronRight
                className="w-4 h-4"
                style={{ color: "rgba(255,255,255,0.3)" }}
              />
            </button>
          ),
        )}
      </div>

      {/* Transaction history preview */}
      <div className="px-4 mt-4">
        <p className="text-white font-semibold text-sm mb-3">
          Recent Transactions
        </p>
        <div
          className="rounded-xl px-4"
          style={{
            backgroundColor: "#0d1535",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {txLoading ? (
            <div className="space-y-3 py-3" data-ocid="account.loading_state">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-12 w-full rounded-lg" />
              ))}
            </div>
          ) : !txns || txns.length === 0 ? (
            <div className="py-8 text-center" data-ocid="account.empty_state">
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                No transactions yet
              </p>
            </div>
          ) : (
            txns.slice(0, 5).map((tx) => <TxRow key={String(tx.id)} tx={tx} />)
          )}
        </div>
      </div>

      {/* Logout */}
      <div className="px-4 mt-5 mb-4">
        <button
          data-ocid="account.logout_button"
          type="button"
          className="w-full py-3 rounded-xl text-sm font-semibold transition-smooth hover:opacity-80"
          style={{
            backgroundColor: "rgba(239,68,68,0.12)",
            border: "1px solid rgba(239,68,68,0.3)",
            color: "#ef4444",
          }}
          onClick={handleLogout}
        >
          Log Out
        </button>
      </div>

      <DepositModal open={depositOpen} onClose={() => setDepositOpen(false)} />
      <WithdrawModal
        open={withdrawOpen}
        onClose={() => setWithdrawOpen(false)}
      />
    </div>
  );
}
