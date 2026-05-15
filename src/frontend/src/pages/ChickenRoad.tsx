import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CRPhase,
  useCashOutChickenRoad,
  useChickenRoadHistory,
  useChickenRoadHop,
  useChickenRoadRound,
  useMyChickenRoadBets,
  usePlaceChickenRoadBet,
} from "@/hooks/useChickenRoad";
import type { CRBet, CRHopResult } from "@/hooks/useChickenRoad";
import { useWalletStore } from "@/hooks/useWalletStore";
import { History, TrendingUp, Wallet } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const TOTAL_LANES = 10;
const MULTIPLIER_PER_LANE = 0.2;
const BASE_MULTIPLIER = 1.0;
const QUICK_BETS = [10, 50, 100, 500, 1000];

function calcMultiplier(lane: number): number {
  return Number.parseFloat(
    (BASE_MULTIPLIER + lane * MULTIPLIER_PER_LANE).toFixed(2),
  );
}

type LaneState = "hidden" | "safe" | "obstacle" | "current";

function getLaneStates(
  currentLane: number,
  obstacleLanes: number[],
  totalRevealed: number,
  crashed: boolean,
): LaneState[] {
  const states: LaneState[] = Array(TOTAL_LANES).fill("hidden");
  for (let i = 0; i < TOTAL_LANES; i++) {
    const laneNum = i + 1; // lanes are 1-indexed
    if (laneNum < currentLane) {
      states[i] = obstacleLanes.includes(laneNum) ? "obstacle" : "safe";
    } else if (laneNum === currentLane && currentLane > 0) {
      states[i] = crashed ? "obstacle" : "current";
    } else if (laneNum <= totalRevealed) {
      states[i] = obstacleLanes.includes(laneNum) ? "obstacle" : "safe";
    }
  }
  return states;
}

