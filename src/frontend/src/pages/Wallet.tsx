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
import {
  useBalance,
  useDepositSettings,
  useGetPaymentQR,
  useSubmitDepositRequest,
  useWithdraw,
  useWithdrawalSettings,
} from "@/hooks/useBackend";
import { useWalletStore } from "@/hooks/useWalletStore";
import {
  ArrowLeft,
  CheckCircle,
  ClipboardCopy,
  CreditCard,
  FileText,
  History,
  QrCode,
  RefreshCw,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function formatBalance(n: bigint) {
  return (Number(n) / 100).toFixed(2);
}

// Circular progress ring SVG
function ProgressRing({
  percent,
  color,
  size = 110,
  strokeWidth = 8,
}: {
  percent: number;
  color: string;
  size?: number;
  strokeWidth?: number;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  return (
    <svg
      width={size}
      height={size}
      style={{ transform: "rotate(-90deg)" }}
      role="img"
      aria-label="Progress ring"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
      />
    </svg>
  );
}

type DepositStep = 1 | 2 | 3;

function QRDisplay({ qrData }: { qrData: string }) {
  const isImage = qrData.startsWith("data:");
  if (!qrData) {
    return (
      <div
        className="rounded-xl p-4 text-center text-sm"
        style={{
          background: "rgba(239,68,68,0.1)",
          color: "#ef4444",
          border: "1px solid rgba(239,68,68,0.2)",
        }}
      >
        Payment QR not configured. Contact support.
      </div>
    );
  }
  if (isImage) {
    return (
      <div className="flex flex-col items-center gap-2">
        <img
          src={qrData}
          alt="Payment QR Code"
          className="w-48 h-48 rounded-xl object-contain"
          style={{ background: "white", padding: "8px" }}
        />
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center"
        style={{
          background: "rgba(0,201,167,0.15)",
          border: "1px solid rgba(0,201,167,0.3)",
        }}
      >
        <QrCode className="w-7 h-7" style={{ color: "#00c9a7" }} />
      </div>
      <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
        UPI ID
      </p>
      <div
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl"
        style={{
          background: "rgba(0,201,167,0.08)",
          border: "1px solid rgba(0,201,167,0.25)",
        }}
      >
        <span
          className="text-base font-bold font-mono"
          style={{ color: "#00c9a7" }}
        >
          {qrData}
        </span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard.writeText(qrData);
            toast.success("UPI ID copied!");
          }}
          className="p-1 rounded hover:bg-white/10 transition-colors"
          aria-label="Copy UPI ID"
        >
          <ClipboardCopy
            className="w-4 h-4"
            style={{ color: "rgba(255,255,255,0.6)" }}
          />
        </button>
      </div>
    </div>
  );
}

function DepositModal({
  open,
  onClose,
}: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState<DepositStep>(1);
  const [amount, setAmount] = useState("");
  const [utr, setUtr] = useState("");
  const [success, setSuccess] = useState(false);
  const { data: settings } = useDepositSettings();
  const { data: qrData = "" } = useGetPaymentQR();
  const submitRequest = useSubmitDepositRequest();

  const minAmt = settings ? Number(settings.minAmount) / 100 : 100;
  const maxAmt = settings ? Number(settings.maxAmount) / 100 : 50000;
  const enabled = settings?.enabled ?? true;

  function handleClose() {
    setStep(1);
    setAmount("");
    setUtr("");
    setSuccess(false);
    onClose();
  }

  function handleProceed() {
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
    setStep(2);
  }

  async function handleSubmitUTR() {
    if (utr.length < 6) {
      toast.error("UTR must be at least 6 characters");
      return;
    }
    try {
      const amountPaise = BigInt(Math.round(Number.parseFloat(amount) * 100));
      await submitRequest.mutateAsync({ amount: amountPaise, utrNumber: utr });
      setSuccess(true);
      setTimeout(() => {
        handleClose();
      }, 3000);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Submission failed");
    }
  }

  const STEPS = [
    { n: 1, label: "Amount" },
    { n: 2, label: "Payment" },
    { n: 3, label: "Confirm" },
  ];

  return (
    <Dialog open={open} onOpenChange={handleClose}>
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

        {/* Step indicator */}
        <div className="flex items-center gap-1 mb-1">
          {STEPS.map((s, i) => (
            <div key={s.n} className="flex items-center gap-1 flex-1">
              <div className="flex items-center gap-1.5">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background:
                      step >= s.n ? "#00c9a7" : "rgba(255,255,255,0.08)",
                    color: step >= s.n ? "#0a0e27" : "rgba(255,255,255,0.4)",
                  }}
                >
                  {s.n}
                </div>
                <span
                  className="text-xs"
                  style={{
                    color: step >= s.n ? "#00c9a7" : "rgba(255,255,255,0.4)",
                  }}
                >
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className="flex-1 h-px"
                  style={{
                    background:
                      step > s.n ? "#00c9a7" : "rgba(255,255,255,0.1)",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Amount */}
        {step === 1 && (
          <div className="space-y-4">
            {!enabled && (
              <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-3 text-sm text-destructive-foreground">
                Deposits are currently disabled by admin.
              </div>
            )}
            <div className="space-y-1.5">
              <Label className="text-muted-foreground text-sm">
                Amount (₹)
              </Label>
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
            <div className="grid grid-cols-4 gap-2">
              {[500, 1000, 2000, 5000].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setAmount(String(v))}
                  className="py-1.5 rounded-lg text-xs font-medium transition-colors hover:opacity-90"
                  style={{
                    backgroundColor:
                      amount === String(v)
                        ? "rgba(0,201,167,0.3)"
                        : "rgba(0,201,167,0.12)",
                    color: "#00c9a7",
                    border: `1px solid ${amount === String(v) ? "rgba(0,201,167,0.6)" : "rgba(0,201,167,0.25)"}`,
                  }}
                >
                  ₹{v}
                </button>
              ))}
            </div>
            <Button
              data-ocid="deposit.proceed_button"
              type="button"
              className="w-full font-display font-semibold"
              style={{
                background: "linear-gradient(135deg, #00c9a7, #00a885)",
                color: "#fff",
              }}
              onClick={handleProceed}
              disabled={!enabled || !amount}
            >
              Proceed to Payment
            </Button>
          </div>
        )}

        {/* Step 2: QR & Instructions */}
        {step === 2 && (
          <div className="space-y-4">
            <QRDisplay qrData={qrData} />
            <div
              className="rounded-xl p-3 space-y-2"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <p
                className="text-xs font-semibold"
                style={{ color: "rgba(255,255,255,0.7)" }}
              >
                Payment Steps:
              </p>
              {[
                "Open your UPI app (GPay, PhonePe, Paytm, etc.)",
                "Scan the QR code or enter the UPI ID shown above",
                `Enter the exact amount: ₹${amount}`,
                "Complete the payment and note the UTR/Transaction ID",
              ].map((step) => (
                <div key={step} className="flex items-start gap-2">
                  <span
                    className="w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold mt-0.5"
                    style={{
                      background: "rgba(0,201,167,0.2)",
                      color: "#00c9a7",
                    }}
                  >
                    {[
                      "Open your UPI app (GPay, PhonePe, Paytm, etc.)",
                      "Scan the QR code or enter the UPI ID shown above",
                      `Enter the exact amount: ₹${amount}`,
                      "Complete the payment and note the UTR/Transaction ID",
                    ].indexOf(step) + 1}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: "rgba(255,255,255,0.65)" }}
                  >
                    {step}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1 border-border text-muted-foreground text-sm h-9"
                onClick={() => setStep(1)}
              >
                Back
              </Button>
              <Button
                data-ocid="deposit.paid_button"
                type="button"
                className="flex-1 font-semibold text-sm h-9"
                style={{
                  background: "linear-gradient(135deg, #00c9a7, #00a885)",
                  color: "#fff",
                }}
                onClick={() => setStep(3)}
                disabled={!qrData}
              >
                I have paid → Enter UTR
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Submit UTR */}
        {step === 3 && (
          <div className="space-y-4">
            {success ? (
              <div
                className="flex flex-col items-center gap-3 py-4"
                data-ocid="deposit.success_state"
              >
                <CheckCircle
                  className="w-12 h-12"
                  style={{ color: "#00c9a7" }}
                />
                <p
                  className="text-center text-sm font-semibold"
                  style={{ color: "#00c9a7" }}
                >
                  Request submitted!
                </p>
                <p
                  className="text-center text-xs"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  Admin will verify within 24 hours. Closing…
                </p>
              </div>
            ) : (
              <>
                <div
                  className="rounded-xl p-3 text-center"
                  style={{
                    background: "rgba(0,201,167,0.08)",
                    border: "1px solid rgba(0,201,167,0.2)",
                  }}
                >
                  <p
                    className="text-xs"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                  >
                    You paid
                  </p>
                  <p
                    className="text-2xl font-bold font-display"
                    style={{ color: "#00c9a7" }}
                  >
                    ₹{amount}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-muted-foreground text-sm">
                    Enter UTR / Transaction ID
                  </Label>
                  <Input
                    data-ocid="deposit.utr_input"
                    type="text"
                    placeholder="e.g. 123456789012"
                    value={utr}
                    onChange={(e) => setUtr(e.target.value)}
                    className="bg-background border-border font-mono"
                  />
                  <p className="text-xs text-muted-foreground">
                    Minimum 6 characters
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 border-border text-muted-foreground text-sm h-9"
                    onClick={() => setStep(2)}
                  >
                    Back
                  </Button>
                  <Button
                    data-ocid="deposit.submit_button"
                    type="button"
                    className="flex-1 font-semibold text-sm h-9"
                    style={{
                      background: "linear-gradient(135deg, #00c9a7, #00a885)",
                      color: "#fff",
                    }}
                    onClick={handleSubmitUTR}
                    disabled={submitRequest.isPending || utr.length < 6}
                  >
                    {submitRequest.isPending
                      ? "Submitting…"
                      : "Submit Deposit Request"}
                  </Button>
                </div>
                {submitRequest.isError && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="deposit.error_state"
                  >
                    {submitRequest.error instanceof Error
                      ? submitRequest.error.message
                      : "Submission failed"}
                  </p>
                )}
              </>
            )}
          </div>
        )}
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
            <Label className="text-muted-foreground text-sm">Amount (₹)</Label>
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

const GAME_WALLETS = [
  { name: "ARGame", amount: "0.00", highlight: false },
  { name: "Lottery", amount: "0.36", highlight: true },
  { name: "Wickets9", amount: "0.00", highlight: false },
  { name: "Casino", amount: "0.00", highlight: false },
];

export function WalletPage() {
  const balance = useWalletStore((s) => s.balance);
  const [depositOpen, setDepositOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);

  useBalance();

  const balanceStr = formatBalance(balance);
  const mainWalletPercent = balance > 0n ? 100 : 0;

  const actionButtons = [
    {
      icon: <Wallet className="w-6 h-6" style={{ color: "#f59e0b" }} />,
      label: "Deposit",
      bg: "rgba(245,158,11,0.15)",
      border: "rgba(245,158,11,0.25)",
      action: () => setDepositOpen(true),
      ocid: "wallet.deposit_button",
    },
    {
      icon: <CreditCard className="w-6 h-6" style={{ color: "#3b82f6" }} />,
      label: "Withdraw",
      bg: "rgba(59,130,246,0.15)",
      border: "rgba(59,130,246,0.25)",
      action: () => setWithdrawOpen(true),
      ocid: "wallet.withdraw_button",
    },
    {
      icon: <FileText className="w-6 h-6" style={{ color: "#ec4899" }} />,
      label: "Deposit history",
      bg: "rgba(236,72,153,0.15)",
      border: "rgba(236,72,153,0.25)",
      action: () => {
        window.location.href = "/deposit-history";
      },
      ocid: "wallet.deposit_history_button",
    },
    {
      icon: <History className="w-6 h-6" style={{ color: "#00c9a7" }} />,
      label: "Withdrawal history",
      bg: "rgba(0,201,167,0.15)",
      border: "rgba(0,201,167,0.25)",
      action: () => {
        window.location.href = "/withdrawal-history";
      },
      ocid: "wallet.withdraw_history_button",
    },
  ];

  return (
    <div
      className="min-h-screen pb-24"
      style={{ backgroundColor: "#0a0e27" }}
      data-ocid="wallet.page"
    >
      {/* Header */}
      <div
        className="flex items-center px-4 py-4 sticky top-0 z-10"
        style={{
          backgroundColor: "#0d1535",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <button
          type="button"
          data-ocid="wallet.back_button"
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors-fast"
          onClick={() => window.history.back()}
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h1 className="flex-1 text-center text-white font-semibold text-base">
          Wallet
        </h1>
        <div className="w-8" />
      </div>

      {/* Balance hero */}
      <div className="flex flex-col items-center pt-8 pb-6 px-4">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mb-3"
          style={{
            background: "linear-gradient(135deg, #00c9a7, #0d8f79)",
            boxShadow: "0 0 24px rgba(0,201,167,0.4)",
          }}
        >
          <Wallet className="w-8 h-8 text-white" />
        </div>
        <p className="text-3xl font-bold text-white font-display">
          ₹{balanceStr}
        </p>
        <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.5)" }}>
          Total balance
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 px-4 mb-5">
        <div
          className="rounded-xl px-4 py-3"
          style={{
            backgroundColor: "#0d1535",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <p
            className="text-xs mb-0.5"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Total amount
          </p>
          <p className="text-white font-bold text-base">942</p>
        </div>
        <div
          className="rounded-xl px-4 py-3"
          style={{
            backgroundColor: "#0d1535",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <p
            className="text-xs mb-0.5"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Total deposit amount
          </p>
          <p className="text-white font-bold text-base">1800</p>
        </div>
      </div>

      {/* Circular progress rings */}
      <div className="grid grid-cols-2 gap-3 px-4 mb-5">
        <div
          className="flex flex-col items-center py-5 rounded-xl"
          style={{
            backgroundColor: "#0d1535",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div className="relative">
            <ProgressRing
              percent={mainWalletPercent}
              color="#00c9a7"
              size={110}
              strokeWidth={8}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <RefreshCw
                className="w-4 h-4 mb-1"
                style={{ color: "#00c9a7" }}
              />
            </div>
          </div>
          <p
            className="text-xs mt-2"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Main wallet
          </p>
          <p className="text-white font-bold text-sm mt-0.5">₹{balanceStr}</p>
        </div>

        <div
          className="flex flex-col items-center py-5 rounded-xl"
          style={{
            backgroundColor: "#0d1535",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div className="relative">
            <ProgressRing
              percent={0}
              color="rgba(255,255,255,0.15)"
              size={110}
              strokeWidth={8}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <RefreshCw
                className="w-4 h-4"
                style={{ color: "rgba(255,255,255,0.3)" }}
              />
            </div>
          </div>
          <p
            className="text-xs mt-2"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            3rd party wallet
          </p>
          <p
            className="font-bold text-sm mt-0.5"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            ₹0.00
          </p>
        </div>
      </div>

      {/* Main wallet transfer button */}
      <div className="px-4 mb-6">
        <button
          type="button"
          data-ocid="wallet.transfer_button"
          className="w-full py-3 rounded-full font-semibold text-white text-sm transition-smooth hover:opacity-90"
          style={{
            background: "linear-gradient(135deg, #00c9a7 0%, #00a885 100%)",
            boxShadow: "0 4px 20px rgba(0,201,167,0.3)",
          }}
        >
          Main wallet transfer
        </button>
      </div>

      {/* 4 action icon buttons */}
      <div className="grid grid-cols-4 gap-3 px-4 mb-6">
        {actionButtons.map(({ icon, label, bg, border, action, ocid }) => (
          <button
            key={label}
            type="button"
            data-ocid={ocid}
            onClick={action}
            className="flex flex-col items-center gap-2 py-4 rounded-xl transition-smooth hover:opacity-80"
            style={{
              backgroundColor: "#0d1535",
              border: `1px solid ${border}`,
            }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: bg }}
            >
              {icon}
            </div>
            <span
              className="text-xs text-center leading-tight"
              style={{ color: "rgba(255,255,255,0.8)" }}
            >
              {label}
            </span>
          </button>
        ))}
      </div>

      {/* Game wallet section */}
      <div className="px-4 mb-2">
        <p className="text-white font-semibold text-sm mb-3">Game wallet</p>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {GAME_WALLETS.map((gw) => (
            <div
              key={gw.name}
              className="flex-shrink-0 flex flex-col items-center py-4 px-5 rounded-xl min-w-[90px]"
              style={{
                backgroundColor: gw.highlight
                  ? "rgba(0,201,167,0.12)"
                  : "#0d1535",
                border: gw.highlight
                  ? "1px solid rgba(0,201,167,0.4)"
                  : "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <p
                className="text-sm font-semibold mb-1"
                style={{
                  color: gw.highlight ? "#00c9a7" : "rgba(255,255,255,0.7)",
                }}
              >
                {gw.name}
              </p>
              <p
                className="text-base font-bold"
                style={{ color: gw.highlight ? "#00c9a7" : "white" }}
              >
                ₹{gw.amount}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Modals */}
      <DepositModal open={depositOpen} onClose={() => setDepositOpen(false)} />
      <WithdrawModal
        open={withdrawOpen}
        onClose={() => setWithdrawOpen(false)}
      />
    </div>
  );
}
