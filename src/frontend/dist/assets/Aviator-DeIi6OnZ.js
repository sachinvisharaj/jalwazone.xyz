import { c as createLucideIcon, r as reactExports, a as useAuthStore, d as useQueryClient, u as useNavigate, j as jsxRuntimeExports, W as Wallet, b as ue } from "./index-BXekjxEf.js";
import { R as RoundPhase, u as useMutation, a as useQuery, b as useActor, d as createActor } from "./backend-OFuDyh-f.js";
import { B as Badge } from "./badge-D1QFotlM.js";
import { B as Button } from "./button-CZ7u37to.js";
import { I as Input } from "./index-CWPM-5p8.js";
import { S as Skeleton } from "./skeleton-DsBWVvPd.js";
import { u as useWalletStore } from "./useWalletStore-BKbV-5K8.js";
import { C as ChevronLeft } from "./chevron-left-D8X01Btq.js";
import { T as TrendingUp, A as AnimatePresence } from "./index-C-V4ECfg.js";
import { m as motion } from "./proxy-8SAwQqSs.js";
import { C as Clock, T as Trophy } from "./trophy-C9V7bwXz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",
      key: "1v9wt8"
    }
  ]
];
const Plane = createLucideIcon("plane", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
function useBackendActor() {
  return useActor(createActor);
}
function useAviatorRound() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["aviatorRound"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAviatorRound();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 500
  });
}
function useAviatorHistory() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["aviatorHistory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAviatorHistory(20n);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3e3
  });
}
function useMyAviatorBets() {
  const { actor, isFetching } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  return useQuery({
    queryKey: ["myAviatorBets", token],
    queryFn: async () => {
      if (!actor || !token) return [];
      const res = await actor.getMyAviatorBets(token);
      if (res.__kind__ === "err") return [];
      return res.ok;
    },
    enabled: !!actor && !isFetching && !!token,
    refetchInterval: 2e3
  });
}
function usePlaceAviatorBet() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (amount) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.placeAviatorBet(token, { amount });
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["balance"] });
      queryClient.invalidateQueries({ queryKey: ["myAviatorBets"] });
    }
  });
}
function useCashOutAviator() {
  const { actor } = useBackendActor();
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();
  const setBalance = useWalletStore((s) => s.setBalance);
  return useMutation({
    mutationFn: async ({
      betId,
      multiplierX100
    }) => {
      if (!actor || !token) throw new Error("Not authenticated");
      const res = await actor.cashOutAviator(token, { betId, multiplierX100 });
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: (payout) => {
      setBalance(payout);
      queryClient.invalidateQueries({ queryKey: ["balance"] });
      queryClient.invalidateQueries({ queryKey: ["myAviatorBets"] });
    }
  });
}
function useAviatorGame() {
  const { data: round } = useAviatorRound();
  const [gameState, setGameState] = reactExports.useState({
    phase: RoundPhase.waiting,
    multiplier: 1,
    countdown: 5,
    crashMultiplier: null,
    roundId: null
  });
  const animFrameRef = reactExports.useRef(null);
  const startTimeRef = reactExports.useRef(0);
  const prevPhaseRef = reactExports.useRef(RoundPhase.waiting);
  const prevRoundIdRef = reactExports.useRef(null);
  const cancelAnim = reactExports.useCallback(() => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
  }, []);
  const startMultiplierAnimation = reactExports.useCallback(
    (startedAt) => {
      cancelAnim();
      const animate = (now) => {
        const elapsed = (now - startedAt) / 1e3;
        const m = Math.exp(0.06 * elapsed);
        setGameState((prev) => ({
          ...prev,
          phase: RoundPhase.flying,
          multiplier: Math.round(m * 100) / 100,
          crashMultiplier: null
        }));
        animFrameRef.current = requestAnimationFrame(animate);
      };
      animFrameRef.current = requestAnimationFrame(animate);
    },
    [cancelAnim]
  );
  reactExports.useEffect(() => {
    if (!round) return;
    const phase = round.phase;
    const roundId = round.id;
    const isNewRound = roundId !== prevRoundIdRef.current;
    if (phase === RoundPhase.waiting) {
      if (prevPhaseRef.current !== RoundPhase.waiting || isNewRound) {
        cancelAnim();
        const startMs = Number(round.startTime) / 1e6;
        const remaining = Math.max(0, Math.ceil((startMs - Date.now()) / 1e3));
        setGameState((prev) => ({
          ...prev,
          phase: RoundPhase.waiting,
          multiplier: 1,
          countdown: remaining > 0 ? remaining : 5,
          crashMultiplier: null,
          roundId
        }));
      }
    }
    if (phase === RoundPhase.flying && (prevPhaseRef.current !== RoundPhase.flying || isNewRound)) {
      startTimeRef.current = performance.now();
      startMultiplierAnimation(startTimeRef.current);
      setGameState((prev) => ({
        ...prev,
        phase: RoundPhase.flying,
        crashMultiplier: null,
        roundId
      }));
    }
    if (phase === RoundPhase.crashed && prevPhaseRef.current !== RoundPhase.crashed) {
      cancelAnim();
      const crashMult = round.crashPoint ? Number(round.crashPoint) / 100 : null;
      setGameState((prev) => ({
        ...prev,
        phase: RoundPhase.crashed,
        crashMultiplier: crashMult,
        roundId
      }));
    }
    prevPhaseRef.current = phase;
    prevRoundIdRef.current = roundId;
  }, [round, cancelAnim, startMultiplierAnimation]);
  reactExports.useEffect(() => {
    if (gameState.phase !== RoundPhase.waiting) return;
    const id = setInterval(() => {
      setGameState((prev) => ({
        ...prev,
        countdown: Math.max(0, prev.countdown - 1)
      }));
    }, 1e3);
    return () => clearInterval(id);
  }, [gameState.phase]);
  reactExports.useEffect(() => {
    return () => cancelAnim();
  }, [cancelAnim]);
  return gameState;
}
function multiplierColor(m) {
  if (m >= 10) return "#ffd700";
  if (m >= 5) return "#00c9a7";
  if (m >= 2) return "#f59e0b";
  return "#ef4444";
}
function crashBadgeClass(crashPoint) {
  if (crashPoint >= 10)
    return "bg-yellow-500/20 text-yellow-300 border-yellow-500/40";
  if (crashPoint >= 5) return "bg-teal-500/20 text-teal-300 border-teal-500/40";
  if (crashPoint >= 2)
    return "bg-amber-500/20 text-amber-300 border-amber-500/40";
  return "bg-red-500/20 text-red-400 border-red-500/40";
}
function PlaneSVG({ crashed }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 64 64",
      className: `w-16 h-16 drop-shadow-lg transition-transform duration-300 ${crashed ? "rotate-[135deg] opacity-60" : "-rotate-12"}`,
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "planeGrad", x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: crashed ? "#ef4444" : "#00c9a7" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: crashed ? "#991b1b" : "#0ea5e9" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M8 32 L52 20 L56 32 L52 44 L8 32Z",
            fill: "url(#planeGrad)",
            opacity: "0.9"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M24 32 L40 16 L48 22 L32 32Z",
            fill: "url(#planeGrad)",
            opacity: "0.7"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 32 L20 22 L20 32Z", fill: "url(#planeGrad)", opacity: "0.8" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "48", cy: "29", r: "4", fill: "#fff", opacity: "0.3" }),
        !crashed && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "6", cy: "32", rx: "5", ry: "3", fill: "#f59e0b", opacity: "0.8" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "4", cy: "32", rx: "3", ry: "2", fill: "#fcd34d", opacity: "0.9" })
        ] }),
        crashed && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: "42",
              y1: "26",
              x2: "52",
              y2: "36",
              stroke: "#fca5a5",
              strokeWidth: "3",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: "52",
              y1: "26",
              x2: "42",
              y2: "36",
              stroke: "#fca5a5",
              strokeWidth: "3",
              strokeLinecap: "round"
            }
          )
        ] })
      ]
    }
  );
}
function CrashHistoryBadge({ value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold border ${crashBadgeClass(
        value
      )}`,
      children: [
        value.toFixed(2),
        "×"
      ]
    }
  );
}
function BetRow({ bet, index }) {
  const statusColor = !bet.settled ? "text-muted-foreground" : bet.won ? "text-game-green" : "text-game-red";
  const statusLabel = !bet.settled ? "Active" : bet.won ? `+${bet.payout} pts` : "Crashed";
  const mult = bet.cashOutMultiplier ? `${(Number(bet.cashOutMultiplier) / 100).toFixed(2)}×` : "—";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between bg-secondary/30 rounded-lg px-3 py-2",
      "data-ocid": `aviator.my_bets.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground font-medium", children: [
            bet.amount.toString(),
            " pts"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Cash out: ",
            mult
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm font-semibold ${statusColor}`, children: statusLabel })
      ]
    }
  );
}
function GameCanvas({
  multiplier,
  phase,
  crashMultiplier
}) {
  const isCrashed = phase === RoundPhase.crashed;
  const isFlying = phase === RoundPhase.flying;
  const isWaiting = phase === RoundPhase.waiting;
  const mColor = isCrashed ? "#ef4444" : multiplierColor(multiplier);
  const planeY = isFlying ? Math.min(60, (multiplier - 1) * 12) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative w-full rounded-2xl overflow-hidden",
      style: {
        height: 260,
        background: "linear-gradient(180deg, #06091e 0%, #0a0e27 60%, #0d1535 100%)"
      },
      "data-ocid": "aviator.canvas",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            className: "absolute inset-0 w-full h-full opacity-10",
            viewBox: "0 0 400 260",
            preserveAspectRatio: "none",
            "aria-hidden": "true",
            children: [
              [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "0",
                  y1: i * 65,
                  x2: "400",
                  y2: i * 65,
                  stroke: "#00c9a7",
                  strokeWidth: "0.5"
                },
                `h-${i}`
              )),
              [0, 1, 2, 3, 4, 5, 6, 7].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: i * 57,
                  y1: "0",
                  x2: i * 57,
                  y2: "260",
                  stroke: "#00c9a7",
                  strokeWidth: "0.5"
                },
                `v-${i}`
              )),
              isFlying && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: `M 0 260 Q 150 ${260 - planeY * 2} 400 ${260 - planeY * 3.5}`,
                  fill: "none",
                  stroke: "#00c9a7",
                  strokeWidth: "2",
                  opacity: "0.5"
                }
              )
            ]
          }
        ),
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute w-1 h-1 rounded-full bg-white/20",
            style: {
              left: `${(i * 37 + 5) % 100}%`,
              top: `${(i * 23 + 8) % 70}%`
            }
          },
          `star-pos-${i}`
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute left-[60%]",
            animate: {
              bottom: isFlying ? `${Math.min(65, 15 + planeY)}%` : isCrashed ? "10%" : "20%"
            },
            transition: { type: "spring", stiffness: 60, damping: 15 },
            style: { transform: "translateX(-50%)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(PlaneSVG, { crashed: isCrashed })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex flex-col items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
          isWaiting && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.8 },
              animate: { opacity: 1, scale: 1 },
              exit: { opacity: 0, scale: 0.8 },
              className: "text-center",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-semibold uppercase tracking-wider mb-1", children: "Next round in" })
            },
            "waiting"
          ),
          isFlying && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.5 },
              animate: { opacity: 1, scale: 1 },
              className: "text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.span,
                  {
                    className: "font-display font-bold leading-none block",
                    style: { fontSize: 56, color: mColor },
                    animate: { textShadow: `0 0 30px ${mColor}88` },
                    transition: { duration: 0.1 },
                    children: [
                      multiplier.toFixed(2),
                      "×"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 uppercase tracking-widest", children: "Flying..." })
              ]
            },
            "flying"
          ),
          isCrashed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 1.4 },
              animate: { opacity: 1, scale: 1 },
              transition: { type: "spring", stiffness: 200, damping: 12 },
              className: "text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "font-display font-bold leading-none block",
                    style: {
                      fontSize: 52,
                      color: "#ef4444",
                      textShadow: "0 0 30px #ef444488"
                    },
                    children: [
                      (crashMultiplier ?? multiplier).toFixed(2),
                      "×"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-destructive mt-1 uppercase tracking-widest", children: "🔥 Crashed!" })
              ]
            },
            "crashed"
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            className: `text-xs font-bold uppercase tracking-wide border ${isFlying ? "bg-teal-500/20 text-teal-300 border-teal-500/40" : isCrashed ? "bg-red-500/20 text-red-400 border-red-500/40" : "bg-muted text-muted-foreground border-border"}`,
            children: isFlying ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3 h-3 mr-1" }),
              "Flying"
            ] }) : isCrashed ? "Crashed" : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 mr-1" }),
              "Waiting"
            ] })
          }
        ) })
      ]
    }
  );
}
function AviatorPage() {
  const gameState = useAviatorGame();
  const balance = useWalletStore((s) => s.balance);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)();
  const [betAmount, setBetAmount] = reactExports.useState("100");
  const [activeBetId, setActiveBetId] = reactExports.useState(null);
  const [cashedOut, setCashedOut] = reactExports.useState(false);
  const [lastWin, setLastWin] = reactExports.useState(null);
  const placeBet = usePlaceAviatorBet();
  const cashOut = useCashOutAviator();
  const { data: history } = useAviatorHistory();
  const { data: myBets, isLoading: betsLoading } = useMyAviatorBets();
  const navigate = useNavigate();
  const isFlying = gameState.phase === RoundPhase.flying;
  const isCrashed = gameState.phase === RoundPhase.crashed;
  const isWaiting = gameState.phase === RoundPhase.waiting;
  const hasActiveBet = activeBetId !== null && !cashedOut && !isCrashed;
  const canBet = (isWaiting || isFlying && !hasActiveBet) && !placeBet.isPending;
  const QUICK_AMOUNTS = [10, 50, 100, 500, 1e3];
  const handleCrash = reactExports.useCallback(() => {
    if (activeBetId !== null && !cashedOut) {
      setLastWin(null);
    }
    setActiveBetId(null);
    setCashedOut(false);
  }, [activeBetId, cashedOut]);
  if (isCrashed && activeBetId !== null) {
    handleCrash();
  }
  async function handlePlaceBet() {
    if (!isAuthenticated) {
      ue.error("Please login to place a bet");
      return;
    }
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
      setCashedOut(false);
      setLastWin(null);
      ue.success("Bet placed! Cash out before crash!");
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Failed to place bet");
    }
  }
  async function handleCashOut() {
    if (!activeBetId) return;
    const multiplierX100 = BigInt(Math.round(gameState.multiplier * 100));
    try {
      const payout = await cashOut.mutateAsync({
        betId: activeBetId,
        multiplierX100
      });
      setLastWin(Number(payout));
      setCashedOut(true);
      setActiveBetId(null);
      ue.success(
        `Cashed out at ${gameState.multiplier.toFixed(2)}× — Won ${payout} pts!`
      );
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Cash out failed");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background pb-24", "data-ocid": "aviator.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-0 z-20 bg-card border-b border-border flex items-center gap-3 px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => navigate({ to: "/" }),
          "data-ocid": "aviator.back_link",
          className: "text-muted-foreground hover:text-foreground transition-colors-fast",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "w-5 h-5 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-foreground text-lg flex-1", children: "Aviator" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 bg-secondary/60 rounded-lg px-3 py-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-3.5 h-3.5 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "font-display font-bold text-accent text-sm",
            "data-ocid": "aviator.balance",
            children: [
              balance.toString(),
              " pts"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg mx-auto px-4 py-4 space-y-4", children: [
      history && history.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex gap-1.5 flex-wrap items-center",
          "data-ocid": "aviator.crash_history",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3.5 h-3.5 text-muted-foreground flex-shrink-0" }),
            history.slice(0, 12).map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              CrashHistoryBadge,
              {
                value: Number(r.crashPoint) / 100
              },
              r.id.toString()
            ))
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        GameCanvas,
        {
          multiplier: gameState.multiplier,
          phase: gameState.phase,
          crashMultiplier: gameState.crashMultiplier
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isWaiting && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: -8 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -8 },
          className: "game-card p-3 flex items-center justify-center gap-3",
          "data-ocid": "aviator.countdown",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "Next round in" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-foreground text-xl", children: [
              gameState.countdown,
              "s"
            ] })
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isCrashed && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          exit: { opacity: 0 },
          className: `game-card p-4 text-center border ${lastWin !== null ? "border-teal-500/40 bg-teal-500/10" : "border-red-500/30 bg-red-500/10"}`,
          "data-ocid": "aviator.result_banner",
          children: lastWin !== null ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-teal-300 font-display font-bold text-xl", children: "🎉 You Won!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-teal-200 text-sm mt-0.5", children: [
              "+",
              lastWin,
              " pts"
            ] })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive font-display font-bold text-xl", children: "💥 Crashed!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Better luck next round" })
          ] })
        },
        "result-banner"
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "game-card p-4 space-y-4", "data-ocid": "aviator.bet_panel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4 text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground", children: "Place Bet" }),
          isFlying && hasActiveBet && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "ml-auto bg-teal-500/20 text-teal-300 border border-teal-500/40 text-xs", children: "Bet active" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "aviator-bet-amount",
              className: "text-xs text-muted-foreground mb-1 block",
              children: "Bet Amount"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "aviator-bet-amount",
              "data-ocid": "aviator.bet.input",
              type: "number",
              min: 1,
              value: betAmount,
              onChange: (e) => setBetAmount(e.target.value),
              className: "bg-secondary border-border text-foreground",
              placeholder: "Enter amount",
              disabled: !canBet
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: QUICK_AMOUNTS.map((q) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": `aviator.quick_bet.${q}`,
            onClick: () => setBetAmount(q.toString()),
            disabled: !canBet,
            className: "px-3 py-1 rounded-md text-xs border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors-fast disabled:opacity-40 disabled:cursor-not-allowed",
            children: q
          },
          q
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isFlying && hasActiveBet && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.95 },
              animate: { opacity: 1, scale: 1 },
              exit: { opacity: 0, scale: 0.95 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  className: "w-full h-14 text-lg font-display font-bold",
                  style: {
                    background: `linear-gradient(135deg, ${multiplierColor(gameState.multiplier)}, ${multiplierColor(gameState.multiplier)}99)`,
                    boxShadow: `0 0 24px ${multiplierColor(gameState.multiplier)}55`,
                    color: "#000"
                  },
                  "data-ocid": "aviator.cashout_button",
                  onClick: handleCashOut,
                  disabled: cashOut.isPending,
                  children: cashOut.isPending ? "Cashing out..." : `Cash Out ${gameState.multiplier.toFixed(2)}×`
                }
              )
            },
            "cashout"
          ) }),
          !(isFlying && hasActiveBet) && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              className: "w-full h-12 font-display font-bold text-base btn-teal",
              "data-ocid": "aviator.place_bet_button",
              onClick: handlePlaceBet,
              disabled: !canBet || placeBet.isPending,
              children: placeBet.isPending ? "Placing..." : isFlying ? "Bet (mid-round)" : "Place Bet"
            }
          )
        ] }),
        !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/login", className: "text-primary underline", children: "Login" }),
          " ",
          "to place bets"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "game-card p-4", "data-ocid": "aviator.my_bets", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4 text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground", children: "My Bets" })
        ] }),
        betsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" })
        ] }) : !myBets || myBets.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-center py-4",
            "data-ocid": "aviator.my_bets.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "w-8 h-8 text-muted-foreground mx-auto mb-2 opacity-40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "No bets yet — place your first bet!" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: myBets.slice(0, 10).map((bet, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(BetRow, { bet, index: i + 1 }, bet.id.toString())) })
      ] })
    ] })
  ] });
}
export {
  AviatorPage
};
