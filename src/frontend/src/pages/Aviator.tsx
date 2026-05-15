import type { AviatorBet } from "@/backend";
import { RoundPhase } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStore } from "@/hooks/useAuthStore";
import {
  useAviatorGame,
  useAviatorHistory,
  useCashOutAviator,
  useMyAviatorBets,
  usePlaceAviatorBet,
} from "@/hooks/useAviator";
import { useWalletStore } from "@/hooks/useWalletStore";
import { useNavigate } from "@tanstack/react-router";
import {
  ChevronLeft,
  Clock,
  Plane,
  TrendingUp,
  Trophy,
  Wallet,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { toast } from "sonner";

// ─── Multiplier color helper ─────────────────────────────────────────────────
function multiplierColor(m: number): string {
  if (m >= 10) return "#ffd700"; // gold
  if (m >= 5) return "#00c9a7"; // teal
  if (m >= 2) return "#f59e0b"; // amber
  return "#ef4444"; // red
}

function crashBadgeClass(crashPoint: number): string {
  if (crashPoint >= 10)
    return "bg-yellow-500/20 text-yellow-300 border-yellow-500/40";
  if (crashPoint >= 5) return "bg-teal-500/20 text-teal-300 border-teal-500/40";
  if (crashPoint >= 2)
    return "bg-amber-500/20 text-amber-300 border-amber-500/40";
  return "bg-red-500/20 text-red-400 border-red-500/40";
}

// ─── Plane SVG ───────────────────────────────────────────────────────────────
function PlaneSVG({ crashed }: { crashed: boolean }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`w-16 h-16 drop-shadow-lg transition-transform duration-300 ${
        crashed ? "rotate-[135deg] opacity-60" : "-rotate-12"
      }`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="planeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={crashed ? "#ef4444" : "#00c9a7"} />
          <stop offset="100%" stopColor={crashed ? "#991b1b" : "#0ea5e9"} />
        </linearGradient>
      </defs>
      {/* Fuselage */}
      <path
        d="M8 32 L52 20 L56 32 L52 44 L8 32Z"
        fill="url(#planeGrad)"
        opacity="0.9"
      />
      {/* Wing */}
      <path
        d="M24 32 L40 16 L48 22 L32 32Z"
        fill="url(#planeGrad)"
        opacity="0.7"
      />
      {/* Tail */}
      <path d="M8 32 L20 22 L20 32Z" fill="url(#planeGrad)" opacity="0.8" />
      {/* Cockpit */}
      <circle cx="48" cy="29" r="4" fill="#fff" opacity="0.3" />
      {/* Exhaust flame */}
      {!crashed && (
        <>
          <ellipse cx="6" cy="32" rx="5" ry="3" fill="#f59e0b" opacity="0.8" />
          <ellipse cx="4" cy="32" rx="3" ry="2" fill="#fcd34d" opacity="0.9" />
        </>
      )}
      {/* Crash X */}
      {crashed && (
        <>
          <line
            x1="42"
            y1="26"
            x2="52"
            y2="36"
            stroke="#fca5a5"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="52"
            y1="26"
            x2="42"
            y2="36"
            stroke="#fca5a5"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

// ─── Crash history badges ────────────────────────────────────────────────────
function CrashHistoryBadge({ value }: { value: number }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold border ${crashBadgeClass(
        value,
      )}`}
    >
      {value.toFixed(2)}×
    </span>
  );
}

// ─── My bet row ──────────────────────────────────────────────────────────────
function BetRow({ bet, index }: { bet: AviatorBet; index: number }) {
  const statusColor = !bet.settled
    ? "text-muted-foreground"
    : bet.won
      ? "text-game-green"
      : "text-game-red";
  const statusLabel = !bet.settled
    ? "Active"
    : bet.won
      ? `+${bet.payout} pts`
      : "Crashed";
  const mult = bet.cashOutMultiplier
    ? `${(Number(bet.cashOutMultiplier) / 100).toFixed(2)}×`
    : "—";

  return (
    <div
      className="flex items-center justify-between bg-secondary/30 rounded-lg px-3 py-2"
      data-ocid={`aviator.my_bets.item.${index}`}
    >
      <div>
        <p className="text-sm text-foreground font-medium">
          {bet.amount.toString()} pts
        </p>
        <p className="text-xs text-muted-foreground">Cash out: {mult}</p>
      </div>
      <span className={`text-sm font-semibold ${statusColor}`}>
        {statusLabel}
      </span>
    </div>
  );
}

// ─── Game canvas section ─────────────────────────────────────────────────────
function GameCanvas({
  multiplier,
  phase,
  crashMultiplier,
}: {
  multiplier: number;
  phase: string;
  crashMultiplier: number | null;
}) {
  const isCrashed = phase === RoundPhase.crashed;
  const isFlying = phase === RoundPhase.flying;
  const isWaiting = phase === RoundPhase.waiting;

  const mColor = isCrashed ? "#ef4444" : multiplierColor(multiplier);

  const planeY = isFlying ? Math.min(60, (multiplier - 1) * 12) : 0;

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden"
      style={{
        height: 260,
        background:
          "linear-gradient(180deg, #06091e 0%, #0a0e27 60%, #0d1535 100%)",
      }}
      data-ocid="aviator.canvas"
    >
      {/* Grid lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10"
        viewBox="0 0 400 260"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={i * 65}
            x2="400"
            y2={i * 65}
            stroke="#00c9a7"
            strokeWidth="0.5"
          />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line
            key={`v-${i}`}
            x1={i * 57}
            y1="0"
            x2={i * 57}
            y2="260"
            stroke="#00c9a7"
            strokeWidth="0.5"
          />
        ))}
        {/* Curve path for flying */}
        {isFlying && (
          <path
            d={`M 0 260 Q 150 ${260 - planeY * 2} 400 ${260 - planeY * 3.5}`}
            fill="none"
            stroke="#00c9a7"
            strokeWidth="2"
            opacity="0.5"
          />
        )}
      </svg>

      {/* Stars background */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
        <div
          key={`star-pos-${i}`}
          className="absolute w-1 h-1 rounded-full bg-white/20"
          style={{
            left: `${(i * 37 + 5) % 100}%`,
            top: `${(i * 23 + 8) % 70}%`,
          }}
        />
      ))}

      {/* Plane */}
      <motion.div
        className="absolute left-[60%]"
        animate={{
          bottom: isFlying
            ? `${Math.min(65, 15 + planeY)}%`
            : isCrashed
              ? "10%"
              : "20%",
        }}
        transition={{ type: "spring", stiffness: 60, damping: 15 }}
        style={{ transform: "translateX(-50%)" }}
      >
        <PlaneSVG crashed={isCrashed} />
      </motion.div>

      {/* Center multiplier display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {isWaiting && (
            <motion.div
              key="waiting"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-center"
            >
              <p className="text-muted-foreground text-sm font-semibold uppercase tracking-wider mb-1">
                Next round in
              </p>
            </motion.div>
          )}
          {isFlying && (
            <motion.div
              key="flying"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <motion.span
                className="font-display font-bold leading-none block"
                style={{ fontSize: 56, color: mColor }}
                animate={{ textShadow: `0 0 30px ${mColor}88` }}
                transition={{ duration: 0.1 }}
              >
                {multiplier.toFixed(2)}×
              </motion.span>
              <p className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">
                Flying...
              </p>
            </motion.div>
          )}
          {isCrashed && (
            <motion.div
              key="crashed"
              initial={{ opacity: 0, scale: 1.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 12 }}
              className="text-center"
            >
              <span
                className="font-display font-bold leading-none block"
                style={{
                  fontSize: 52,
                  color: "#ef4444",
                  textShadow: "0 0 30px #ef444488",
                }}
              >
                {(crashMultiplier ?? multiplier).toFixed(2)}×
              </span>
              <p className="text-sm font-bold text-destructive mt-1 uppercase tracking-widest">
                🔥 Crashed!
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Phase badge top-left */}
      <div className="absolute top-3 left-3">
        <Badge
          className={`text-xs font-bold uppercase tracking-wide border ${
            isFlying
              ? "bg-teal-500/20 text-teal-300 border-teal-500/40"
              : isCrashed
                ? "bg-red-500/20 text-red-400 border-red-500/40"
                : "bg-muted text-muted-foreground border-border"
          }`}
        >
          {isFlying ? (
            <>
              <Zap className="w-3 h-3 mr-1" />
              Flying
            </>
          ) : isCrashed ? (
            "Crashed"
          ) : (
            <>
              <Clock className="w-3 h-3 mr-1" />
              Waiting
            </>
          )}
        </Badge>
      </div>
    </div>
  );
}

// ─── Main page ───────────────────────────────────────────────────────────────
export function AviatorPage() {
  const gameState = useAviatorGame();
  const balance = useWalletStore((s) => s.balance);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)();
  const [betAmount, setBetAmount] = useState("100");
  const [activeBetId, setActiveBetId] = useState<bigint | null>(null);
  const [cashedOut, setCashedOut] = useState(false);
  const [lastWin, setLastWin] = useState<number | null>(null);

  const placeBet = usePlaceAviatorBet();
  const cashOut = useCashOutAviator();
  const { data: history } = useAviatorHistory();
  const { data: myBets, isLoading: betsLoading } = useMyAviatorBets();

  const navigate = useNavigate();

  const isFlying = gameState.phase === RoundPhase.flying;
  const isCrashed = gameState.phase === RoundPhase.crashed;
  const isWaiting = gameState.phase === RoundPhase.waiting;

  const hasActiveBet = activeBetId !== null && !cashedOut && !isCrashed;
  const canBet =
    (isWaiting || (isFlying && !hasActiveBet)) && !placeBet.isPending;
  const QUICK_AMOUNTS = [10, 50, 100, 500, 1000];

  // When round crashes, clear active bet
  const handleCrash = useCallback(() => {
    if (activeBetId !== null && !cashedOut) {
      setLastWin(null);
    }
    setActiveBetId(null);
    setCashedOut(false);
  }, [activeBetId, cashedOut]);

  // Auto-clear on new crash
  if (isCrashed && activeBetId !== null) {
    handleCrash();
  }

  async function handlePlaceBet() {
    if (!isAuthenticated) {
      toast.error("Please login to place a bet");
      return;
    }
    const amount = BigInt(Math.max(0, Number.parseInt(betAmount) || 0));
    if (amount <= 0n) {
      toast.error("Enter a valid bet amount");
      return;
    }
    if (amount > balance) {
      toast.error("Insufficient balance");
      return;
    }
    try {
      const betId = await placeBet.mutateAsync(amount);
      setActiveBetId(betId);
      setCashedOut(false);
      setLastWin(null);
      toast.success("Bet placed! Cash out before crash!");
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Failed to place bet");
    }
  }

  async function handleCashOut() {
    if (!activeBetId) return;
    const multiplierX100 = BigInt(Math.round(gameState.multiplier * 100));
    try {
      const payout = await cashOut.mutateAsync({
        betId: activeBetId,
        multiplierX100,
      });
      setLastWin(Number(payout));
      setCashedOut(true);
      setActiveBetId(null);
      toast.success(
        `Cashed out at ${gameState.multiplier.toFixed(2)}× — Won ${payout} pts!`,
      );
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Cash out failed");
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24" data-ocid="aviator.page">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-card border-b border-border flex items-center gap-3 px-4 py-3">
        <button
          type="button"
          onClick={() => navigate({ to: "/" })}
          data-ocid="aviator.back_link"
          className="text-muted-foreground hover:text-foreground transition-colors-fast"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <Plane className="w-5 h-5 text-primary" />
        <h1 className="font-display font-bold text-foreground text-lg flex-1">
          Aviator
        </h1>
        <div className="flex items-center gap-1.5 bg-secondary/60 rounded-lg px-3 py-1.5">
          <Wallet className="w-3.5 h-3.5 text-primary" />
          <span
            className="font-display font-bold text-accent text-sm"
            data-ocid="aviator.balance"
          >
            {balance.toString()} pts
          </span>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4 space-y-4">
        {/* Crash history */}
        {history && history.length > 0 && (
          <div
            className="flex gap-1.5 flex-wrap items-center"
            data-ocid="aviator.crash_history"
          >
            <TrendingUp className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
            {history.slice(0, 12).map((r) => (
              <CrashHistoryBadge
                key={r.id.toString()}
                value={Number(r.crashPoint) / 100}
              />
            ))}
          </div>
        )}

        {/* Game canvas */}
        <GameCanvas
          multiplier={gameState.multiplier}
          phase={gameState.phase}
          crashMultiplier={gameState.crashMultiplier}
        />

        {/* Countdown overlay (waiting) */}
        <AnimatePresence>
          {isWaiting && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="game-card p-3 flex items-center justify-center gap-3"
              data-ocid="aviator.countdown"
            >
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground text-sm">
                Next round in
              </span>
              <span className="font-display font-bold text-foreground text-xl">
                {gameState.countdown}s
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Win/Loss result banner */}
        <AnimatePresence>
          {isCrashed && (
            <motion.div
              key="result-banner"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className={`game-card p-4 text-center border ${
                lastWin !== null
                  ? "border-teal-500/40 bg-teal-500/10"
                  : "border-red-500/30 bg-red-500/10"
              }`}
              data-ocid="aviator.result_banner"
            >
              {lastWin !== null ? (
                <>
                  <p className="text-teal-300 font-display font-bold text-xl">
                    🎉 You Won!
                  </p>
                  <p className="text-teal-200 text-sm mt-0.5">+{lastWin} pts</p>
                </>
              ) : (
                <>
                  <p className="text-destructive font-display font-bold text-xl">
                    💥 Crashed!
                  </p>
                  <p className="text-muted-foreground text-sm mt-0.5">
                    Better luck next round
                  </p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bet controls */}
        <div className="game-card p-4 space-y-4" data-ocid="aviator.bet_panel">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-accent" />
            <span className="font-display font-semibold text-foreground">
              Place Bet
            </span>
            {isFlying && hasActiveBet && (
              <Badge className="ml-auto bg-teal-500/20 text-teal-300 border border-teal-500/40 text-xs">
                Bet active
              </Badge>
            )}
          </div>

          {/* Amount input */}
          <div>
            <label
              htmlFor="aviator-bet-amount"
              className="text-xs text-muted-foreground mb-1 block"
            >
              Bet Amount
            </label>
            <Input
              id="aviator-bet-amount"
              data-ocid="aviator.bet.input"
              type="number"
              min={1}
              value={betAmount}
              onChange={(e) => setBetAmount(e.target.value)}
              className="bg-secondary border-border text-foreground"
              placeholder="Enter amount"
              disabled={!canBet}
            />
          </div>

          {/* Quick amounts */}
          <div className="flex gap-2 flex-wrap">
            {QUICK_AMOUNTS.map((q) => (
              <button
                key={q}
                type="button"
                data-ocid={`aviator.quick_bet.${q}`}
                onClick={() => setBetAmount(q.toString())}
                disabled={!canBet}
                className="px-3 py-1 rounded-md text-xs border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors-fast disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Place bet / Cash out buttons */}
          <div className="grid grid-cols-1 gap-3">
            {/* Cash out — only shown when flying with active bet */}
            <AnimatePresence>
              {isFlying && hasActiveBet && (
                <motion.div
                  key="cashout"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <Button
                    type="button"
                    className="w-full h-14 text-lg font-display font-bold"
                    style={{
                      background: `linear-gradient(135deg, ${multiplierColor(gameState.multiplier)}, ${multiplierColor(gameState.multiplier)}99)`,
                      boxShadow: `0 0 24px ${multiplierColor(gameState.multiplier)}55`,
                      color: "#000",
                    }}
                    data-ocid="aviator.cashout_button"
                    onClick={handleCashOut}
                    disabled={cashOut.isPending}
                  >
                    {cashOut.isPending
                      ? "Cashing out..."
                      : `Cash Out ${gameState.multiplier.toFixed(2)}×`}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Place bet button */}
            {!(isFlying && hasActiveBet) && (
              <Button
                type="button"
                className="w-full h-12 font-display font-bold text-base btn-teal"
                data-ocid="aviator.place_bet_button"
                onClick={handlePlaceBet}
                disabled={!canBet || placeBet.isPending}
              >
                {placeBet.isPending
                  ? "Placing..."
                  : isFlying
                    ? "Bet (mid-round)"
                    : "Place Bet"}
              </Button>
            )}
          </div>

          {!isAuthenticated && (
            <p className="text-center text-xs text-muted-foreground">
              <a href="/login" className="text-primary underline">
                Login
              </a>{" "}
              to place bets
            </p>
          )}
        </div>

        {/* My bets */}
        <div className="game-card p-4" data-ocid="aviator.my_bets">
          <div className="flex items-center gap-2 mb-3">
            <Trophy className="w-4 h-4 text-accent" />
            <span className="font-display font-semibold text-foreground">
              My Bets
            </span>
          </div>
          {betsLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : !myBets || myBets.length === 0 ? (
            <div
              className="text-center py-4"
              data-ocid="aviator.my_bets.empty_state"
            >
              <Plane className="w-8 h-8 text-muted-foreground mx-auto mb-2 opacity-40" />
              <p className="text-muted-foreground text-sm">
                No bets yet — place your first bet!
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {myBets.slice(0, 10).map((bet: AviatorBet, i) => (
                <BetRow key={bet.id.toString()} bet={bet} index={i + 1} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