// ─── Lane Cell ────────────────────────────────────────────────────────────────
function LaneCell({
  index,
  state,
  multiplier,
  isChickenHere,
}: {
  index: number;
  state: LaneState;
  multiplier: number;
  isChickenHere: boolean;
}) {
  const bg =
    state === "safe"
      ? "bg-[#0d3320] border-[#22c55e]"
      : state === "obstacle"
        ? "bg-[#3a0d0d] border-[#ef4444]"
        : state === "current"
          ? "bg-[#0d2535] border-[#00c9a7] shadow-[0_0_20px_rgba(0,201,167,0.5)]"
          : "bg-[#0d1535] border-[rgba(255,255,255,0.07)]";

  const laneLabel = `Lane ${index + 1}`;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04 }}
      className={`relative flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all duration-300 ${bg}`}
      data-ocid={`cr.lane.${index + 1}`}
    >
      {/* Left: lane number + multiplier */}
      <div className="flex items-center gap-3">
        <span className="text-xs text-muted-foreground w-14">{laneLabel}</span>
        <span
          className={`text-sm font-bold font-display ${
            state === "safe" || state === "current"
              ? "text-[#00c9a7]"
              : state === "obstacle"
                ? "text-[#ef4444]"
                : "text-muted-foreground"
          }`}
        >
          {multiplier.toFixed(2)}x
        </span>
      </div>

      {/* Center: chicken or status icon */}
      <div className="flex items-center justify-center w-12 h-8">
        <AnimatePresence>
          {isChickenHere && (
            <motion.span
              key="chicken"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="text-2xl select-none"
            >
              🐔
            </motion.span>
          )}
          {!isChickenHere && state === "safe" && (
            <motion.span
              key="safe"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-lg"
            >
              ✅
            </motion.span>
          )}
          {!isChickenHere && state === "obstacle" && (
            <motion.span
              key="obstacle"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              className="text-lg"
            >
              🔥
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Right: lane progress bar */}
      <div className="w-20 h-2 rounded-full bg-muted overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${
            state === "safe"
              ? "bg-[#22c55e]"
              : state === "obstacle"
                ? "bg-[#ef4444]"
                : state === "current"
                  ? "bg-[#00c9a7]"
                  : "bg-transparent"
          }`}
          initial={{ width: 0 }}
          animate={{
            width: state !== "hidden" ? "100%" : "0%",
          }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </motion.div>
  );
}

// ─── Multiplier Display ───────────────────────────────────────────────────────
function MultiplierDisplay({ value }: { value: number }) {
  return (
    <motion.div
      key={value}
      initial={{ scale: 0.8, opacity: 0.5 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="text-center py-4"
    >
      <p className="text-xs text-muted-foreground mb-1 uppercase tracking-widest">
        Current Multiplier
      </p>
      <p
        className="font-display font-bold text-5xl text-[#00c9a7]"
        style={{ textShadow: "0 0 30px rgba(0,201,167,0.6)" }}
        data-ocid="cr.multiplier"
      >
        {value.toFixed(2)}x
      </p>
    </motion.div>
  );
}

// ─── Game Result Overlay ──────────────────────────────────────────────────────
function GameResultOverlay({
  result,
  payout,
  onDismiss,
}: {
  result: "win" | "lose";
  payout: bigint;
  onDismiss: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      data-ocid="cr.result_overlay"
    >
      <div className="game-card p-8 max-w-sm w-full mx-4 text-center space-y-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
          className="text-7xl"
        >
          {result === "win" ? "🏆" : "💥"}
        </motion.div>
        <h2
          className={`font-display font-bold text-3xl ${
            result === "win" ? "text-[#00c9a7]" : "text-[#ef4444]"
          }`}
        >
          {result === "win" ? "You Won!" : "Crashed!"}
        </h2>
        <p className="text-muted-foreground text-sm">
          {result === "win"
            ? `Payout: ${payout.toString()} pts`
            : "Better luck next time!"}
        </p>
        <Button
          type="button"
          className="w-full btn-teal"
          data-ocid="cr.result.close_button"
          onClick={onDismiss}
        >
          Play Again
        </Button>
      </div>
    </motion.div>
  );
}

// ─── History Panel ────────────────────────────────────────────────────────────
function HistoryPanel() {
  const { data: history, isLoading } = useChickenRoadHistory(10n);

  return (
    <div className="game-card p-4" data-ocid="cr.history">
      <div className="flex items-center gap-2 mb-3">
        <History className="w-4 h-4 text-primary" />
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          Round History
        </span>
      </div>
      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-8 w-full rounded-lg" />
          ))}
        </div>
      ) : !history || history.length === 0 ? (
        <p
          className="text-xs text-muted-foreground text-center py-2"
          data-ocid="cr.history.empty_state"
        >
          No rounds yet
        </p>
      ) : (
        <div className="space-y-2">
          {history.map((r, i) => (
            <div
              key={r.id.toString()}
              className="flex items-center justify-between bg-secondary/40 rounded-lg px-3 py-2"
              data-ocid={`cr.history.item.${i + 1}`}
            >
              <span className="text-xs text-muted-foreground font-mono">
                #{r.id.toString()}
              </span>
              <div className="flex gap-1">
                {r.obstacleLanes.map((l) => (
                  <span
                    key={l.toString()}
                    className="text-[10px] px-1.5 py-0.5 rounded bg-[#3a0d0d] text-[#ef4444] border border-[#ef4444]/30"
                  >
                    L{l.toString()}
                  </span>
                ))}
              </div>
              <span className="text-xs text-[#00c9a7] font-semibold">
                {r.totalLanes.toString()} lanes
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── My Bets Panel ────────────────────────────────────────────────────────────
function MyBetsPanel() {
  const { data: bets, isLoading } = useMyChickenRoadBets();

  if (isLoading) return <Skeleton className="h-24 w-full rounded-xl" />;
  if (!bets || bets.length === 0)
    return (
      <div
        className="game-card p-4 text-center"
        data-ocid="cr.my_bets.empty_state"
      >
        <p className="text-muted-foreground text-sm">No bets yet</p>
      </div>
    );

  return (
    <div className="game-card p-4" data-ocid="cr.my_bets">
      <div className="flex items-center gap-2 mb-3">
        <TrendingUp className="w-4 h-4 text-accent" />
        <span className="font-display font-semibold text-foreground text-sm">
          My Bets
        </span>
      </div>
      <div className="space-y-2">
        {bets.slice(0, 8).map((bet: CRBet, i) => (
          <BetRow key={bet.id.toString()} bet={bet} index={i + 1} />
        ))}
      </div>
    </div>
  );
}

function BetRow({ bet, index }: { bet: CRBet; index: number }) {
  const statusColor = !bet.settled
    ? "text-muted-foreground"
    : bet.won
      ? "text-[#22c55e]"
      : "text-[#ef4444]";
  const statusLabel = !bet.settled
    ? bet.cashedOut
      ? "Cashed Out"
      : "Active"
    : bet.won
      ? `Won +${bet.payout}`
      : "Lost";

  return (
    <div
      className="flex items-center justify-between bg-secondary/40 rounded-lg px-3 py-2"
      data-ocid={`cr.my_bets.item.${index}`}
    >
      <div>
        <p className="text-sm text-foreground font-medium">
          {bet.amount.toString()} pts
        </p>
        <p className="text-xs text-muted-foreground">
          Lane {bet.currentLane.toString()}
        </p>
      </div>
      <span className={`text-sm font-semibold ${statusColor}`}>
        {statusLabel}
      </span>
    </div>
  );
}

// ─── Main Game Page ───────────────────────────────────────────────────────────
export function ChickenRoadPage() {
  const balance = useWalletStore((s) => s.balance);
  const { data: round, isLoading: roundLoading } = useChickenRoadRound();

  const placeBet = usePlaceChickenRoadBet();
  const hop = useChickenRoadHop();
  const cashOut = useCashOutChickenRoad();

  const [betAmount, setBetAmount] = useState("100");
  const [activeBetId, setActiveBetId] = useState<bigint | null>(null);
  const [currentLane, setCurrentLane] = useState(0);
  const [obstacleLanes, setObstacleLanes] = useState<number[]>([]);
  const [totalRevealed, setTotalRevealed] = useState(0);
  const [gameState, setGameState] = useState<
    "idle" | "betting" | "hopping" | "crashed" | "won" | "cashedout"
  >("idle");
  const [resultOverlay, setResultOverlay] = useState<{
    result: "win" | "lose";
    payout: bigint;
  } | null>(null);

  const isRoundActive = round?.phase === CRPhase.active;
  const isRoundWaiting = round?.phase === CRPhase.waiting || !round;

  const canBet = isRoundActive && gameState === "idle";
  const canHop =
    isRoundActive &&
    activeBetId !== null &&
    gameState === "betting" &&
    currentLane < TOTAL_LANES;
  const canCashOut =
    isRoundActive &&
    activeBetId !== null &&
    gameState === "betting" &&
    currentLane > 0;

  const currentMultiplier = calcMultiplier(currentLane);

  // Reset when new round starts
  const lastRoundIdRef = useRef<bigint | null>(null);
  useEffect(() => {
    if (!round) return;
    if (
      lastRoundIdRef.current !== null &&
      lastRoundIdRef.current !== round.id
    ) {
      // new round — reset game state
      if (
        gameState !== "idle" &&
        gameState !== "crashed" &&
        gameState !== "won" &&
        gameState !== "cashedout"
      ) {
        setGameState("idle");
        setActiveBetId(null);
        setCurrentLane(0);
        setObstacleLanes([]);
        setTotalRevealed(0);
      }
    }
    lastRoundIdRef.current = round.id;
  }, [round, gameState]);

  // Sync obstacle lanes from round when revealed
  useEffect(() => {
    if (round?.obstacleLanes) {
      const nums = round.obstacleLanes.map(Number);
      setObstacleLanes(nums);
    }
  }, [round?.obstacleLanes]);

  async function handlePlaceBet() {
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
      setCurrentLane(0);
      setTotalRevealed(0);
      setObstacleLanes([]);
      setGameState("betting");
      toast.success("Bet placed! Hop to the next lane!");
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Failed to place bet");
    }
  }

  async function handleHop() {
    if (!activeBetId) return;
    try {
      setGameState("hopping");
      const result: CRHopResult = await hop.mutateAsync(activeBetId);

      if (result.__kind__ === "safe") {
        const lane = Number(result.safe);
        setCurrentLane(lane);
        setTotalRevealed((prev) => Math.max(prev, lane));
        setGameState("betting");
        toast.success(
          `Lane ${lane} cleared! ×${calcMultiplier(lane).toFixed(2)}`,
        );
      } else if (result.__kind__ === "crashed") {
        const lane = Number(result.crashed);
        setCurrentLane(lane);
        setTotalRevealed((prev) => Math.max(prev, lane));
        setObstacleLanes((prev) => [...new Set([...prev, lane])]);
        setGameState("crashed");
        setResultOverlay({ result: "lose", payout: 0n });
      } else if (result.__kind__ === "cashedOut") {
        const payout = result.cashedOut;
        setGameState("cashedout");
        setResultOverlay({ result: "win", payout });
      } else if (result.__kind__ === "err") {
        setGameState("betting");
        toast.error(result.err);
      }
    } catch (e: unknown) {
      setGameState("betting");
      toast.error(e instanceof Error ? e.message : "Hop failed");
    }
  }

  async function handleCashOut() {
    if (!activeBetId) return;
    try {
      const payout = await cashOut.mutateAsync(activeBetId);
      setGameState("won");
      setResultOverlay({ result: "win", payout });
      toast.success(`Cashed out for ${payout.toString()} pts!`);
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Cash out failed");
    }
  }

  function handleDismissResult() {
    setResultOverlay(null);
    setActiveBetId(null);
    setCurrentLane(0);
    setObstacleLanes([]);
    setTotalRevealed(0);
    setGameState("idle");
  }

  const laneStates = getLaneStates(
    currentLane,
    obstacleLanes,
    totalRevealed,
    gameState === "crashed",
  );

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Result Overlay */}
      <AnimatePresence>
        {resultOverlay && (
          <GameResultOverlay
            result={resultOverlay.result}
            payout={resultOverlay.payout}
            onDismiss={handleDismissResult}
          />
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="sticky top-0 z-20 bg-card border-b border-border shadow-sm">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🐔</span>
            <h1 className="font-display font-bold text-foreground text-lg">
              Chicken Road
            </h1>
            <Badge
              className={`text-xs ${
                isRoundActive
                  ? "bg-[#0d3320] text-[#22c55e] border-[#22c55e]/40"
                  : "bg-secondary text-muted-foreground"
              }`}
              variant="outline"
              data-ocid="cr.round_status"
            >
              {roundLoading
                ? "Loading..."
                : isRoundActive
                  ? "LIVE"
                  : isRoundWaiting
                    ? "Waiting"
                    : "Ended"}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-primary" />
            <span
              className="font-display font-bold text-accent text-sm"
              data-ocid="cr.balance"
            >
              {balance.toString()} pts
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4 space-y-4">
        {/* Multiplier */}
        <div className="game-card">
          <MultiplierDisplay value={currentMultiplier} />
        </div>

        {/* Game Board */}
        <div className="game-card p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-3 font-semibold">
            Road Ahead
          </p>
          {roundLoading ? (
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: loading skeleton
                <Skeleton key={i} className="h-14 w-full rounded-xl" />
              ))}
            </div>
          ) : !isRoundActive && gameState === "idle" ? (
            <div
              className="text-center py-8 text-muted-foreground"
              data-ocid="cr.waiting_state"
            >
              <p className="text-4xl mb-3">🐔</p>
              <p className="text-sm font-medium">
                {isRoundWaiting
                  ? "Waiting for next round..."
                  : "Round ended. New round coming soon!"}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {/* Display lanes bottom-to-top (lane 10 at top, lane 1 at bottom) */}
              {Array.from({ length: TOTAL_LANES })
                .map((_, i) => TOTAL_LANES - 1 - i)
                .map((idx) => (
                  <LaneCell
                    key={idx}
                    index={idx}
                    state={laneStates[idx]}
                    multiplier={calcMultiplier(idx + 1)}
                    isChickenHere={
                      gameState !== "idle" &&
                      currentLane === idx + 1 &&
                      gameState !== "crashed"
                    }
                  />
                ))}
            </div>
          )}
        </div>

        {/* Bet Controls */}
        {gameState === "idle" && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="game-card p-4 space-y-4"
            data-ocid="cr.bet_panel"
          >
            <p className="font-display font-semibold text-foreground">
              Place Your Bet
            </p>
            <div className="space-y-2">
              <label
                htmlFor="cr-bet-amount"
                className="text-xs text-muted-foreground"
              >
                Bet Amount
              </label>
              <Input
                id="cr-bet-amount"
                data-ocid="cr.bet.input"
                type="number"
                min={1}
                value={betAmount}
                onChange={(e) => setBetAmount(e.target.value)}
                className="bg-secondary border-border text-foreground text-lg font-display"
                placeholder="Enter amount"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {QUICK_BETS.map((q) => (
                <button
                  key={q}
                  type="button"
                  data-ocid={`cr.bet.quick.${q}`}
                  onClick={() => setBetAmount(q.toString())}
                  className="px-3 py-1 rounded-md text-xs border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors-fast"
                >
                  {q}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between text-sm bg-secondary/30 rounded-lg px-3 py-2">
              <span className="text-muted-foreground">
                Potential (10 lanes)
              </span>
              <span className="text-accent font-bold font-display">
                {(
                  (Number.parseInt(betAmount) || 0) *
                  calcMultiplier(TOTAL_LANES)
                ).toFixed(0)}{" "}
                pts
              </span>
            </div>
            <Button
              type="button"
              className="w-full btn-teal text-white font-display font-bold text-base py-3"
              data-ocid="cr.bet.submit_button"
              onClick={handlePlaceBet}
              disabled={!canBet || placeBet.isPending}
            >
              {placeBet.isPending
                ? "Placing Bet..."
                : !isRoundActive
                  ? "Waiting for Round..."
                  : "Place Bet & Start"}
            </Button>
          </motion.div>
        )}

        {/* Hop + Cash Out Controls */}
        {(gameState === "betting" || gameState === "hopping") && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="game-card p-4 space-y-3"
            data-ocid="cr.hop_panel"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Progress</p>
                <p className="font-display font-bold text-foreground">
                  Lane {currentLane} / {TOTAL_LANES}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Multiplier</p>
                <p className="font-display font-bold text-[#00c9a7] text-xl">
                  {currentMultiplier.toFixed(2)}x
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-[#00c9a7]"
                animate={{ width: `${(currentLane / TOTAL_LANES) * 100}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                type="button"
                className="btn-teal text-white font-display font-bold py-4 text-base"
                data-ocid="cr.hop_button"
                onClick={handleHop}
                disabled={!canHop || hop.isPending}
              >
                {hop.isPending ? "Hopping..." : "🐔 Hop!"}
              </Button>
              <Button
                type="button"
                className="btn-orange text-white font-display font-bold py-4 text-base"
                data-ocid="cr.cashout_button"
                onClick={handleCashOut}
                disabled={!canCashOut || cashOut.isPending}
              >
                {cashOut.isPending
                  ? "Cashing Out..."
                  : `💰 Cash Out (${currentMultiplier.toFixed(2)}x)`}
              </Button>
            </div>
          </motion.div>
        )}

        {/* Game Over panel (when no overlay dismissed yet) */}
        {(gameState === "crashed" ||
          gameState === "won" ||
          gameState === "cashedout") &&
          !resultOverlay && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="game-card p-4 text-center space-y-3"
              data-ocid="cr.game_over_panel"
            >
              <p
                className={`font-display font-bold text-2xl ${
                  gameState === "crashed" ? "text-[#ef4444]" : "text-[#00c9a7]"
                }`}
              >
                {gameState === "crashed" ? "💥 Crashed!" : "🏆 Well Done!"}
              </p>
              <p className="text-muted-foreground text-sm">
                {gameState === "crashed"
                  ? `Hit an obstacle on Lane ${currentLane}`
                  : `Cleared ${currentLane} lanes at ${currentMultiplier.toFixed(2)}x`}
              </p>
              <Button
                type="button"
                className="btn-teal w-full"
                data-ocid="cr.play_again_button"
                onClick={handleDismissResult}
              >
                Play Again
              </Button>
            </motion.div>
          )}

        {/* My Bets */}
        <MyBetsPanel />

        {/* History */}
        <HistoryPanel />
      </div>
    </div>
  );
}
