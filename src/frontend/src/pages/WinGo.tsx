import { Color, PeriodType, Size } from "@/backend";
import type { BetTarget, PeriodState, WinGoResult } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCurrentPeriod,
  usePeriodHistory,
  usePlaceBet,
} from "@/hooks/useBackend";
import { useBackendActor } from "@/hooks/useBackend";
import { useWalletStore } from "@/hooks/useWalletStore";
import { Clock, TrendingUp, Trophy, Wallet } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── constants ───────────────────────────────────────────────────────────────
const PERIOD_TABS: { label: string; value: PeriodType }[] = [
  { label: "30 Sec", value: PeriodType.sec30 },
  { label: "1 Min", value: PeriodType.min1 },
  { label: "3 Min", value: PeriodType.min3 },
  { label: "5 Min", value: PeriodType.min5 },
];

const QUICK_AMOUNTS = [10, 50, 100, 500, 1000];

// WinGo coloring rules per number
function numberColor(n: number): "green" | "violet" | "red" {
  if (n === 0 || n === 5) return "violet";
  if (n >= 1 && n <= 4) return "green";
  return "red"; // 6-9
}

const COLOR_LABEL: Record<Color, string> = {
  [Color.green]: "Green",
  [Color.violet]: "Violet",
  [Color.red]: "Red",
};

// ─── small sub-components ────────────────────────────────────────────────────
function NumberBall({
  n,
  selected,
  onClick,
}: { n: number; selected: boolean; onClick: () => void }) {
  const c = numberColor(n);
  const border =
    c === "green"
      ? "border-game-green"
      : c === "red"
        ? "border-game-red"
        : "border-game-violet";
  const text =
    c === "green"
      ? "text-game-green"
      : c === "red"
        ? "text-game-red"
        : "text-game-violet";
  const glow =
    c === "green"
      ? "shadow-[0_0_14px_oklch(0.65_0.2_150/0.7)]"
      : c === "red"
        ? "shadow-[0_0_14px_oklch(0.6_0.2_25/0.7)]"
        : "shadow-[0_0_14px_oklch(0.58_0.22_280/0.7)]";
  return (
    <button
      type="button"
      data-ocid={`wingo.number.${n}`}
      onClick={onClick}
      className={`w-10 h-10 rounded-full border-2 font-display font-bold text-base transition-smooth
        ${border} ${text}
        ${selected ? `bg-card ${glow} scale-110` : "bg-card/50 hover:bg-card"}
      `}
    >
      {n}
    </button>
  );
}

function ResultBall({ result }: { result: WinGoResult }) {
  const c = result.color;
  const bg =
    c === Color.green
      ? "bg-game-green"
      : c === Color.red
        ? "bg-game-red"
        : "bg-game-violet";
  return (
    <motion.div
      key={result.number.toString()}
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`w-14 h-14 rounded-full ${bg} flex items-center justify-center font-display font-bold text-2xl text-white shadow-lg`}
    >
      {result.number.toString()}
    </motion.div>
  );
}

function MiniResultBall({ state }: { state: PeriodState }) {
  if (!state.hasResult || !state.result) {
    return (
      <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs text-muted-foreground">
        ?
      </div>
    );
  }
  const { number, color } = state.result;
  const bg =
    color === Color.green
      ? "bg-game-green"
      : color === Color.red
        ? "bg-game-red"
        : "bg-game-violet";
  return (
    <div
      className={`w-7 h-7 rounded-full ${bg} flex items-center justify-center font-bold text-xs text-white`}
    >
      {number.toString()}
    </div>
  );
}

