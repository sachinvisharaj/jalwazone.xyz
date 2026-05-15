import { a as useAuthStore, d as useQueryClient, r as reactExports, j as jsxRuntimeExports, W as Wallet, b as ue } from "./index-BXekjxEf.js";
import { B as Badge } from "./badge-D1QFotlM.js";
import { B as Button } from "./button-CZ7u37to.js";
import { I as Input } from "./index-CWPM-5p8.js";
import { S as Skeleton } from "./skeleton-DsBWVvPd.js";
import { a as useQuery, u as useMutation, b as useActor, d as createActor, e as CRPhase } from "./backend-OFuDyh-f.js";
import { u as useWalletStore } from "./useWalletStore-BKbV-5K8.js";
import { A as AnimatePresence, T as TrendingUp } from "./index-C-V4ECfg.js";
import { m as motion } from "./proxy-8SAwQqSs.js";
import { H as History } from "./history-CJROepT6.js";
function useBackendActor() {
  return useActor(createActor);
}
function useChickenRoadRound() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["crRound"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getChickenRoadRound();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 500
  });
}
function useChickenRoadHistory(count = 10n) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["crHistory", count.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getChickenRoadHistory(count);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5e3
  });
}
function useMyChickenRoadBets() {
  const { actor, isFetching } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  return useQuery({
    queryKey: ["myCRBets", token],
    queryFn: async () => {
      if (!actor || !token) return [];
      const res = await actor.getMyChickenRoadBets(token);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    enabled: !!actor && !isFetching && !!token,
    refetchInterval: 3e3
  });
}
function usePlaceChickenRoadBet() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (amount) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.placeChickenRoadBet(token, { amount });
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["balance"] });
      qc.invalidateQueries({ queryKey: ["myCRBets"] });
    }
  });
}
function useChickenRoadHop() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (betId) => {
      if (!actor || !token) throw new Error("Not authenticated");
      return actor.chickenRoadHop(token, { betId });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myCRBets"] });
      qc.invalidateQueries({ queryKey: ["crRound"] });
    }
  });
}
function useCashOutChickenRoad() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (betId) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.cashOutChickenRoad(token, betId);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["balance"] });
      qc.invalidateQueries({ queryKey: ["myCRBets"] });
    }
  });
}
const TOTAL_LANES = 10;
const MULTIPLIER_PER_LANE = 0.2;
const BASE_MULTIPLIER = 1;
const QUICK_BETS = [10, 50, 100, 500, 1e3];
function calcMultiplier(lane) {
  return Number.parseFloat(
    (BASE_MULTIPLIER + lane * MULTIPLIER_PER_LANE).toFixed(2)
  );
}
function getLaneStates(currentLane, obstacleLanes, totalRevealed, crashed) {
  const states = Array(TOTAL_LANES).fill("hidden");
  for (let i = 0; i < TOTAL_LANES; i++) {
    const laneNum = i + 1;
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
function LaneCell({
  index,
  state,
  multiplier,
  isChickenHere
}) {
  const bg = state === "safe" ? "bg-[#0d3320] border-[#22c55e]" : state === "obstacle" ? "bg-[#3a0d0d] border-[#ef4444]" : state === "current" ? "bg-[#0d2535] border-[#00c9a7] shadow-[0_0_20px_rgba(0,201,167,0.5)]" : "bg-[#0d1535] border-[rgba(255,255,255,0.07)]";
  const laneLabel = `Lane ${index + 1}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: -20 },
      animate: { opacity: 1, x: 0 },
      transition: { delay: index * 0.04 },
      className: `relative flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all duration-300 ${bg}`,
      "data-ocid": `cr.lane.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground w-14", children: laneLabel }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: `text-sm font-bold font-display ${state === "safe" || state === "current" ? "text-[#00c9a7]" : state === "obstacle" ? "text-[#ef4444]" : "text-muted-foreground"}`,
              children: [
                multiplier.toFixed(2),
                "x"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-12 h-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { children: [
          isChickenHere && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.span,
            {
              initial: { scale: 0.5, opacity: 0 },
              animate: { scale: 1, opacity: 1 },
              exit: { scale: 0.5, opacity: 0 },
              transition: { type: "spring", stiffness: 400, damping: 20 },
              className: "text-2xl select-none",
              children: "🐔"
            },
            "chicken"
          ),
          !isChickenHere && state === "safe" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.span,
            {
              initial: { scale: 0 },
              animate: { scale: 1 },
              className: "text-lg",
              children: "✅"
            },
            "safe"
          ),
          !isChickenHere && state === "obstacle" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.span,
            {
              initial: { scale: 0, rotate: -90 },
              animate: { scale: 1, rotate: 0 },
              className: "text-lg",
              children: "🔥"
            },
            "obstacle"
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-2 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: `h-full rounded-full ${state === "safe" ? "bg-[#22c55e]" : state === "obstacle" ? "bg-[#ef4444]" : state === "current" ? "bg-[#00c9a7]" : "bg-transparent"}`,
            initial: { width: 0 },
            animate: {
              width: state !== "hidden" ? "100%" : "0%"
            },
            transition: { duration: 0.4 }
          }
        ) })
      ]
    }
  );
}
function MultiplierDisplay({ value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { scale: 0.8, opacity: 0.5 },
      animate: { scale: 1, opacity: 1 },
      transition: { type: "spring", stiffness: 300, damping: 20 },
      className: "text-center py-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1 uppercase tracking-widest", children: "Current Multiplier" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: "font-display font-bold text-5xl text-[#00c9a7]",
            style: { textShadow: "0 0 30px rgba(0,201,167,0.6)" },
            "data-ocid": "cr.multiplier",
            children: [
              value.toFixed(2),
              "x"
            ]
          }
        )
      ]
    },
    value
  );
}
function GameResultOverlay({
  result,
  payout,
  onDismiss
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.9 },
      className: "fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm",
      "data-ocid": "cr.result_overlay",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "game-card p-8 max-w-sm w-full mx-4 text-center space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { scale: 0 },
            animate: { scale: 1 },
            transition: { type: "spring", stiffness: 200, delay: 0.1 },
            className: "text-7xl",
            children: result === "win" ? "🏆" : "💥"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: `font-display font-bold text-3xl ${result === "win" ? "text-[#00c9a7]" : "text-[#ef4444]"}`,
            children: result === "win" ? "You Won!" : "Crashed!"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: result === "win" ? `Payout: ${payout.toString()} pts` : "Better luck next time!" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            className: "w-full btn-teal",
            "data-ocid": "cr.result.close_button",
            onClick: onDismiss,
            children: "Play Again"
          }
        )
      ] })
    }
  );
}
function HistoryPanel() {
  const { data: history, isLoading } = useChickenRoadHistory(10n);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "game-card p-4", "data-ocid": "cr.history", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "w-4 h-4 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Round History" })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full rounded-lg" }, i)) }) : !history || history.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "text-xs text-muted-foreground text-center py-2",
        "data-ocid": "cr.history.empty_state",
        children: "No rounds yet"
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: history.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center justify-between bg-secondary/40 rounded-lg px-3 py-2",
        "data-ocid": `cr.history.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-mono", children: [
            "#",
            r.id.toString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: r.obstacleLanes.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "text-[10px] px-1.5 py-0.5 rounded bg-[#3a0d0d] text-[#ef4444] border border-[#ef4444]/30",
              children: [
                "L",
                l.toString()
              ]
            },
            l.toString()
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-[#00c9a7] font-semibold", children: [
            r.totalLanes.toString(),
            " lanes"
          ] })
        ]
      },
      r.id.toString()
    )) })
  ] });
}
function MyBetsPanel() {
  const { data: bets, isLoading } = useMyChickenRoadBets();
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-xl" });
  if (!bets || bets.length === 0)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "game-card p-4 text-center",
        "data-ocid": "cr.my_bets.empty_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "No bets yet" })
      }
    );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "game-card p-4", "data-ocid": "cr.my_bets", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-accent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground text-sm", children: "My Bets" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: bets.slice(0, 8).map((bet, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(BetRow, { bet, index: i + 1 }, bet.id.toString())) })
  ] });
}
function BetRow({ bet, index }) {
  const statusColor = !bet.settled ? "text-muted-foreground" : bet.won ? "text-[#22c55e]" : "text-[#ef4444]";
  const statusLabel = !bet.settled ? bet.cashedOut ? "Cashed Out" : "Active" : bet.won ? `Won +${bet.payout}` : "Lost";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between bg-secondary/40 rounded-lg px-3 py-2",
      "data-ocid": `cr.my_bets.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground font-medium", children: [
            bet.amount.toString(),
            " pts"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Lane ",
            bet.currentLane.toString()
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm font-semibold ${statusColor}`, children: statusLabel })
      ]
    }
  );
}
function ChickenRoadPage() {
  const balance = useWalletStore((s) => s.balance);
  const { data: round, isLoading: roundLoading } = useChickenRoadRound();
  const placeBet = usePlaceChickenRoadBet();
  const hop = useChickenRoadHop();
  const cashOut = useCashOutChickenRoad();
  const [betAmount, setBetAmount] = reactExports.useState("100");
  const [activeBetId, setActiveBetId] = reactExports.useState(null);
  const [currentLane, setCurrentLane] = reactExports.useState(0);
  const [obstacleLanes, setObstacleLanes] = reactExports.useState([]);
  const [totalRevealed, setTotalRevealed] = reactExports.useState(0);
  const [gameState, setGameState] = reactExports.useState("idle");
  const [resultOverlay, setResultOverlay] = reactExports.useState(null);
  const isRoundActive = (round == null ? void 0 : round.phase) === CRPhase.active;
  const isRoundWaiting = (round == null ? void 0 : round.phase) === CRPhase.waiting || !round;
  const canBet = isRoundActive && gameState === "idle";
  const canHop = isRoundActive && activeBetId !== null && gameState === "betting" && currentLane < TOTAL_LANES;
  const canCashOut = isRoundActive && activeBetId !== null && gameState === "betting" && currentLane > 0;
  const currentMultiplier = calcMultiplier(currentLane);
  const lastRoundIdRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!round) return;
    if (lastRoundIdRef.current !== null && lastRoundIdRef.current !== round.id) {
      if (gameState !== "idle" && gameState !== "crashed" && gameState !== "won" && gameState !== "cashedout") {
        setGameState("idle");
        setActiveBetId(null);
        setCurrentLane(0);
        setObstacleLanes([]);
        setTotalRevealed(0);
      }
    }
    lastRoundIdRef.current = round.id;
  }, [round, gameState]);
  reactExports.useEffect(() => {
    if (round == null ? void 0 : round.obstacleLanes) {
      const nums = round.obstacleLanes.map(Number);
      setObstacleLanes(nums);
    }
  }, [round == null ? void 0 : round.obstacleLanes]);
  async function handlePlaceBet() {
    const amount = BigInt(Math.max(0, Number.parseInt(betAmount) || 0));
    if (amount <= 0n) {
      ue.error("Enter a valid bet amount");
      return;
    }
    if (amount > balance) {
      ue.error("Insufficient balance");
      return;
    }
    try {
      const betId = await placeBet.mutateAsync(amount);
      setActiveBetId(betId);
      setCurrentLane(0);
      setTotalRevealed(0);
      setObstacleLanes([]);
      setGameState("betting");
      ue.success("Bet placed! Hop to the next lane!");
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Failed to place bet");
    }
  }
  async function handleHop() {
    if (!activeBetId) return;
    try {
      setGameState("hopping");
      const result = await hop.mutateAsync(activeBetId);
      if (result.__kind__ === "safe") {
        const lane = Number(result.safe);
        setCurrentLane(lane);
        setTotalRevealed((prev) => Math.max(prev, lane));
        setGameState("betting");
        ue.success(
          `Lane ${lane} cleared! ×${calcMultiplier(lane).toFixed(2)}`
        );
      } else if (result.__kind__ === "crashed") {
        const lane = Number(result.crashed);
        setCurrentLane(lane);
        setTotalRevealed((prev) => Math.max(prev, lane));
        setObstacleLanes((prev) => [.../* @__PURE__ */ new Set([...prev, lane])]);
        setGameState("crashed");
        setResultOverlay({ result: "lose", payout: 0n });
      } else if (result.__kind__ === "cashedOut") {
        const payout = result.cashedOut;
        setGameState("cashedout");
        setResultOverlay({ result: "win", payout });
      } else if (result.__kind__ === "err") {
        setGameState("betting");
        ue.error(result.err);
      }
    } catch (e) {
      setGameState("betting");
      ue.error(e instanceof Error ? e.message : "Hop failed");
    }
  }
  async function handleCashOut() {
    if (!activeBetId) return;
    try {
      const payout = await cashOut.mutateAsync(activeBetId);
      setGameState("won");
      setResultOverlay({ result: "win", payout });
      ue.success(`Cashed out for ${payout.toString()} pts!`);
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Cash out failed");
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
    gameState === "crashed"
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: resultOverlay && /* @__PURE__ */ jsxRuntimeExports.jsx(
      GameResultOverlay,
      {
        result: resultOverlay.result,
        payout: resultOverlay.payout,
        onDismiss: handleDismissResult
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 z-20 bg-card border-b border-border shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg mx-auto px-4 py-3 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "🐔" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-foreground text-lg", children: "Chicken Road" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            className: `text-xs ${isRoundActive ? "bg-[#0d3320] text-[#22c55e] border-[#22c55e]/40" : "bg-secondary text-muted-foreground"}`,
            variant: "outline",
            "data-ocid": "cr.round_status",
            children: roundLoading ? "Loading..." : isRoundActive ? "LIVE" : isRoundWaiting ? "Waiting" : "Ended"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-4 h-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "font-display font-bold text-accent text-sm",
            "data-ocid": "cr.balance",
            children: [
              balance.toString(),
              " pts"
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg mx-auto px-4 py-4 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "game-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MultiplierDisplay, { value: currentMultiplier }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "game-card p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide mb-3 font-semibold", children: "Road Ahead" }),
        roundLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: Array.from({ length: 5 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: loading skeleton
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-xl" }, i)
        )) }) : !isRoundActive && gameState === "idle" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-center py-8 text-muted-foreground",
            "data-ocid": "cr.waiting_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl mb-3", children: "🐔" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: isRoundWaiting ? "Waiting for next round..." : "Round ended. New round coming soon!" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: Array.from({ length: TOTAL_LANES }).map((_, i) => TOTAL_LANES - 1 - i).map((idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          LaneCell,
          {
            index: idx,
            state: laneStates[idx],
            multiplier: calcMultiplier(idx + 1),
            isChickenHere: gameState !== "idle" && currentLane === idx + 1 && gameState !== "crashed"
          },
          idx
        )) })
      ] }),
      gameState === "idle" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          className: "game-card p-4 space-y-4",
          "data-ocid": "cr.bet_panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "Place Your Bet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "cr-bet-amount",
                  className: "text-xs text-muted-foreground",
                  children: "Bet Amount"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "cr-bet-amount",
                  "data-ocid": "cr.bet.input",
                  type: "number",
                  min: 1,
                  value: betAmount,
                  onChange: (e) => setBetAmount(e.target.value),
                  className: "bg-secondary border-border text-foreground text-lg font-display",
                  placeholder: "Enter amount"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: QUICK_BETS.map((q) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `cr.bet.quick.${q}`,
                onClick: () => setBetAmount(q.toString()),
                className: "px-3 py-1 rounded-md text-xs border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors-fast",
                children: q
              },
              q
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm bg-secondary/30 rounded-lg px-3 py-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Potential (10 lanes)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent font-bold font-display", children: [
                ((Number.parseInt(betAmount) || 0) * calcMultiplier(TOTAL_LANES)).toFixed(0),
                " ",
                "pts"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                className: "w-full btn-teal text-white font-display font-bold text-base py-3",
                "data-ocid": "cr.bet.submit_button",
                onClick: handlePlaceBet,
                disabled: !canBet || placeBet.isPending,
                children: placeBet.isPending ? "Placing Bet..." : !isRoundActive ? "Waiting for Round..." : "Place Bet & Start"
              }
            )
          ]
        }
      ),
      (gameState === "betting" || gameState === "hopping") && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          className: "game-card p-4 space-y-3",
          "data-ocid": "cr.hop_panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Progress" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-foreground", children: [
                  "Lane ",
                  currentLane,
                  " / ",
                  TOTAL_LANES
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Multiplier" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-[#00c9a7] text-xl", children: [
                  currentMultiplier.toFixed(2),
                  "x"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "h-full rounded-full bg-[#00c9a7]",
                animate: { width: `${currentLane / TOTAL_LANES * 100}%` },
                transition: { duration: 0.4 }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  className: "btn-teal text-white font-display font-bold py-4 text-base",
                  "data-ocid": "cr.hop_button",
                  onClick: handleHop,
                  disabled: !canHop || hop.isPending,
                  children: hop.isPending ? "Hopping..." : "🐔 Hop!"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  className: "btn-orange text-white font-display font-bold py-4 text-base",
                  "data-ocid": "cr.cashout_button",
                  onClick: handleCashOut,
                  disabled: !canCashOut || cashOut.isPending,
                  children: cashOut.isPending ? "Cashing Out..." : `💰 Cash Out (${currentMultiplier.toFixed(2)}x)`
                }
              )
            ] })
          ]
        }
      ),
      (gameState === "crashed" || gameState === "won" || gameState === "cashedout") && !resultOverlay && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          className: "game-card p-4 text-center space-y-3",
          "data-ocid": "cr.game_over_panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: `font-display font-bold text-2xl ${gameState === "crashed" ? "text-[#ef4444]" : "text-[#00c9a7]"}`,
                children: gameState === "crashed" ? "💥 Crashed!" : "🏆 Well Done!"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: gameState === "crashed" ? `Hit an obstacle on Lane ${currentLane}` : `Cleared ${currentLane} lanes at ${currentMultiplier.toFixed(2)}x` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                className: "btn-teal w-full",
                "data-ocid": "cr.play_again_button",
                onClick: handleDismissResult,
                children: "Play Again"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(MyBetsPanel, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(HistoryPanel, {})
    ] })
  ] });
}
export {
  ChickenRoadPage
};