// ─── countdown hook ──────────────────────────────────────────────────────────
function useCountdown(
  period: PeriodState | null | undefined,
  onZero: () => void,
) {
  const [secs, setSecs] = useState(0);
  const calledRef = useRef(false);

  useEffect(() => {
    if (!period) return;
    calledRef.current = false;
    const tick = () => {
      const now = Date.now();
      const endMs = Number(period.endTime) / 1_000_000;
      const remaining = Math.max(0, Math.floor((endMs - now) / 1000));
      setSecs(remaining);
      if (remaining === 0 && !calledRef.current) {
        calledRef.current = true;
        onZero();
      }
    };
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [period, onZero]);

  return secs;
}

// ─── bet dialog ──────────────────────────────────────────────────────────────
interface BetDialogProps {
  open: boolean;
  target: BetTarget | null;
  periodType: PeriodType;
  periodNumber: bigint;
  balance: bigint;
  onClose: () => void;
  onConfirm: (amount: bigint) => void;
  isPending: boolean;
}

function BetDialog({
  open,
  target,
  periodType: _periodType,
  periodNumber: _periodNumber,
  balance,
  onClose,
  onConfirm,
  isPending,
}: BetDialogProps) {
  const [amountStr, setAmountStr] = useState("100");

  const targetLabel = target
    ? target.__kind__ === "color"
      ? `Color: ${COLOR_LABEL[target.color]}`
      : target.__kind__ === "size"
        ? `Size: ${target.size === Size.big ? "Big" : "Small"}`
        : `Number: ${target.number.toString()}`
    : "";

  const multiplier = target?.__kind__ === "number" ? 9 : 2;
  const amount = BigInt(Math.max(0, Number.parseInt(amountStr) || 0));
  const potentialWin = amount * BigInt(multiplier);

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="bg-card border-border max-w-sm"
        data-ocid="wingo.bet.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">
            Place Bet
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Target:</span>
            <Badge variant="outline" className="font-semibold text-foreground">
              {targetLabel}
            </Badge>
            <Badge variant="outline" className="text-accent">
              ×{multiplier}
            </Badge>
          </div>
          <div className="flex items-center gap-2 bg-secondary/50 rounded-lg px-3 py-2">
            <Wallet className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Balance:</span>
            <span className="text-sm font-semibold text-foreground">
              {balance.toString()} pts
            </span>
          </div>
          <div>
            <label
              htmlFor="bet-amount-input"
              className="text-sm text-muted-foreground mb-1 block"
            >
              Bet Amount
            </label>
            <Input
              id="bet-amount-input"
              data-ocid="wingo.bet.input"
              type="number"
              min={1}
              value={amountStr}
              onChange={(e) => setAmountStr(e.target.value)}
              className="bg-secondary border-border text-foreground"
              placeholder="Enter amount"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {QUICK_AMOUNTS.map((q) => (
              <button
                key={q}
                type="button"
                data-ocid={`wingo.bet.quick.${q}`}
                onClick={() => setAmountStr(q.toString())}
                className="px-3 py-1 rounded-md text-xs border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors-fast"
              >
                {q}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between text-sm bg-secondary/30 rounded-lg px-3 py-2">
            <span className="text-muted-foreground">Potential Win</span>
            <span className="text-accent font-bold font-display">
              {potentialWin.toString()} pts
            </span>
          </div>
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              data-ocid="wingo.bet.cancel_button"
              onClick={onClose}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="flex-1 bg-primary text-primary-foreground hover:opacity-90"
              data-ocid="wingo.bet.confirm_button"
              onClick={() => onConfirm(amount)}
              disabled={isPending || amount <= 0n || amount > balance}
            >
              {isPending ? "Placing..." : "Confirm Bet"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── main page ───────────────────────────────────────────────────────────────
export function WinGoPage() {
  const [activePeriod, setActivePeriod] = useState<PeriodType>(
    PeriodType.sec30,
  );
  const [pendingTarget, setPendingTarget] = useState<BetTarget | null>(null);
  const [betDialogOpen, setBetDialogOpen] = useState(false);

  const balance = useWalletStore((s) => s.balance);
  const { actor } = useBackendActor();

  const { data: period, isLoading: periodLoading } =
    useCurrentPeriod(activePeriod);
  const { data: history } = usePeriodHistory(activePeriod, 10n);
  const placeBet = usePlaceBet();

  const handleSettle = useCallback(async () => {
    if (!actor) return;
    try {
      await actor.settlePeriods();
    } catch (_) {
      /* silent */
    }
  }, [actor]);

  const secs = useCountdown(period, handleSettle);

  const urgent = secs <= 5;
  const betting_closed = secs <= 3;

  function openBet(target: BetTarget) {
    if (betting_closed) {
      toast.error("Betting closed for this period");
      return;
    }
    setPendingTarget(target);
    setBetDialogOpen(true);
  }

  async function confirmBet(amount: bigint) {
    if (!pendingTarget || !period) return;
    if (amount <= 0n) {
      toast.error("Enter a valid amount");
      return;
    }
    try {
      await placeBet.mutateAsync({
        periodType: activePeriod,
        periodNumber: period.periodNumber,
        target: pendingTarget,
        amount,
      });
      toast.success("Bet placed successfully!");
      setBetDialogOpen(false);
      setPendingTarget(null);
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Failed to place bet");
    }
  }

  // Format seconds as MM:SS
  function fmtTime(s: number) {
    const m = Math.floor(s / 60);
    const ss = s % 60;
    return `${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  }

  const isSelectedColor = (c: Color) =>
    pendingTarget?.__kind__ === "color" && pendingTarget.color === c;
  const isSelectedSize = (sz: Size) =>
    pendingTarget?.__kind__ === "size" && pendingTarget.size === sz;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* ── Period tabs ── */}
      <div className="sticky top-0 z-20 bg-card border-b border-border shadow-sm">
        <div className="flex">
          {PERIOD_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              data-ocid={`wingo.period.tab.${tab.value}`}
              onClick={() => setActivePeriod(tab.value)}
              className={`flex-1 py-3 text-sm font-semibold font-display transition-colors-fast border-b-2
                ${
                  activePeriod === tab.value
                    ? "text-primary border-primary"
                    : "text-muted-foreground border-transparent hover:text-foreground"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4 space-y-4">
        {/* ── Header info card ── */}
        <div className="game-card p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground text-sm">Balance</span>
            <span
              className="font-display font-bold text-accent text-lg"
              data-ocid="wingo.balance"
            >
              {balance.toString()} pts
            </span>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Period</p>
            {periodLoading ? (
              <Skeleton className="h-4 w-32" />
            ) : (
              <p
                className="font-mono text-xs text-primary"
                data-ocid="wingo.period_number"
              >
                {period?.periodNumber?.toString() ?? "—"}
              </p>
            )}
          </div>
        </div>

        {/* ── Timer + Result ── */}
        <div className="game-card p-5 text-center space-y-3">
          <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
            <Clock className="w-4 h-4" />
            <span>Time Remaining</span>
          </div>

          {periodLoading ? (
            <Skeleton className="h-16 w-40 mx-auto" />
          ) : (
            <motion.div
              key={secs}
              className={`font-display font-bold text-5xl tracking-widest ${
                urgent ? "text-destructive" : "text-foreground"
              }`}
              animate={urgent ? { scale: [1, 1.05, 1] } : {}}
              transition={{
                duration: 0.4,
                repeat: urgent ? Number.POSITIVE_INFINITY : 0,
              }}
              data-ocid="wingo.countdown"
            >
              {fmtTime(secs)}
            </motion.div>
          )}

          {/* Show result when period has one */}
          <AnimatePresence mode="wait">
            {period?.hasResult && period.result ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-2"
                data-ocid="wingo.result"
              >
                <ResultBall result={period.result} />
                <div className="flex gap-3 items-center">
                  <Badge
                    className={
                      period.result.color === Color.green
                        ? "bg-game-green text-white"
                        : period.result.color === Color.red
                          ? "bg-game-red text-white"
                          : "bg-game-violet text-white"
                    }
                  >
                    {COLOR_LABEL[period.result.color]}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-foreground capitalize"
                  >
                    {period.result.size}
                  </Badge>
                </div>
              </motion.div>
            ) : (
              <motion.p
                key="waiting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs text-muted-foreground"
              >
                {betting_closed ? "Processing result..." : "Place your bets!"}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* ── Recent Results ── */}
        {history && history.length > 0 && (
          <div className="game-card p-3">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">
                Recent Results
              </span>
            </div>
            <div
              className="flex gap-2 flex-wrap"
              data-ocid="wingo.recent_results"
            >
              {history.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: history items have no stable id
                <MiniResultBall key={`result-${i}`} state={s} />
              ))}
            </div>
          </div>
        )}

        {/* ── Betting Area ── */}
        <div className="game-card p-4 space-y-5">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-accent" />
            <span className="font-display font-semibold text-foreground">
              Place Your Bet
            </span>
            {betting_closed && (
              <Badge variant="destructive" className="ml-auto text-xs">
                Closed
              </Badge>
            )}
          </div>

          {/* Color buttons */}
          <div>
            <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wide">
              Color (×2)
            </p>
            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  color: Color.green,
                  label: "Green",
                  bg: "bg-game-green",
                  glow: "hover:shadow-[0_0_20px_oklch(0.65_0.2_150/0.5)]",
                },
                {
                  color: Color.violet,
                  label: "Violet",
                  bg: "bg-game-violet",
                  glow: "hover:shadow-[0_0_20px_oklch(0.58_0.22_280/0.5)]",
                },
                {
                  color: Color.red,
                  label: "Red",
                  bg: "bg-game-red",
                  glow: "hover:shadow-[0_0_20px_oklch(0.6_0.2_25/0.5)]",
                },
              ].map(({ color, label, bg, glow }) => (
                <button
                  key={color}
                  type="button"
                  data-ocid={`wingo.color.${color}`}
                  disabled={betting_closed}
                  onClick={() => openBet({ __kind__: "color", color })}
                  className={`py-3 rounded-xl ${bg} text-white font-display font-semibold text-sm
                    transition-smooth ${glow} active:scale-95
                    disabled:opacity-40 disabled:cursor-not-allowed
                    ${isSelectedColor(color) ? "ring-2 ring-white/50 scale-105" : ""}
                  `}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Number balls */}
          <div>
            <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wide">
              Number (×9)
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <NumberBall
                  key={n}
                  n={n}
                  selected={
                    pendingTarget?.__kind__ === "number" &&
                    Number(pendingTarget.number) === n
                  }
                  onClick={() =>
                    openBet({ __kind__: "number", number: BigInt(n) })
                  }
                />
              ))}
            </div>
          </div>

          {/* Size buttons */}
          <div>
            <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wide">
              Size (×2)
            </p>
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  { size: Size.big, label: "Big", range: "5 - 9" },
                  { size: Size.small, label: "Small", range: "0 - 4" },
                ] as const
              ).map(({ size, label, range }) => (
                <button
                  key={size}
                  type="button"
                  data-ocid={`wingo.size.${size}`}
                  disabled={betting_closed}
                  onClick={() => openBet({ __kind__: "size", size })}
                  className={`py-3 rounded-xl border-2 font-display font-semibold text-sm transition-smooth
                    active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
                    ${
                      isSelectedSize(size)
                        ? "bg-primary/20 border-primary text-primary"
                        : "bg-secondary border-border text-foreground hover:border-primary/60 hover:text-primary"
                    }
                  `}
                >
                  <span className="block">{label}</span>
                  <span className="text-xs font-normal opacity-70">
                    {range}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── My Bets ── */}
        <MyBetsPanel periodType={activePeriod} />
      </div>

      {/* ── Bet Dialog ── */}
      <BetDialog
        open={betDialogOpen}
        target={pendingTarget}
        periodType={activePeriod}
        periodNumber={period?.periodNumber ?? 0n}
        balance={balance}
        onClose={() => {
          setBetDialogOpen(false);
          setPendingTarget(null);
        }}
        onConfirm={confirmBet}
        isPending={placeBet.isPending}
      />
    </div>
  );
}

import type { Bet } from "@/backend";
// ─── My Bets panel ───────────────────────────────────────────────────────────
import { useMyBets } from "@/hooks/useBackend";

function MyBetsPanel({ periodType }: { periodType: PeriodType }) {
  const { data: bets, isLoading } = useMyBets(periodType);

  if (isLoading) return <Skeleton className="h-24 w-full rounded-xl" />;
  if (!bets || bets.length === 0)
    return (
      <div
        className="game-card p-4 text-center"
        data-ocid="wingo.my_bets.empty_state"
      >
        <p className="text-muted-foreground text-sm">
          No bets placed yet this period
        </p>
      </div>
    );

  return (
    <div className="game-card p-4" data-ocid="wingo.my_bets">
      <p className="font-display font-semibold text-foreground mb-3">My Bets</p>
      <div className="space-y-2">
        {bets.slice(0, 10).map((bet: Bet, i) => (
          <BetRow key={bet.id.toString()} bet={bet} index={i + 1} />
        ))}
      </div>
    </div>
  );
}

function BetRow({ bet, index }: { bet: Bet; index: number }) {
  const targetStr =
    bet.target.__kind__ === "color"
      ? `Color: ${COLOR_LABEL[bet.target.color]}`
      : bet.target.__kind__ === "size"
        ? `Size: ${bet.target.size === Size.big ? "Big" : "Small"}`
        : `Number: ${bet.target.number.toString()}`;

  const statusColor = !bet.settled
    ? "text-muted-foreground"
    : bet.won
      ? "text-game-green"
      : "text-game-red";
  const statusLabel = !bet.settled
    ? "Pending"
    : bet.won
      ? `Won +${bet.payout}`
      : "Lost";

  return (
    <div
      className="flex items-center justify-between bg-secondary/40 rounded-lg px-3 py-2"
      data-ocid={`wingo.my_bets.item.${index}`}
    >
      <div>
        <p className="text-sm text-foreground font-medium">{targetStr}</p>
        <p className="text-xs text-muted-foreground">
          {bet.amount.toString()} pts
        </p>
      </div>
      <span className={`text-sm font-semibold ${statusColor}`}>
        {statusLabel}
      </span>
    </div>
  );
}
