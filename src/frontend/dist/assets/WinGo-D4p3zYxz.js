import { r as reactExports, j as jsxRuntimeExports, W as Wallet, b as ue } from "./index-BXekjxEf.js";
import { P as PeriodType, C as Color, S as Size } from "./backend-OFuDyh-f.js";
import { B as Badge } from "./badge-D1QFotlM.js";
import { B as Button } from "./button-CZ7u37to.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-QxfSenfr.js";
import { I as Input } from "./index-CWPM-5p8.js";
import { S as Skeleton } from "./skeleton-DsBWVvPd.js";
import { b as useBackendActor, c as useCurrentPeriod, d as usePeriodHistory, e as usePlaceBet, f as useMyBets } from "./useBackend-Cw47b0Ge.js";
import { u as useWalletStore } from "./useWalletStore-BKbV-5K8.js";
import { C as Clock, T as Trophy } from "./trophy-C9V7bwXz.js";
import { m as motion } from "./proxy-8SAwQqSs.js";
import { A as AnimatePresence, T as TrendingUp } from "./index-C-V4ECfg.js";
import "./index-Dg2-qUz2.js";
import "./index-CQ4J3yCX.js";
import "./index-Gr-xXv01.js";
const PERIOD_TABS = [
  { label: "30 Sec", value: PeriodType.sec30 },
  { label: "1 Min", value: PeriodType.min1 },
  { label: "3 Min", value: PeriodType.min3 },
  { label: "5 Min", value: PeriodType.min5 }
];
const QUICK_AMOUNTS = [10, 50, 100, 500, 1e3];
function numberColor(n) {
  if (n === 0 || n === 5) return "violet";
  if (n >= 1 && n <= 4) return "green";
  return "red";
}
const COLOR_LABEL = {
  [Color.green]: "Green",
  [Color.violet]: "Violet",
  [Color.red]: "Red"
};
function NumberBall({
  n,
  selected,
  onClick
}) {
  const c = numberColor(n);
  const border = c === "green" ? "border-game-green" : c === "red" ? "border-game-red" : "border-game-violet";
  const text = c === "green" ? "text-game-green" : c === "red" ? "text-game-red" : "text-game-violet";
  const glow = c === "green" ? "shadow-[0_0_14px_oklch(0.65_0.2_150/0.7)]" : c === "red" ? "shadow-[0_0_14px_oklch(0.6_0.2_25/0.7)]" : "shadow-[0_0_14px_oklch(0.58_0.22_280/0.7)]";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      "data-ocid": `wingo.number.${n}`,
      onClick,
      className: `w-10 h-10 rounded-full border-2 font-display font-bold text-base transition-smooth
        ${border} ${text}
        ${selected ? `bg-card ${glow} scale-110` : "bg-card/50 hover:bg-card"}
      `,
      children: n
    }
  );
}
function ResultBall({ result }) {
  const c = result.color;
  const bg = c === Color.green ? "bg-game-green" : c === Color.red ? "bg-game-red" : "bg-game-violet";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { scale: 0.5, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      transition: { type: "spring", stiffness: 300, damping: 20 },
      className: `w-14 h-14 rounded-full ${bg} flex items-center justify-center font-display font-bold text-2xl text-white shadow-lg`,
      children: result.number.toString()
    },
    result.number.toString()
  );
}
function MiniResultBall({ state }) {
  if (!state.hasResult || !state.result) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs text-muted-foreground", children: "?" });
  }
  const { number, color } = state.result;
  const bg = color === Color.green ? "bg-game-green" : color === Color.red ? "bg-game-red" : "bg-game-violet";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `w-7 h-7 rounded-full ${bg} flex items-center justify-center font-bold text-xs text-white`,
      children: number.toString()
    }
  );
}
function useCountdown(period, onZero) {
  const [secs, setSecs] = reactExports.useState(0);
  const calledRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (!period) return;
    calledRef.current = false;
    const tick = () => {
      const now = Date.now();
      const endMs = Number(period.endTime) / 1e6;
      const remaining = Math.max(0, Math.floor((endMs - now) / 1e3));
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
function BetDialog({
  open,
  target,
  periodType: _periodType,
  periodNumber: _periodNumber,
  balance,
  onClose,
  onConfirm,
  isPending
}) {
  const [amountStr, setAmountStr] = reactExports.useState("100");
  const targetLabel = target ? target.__kind__ === "color" ? `Color: ${COLOR_LABEL[target.color]}` : target.__kind__ === "size" ? `Size: ${target.size === Size.big ? "Big" : "Small"}` : `Number: ${target.number.toString()}` : "";
  const multiplier = (target == null ? void 0 : target.__kind__) === "number" ? 9 : 2;
  const amount = BigInt(Math.max(0, Number.parseInt(amountStr) || 0));
  const potentialWin = amount * BigInt(multiplier);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "bg-card border-border max-w-sm",
      "data-ocid": "wingo.bet.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: "Place Bet" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Target:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "font-semibold text-foreground", children: targetLabel }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-accent", children: [
              "×",
              multiplier
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-secondary/50 rounded-lg px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-4 h-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Balance:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-foreground", children: [
              balance.toString(),
              " pts"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "bet-amount-input",
                className: "text-sm text-muted-foreground mb-1 block",
                children: "Bet Amount"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "bet-amount-input",
                "data-ocid": "wingo.bet.input",
                type: "number",
                min: 1,
                value: amountStr,
                onChange: (e) => setAmountStr(e.target.value),
                className: "bg-secondary border-border text-foreground",
                placeholder: "Enter amount"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: QUICK_AMOUNTS.map((q) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `wingo.bet.quick.${q}`,
              onClick: () => setAmountStr(q.toString()),
              className: "px-3 py-1 rounded-md text-xs border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors-fast",
              children: q
            },
            q
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm bg-secondary/30 rounded-lg px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Potential Win" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent font-bold font-display", children: [
              potentialWin.toString(),
              " pts"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                className: "flex-1",
                "data-ocid": "wingo.bet.cancel_button",
                onClick: onClose,
                disabled: isPending,
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                className: "flex-1 bg-primary text-primary-foreground hover:opacity-90",
                "data-ocid": "wingo.bet.confirm_button",
                onClick: () => onConfirm(amount),
                disabled: isPending || amount <= 0n || amount > balance,
                children: isPending ? "Placing..." : "Confirm Bet"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function WinGoPage() {
  var _a;
  const [activePeriod, setActivePeriod] = reactExports.useState(
    PeriodType.sec30
  );
  const [pendingTarget, setPendingTarget] = reactExports.useState(null);
  const [betDialogOpen, setBetDialogOpen] = reactExports.useState(false);
  const balance = useWalletStore((s) => s.balance);
  const { actor } = useBackendActor();
  const { data: period, isLoading: periodLoading } = useCurrentPeriod(activePeriod);
  const { data: history } = usePeriodHistory(activePeriod, 10n);
  const placeBet = usePlaceBet();
  const handleSettle = reactExports.useCallback(async () => {
    if (!actor) return;
    try {
      await actor.settlePeriods();
    } catch (_) {
    }
  }, [actor]);
  const secs = useCountdown(period, handleSettle);
  const urgent = secs <= 5;
  const betting_closed = secs <= 3;
  function openBet(target) {
    if (betting_closed) {
      ue.error("Betting closed for this period");
      return;
    }
    setPendingTarget(target);
    setBetDialogOpen(true);
  }
  async function confirmBet(amount) {
    if (!pendingTarget || !period) return;
    if (amount <= 0n) {
      ue.error("Enter a valid amount");
      return;
    }
    try {
      await placeBet.mutateAsync({
        periodType: activePeriod,
        periodNumber: period.periodNumber,
        target: pendingTarget,
        amount
      });
      ue.success("Bet placed successfully!");
      setBetDialogOpen(false);
      setPendingTarget(null);
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Failed to place bet");
    }
  }
  function fmtTime(s) {
    const m = Math.floor(s / 60);
    const ss = s % 60;
    return `${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  }
  const isSelectedColor = (c) => (pendingTarget == null ? void 0 : pendingTarget.__kind__) === "color" && pendingTarget.color === c;
  const isSelectedSize = (sz) => (pendingTarget == null ? void 0 : pendingTarget.__kind__) === "size" && pendingTarget.size === sz;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background pb-20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 z-20 bg-card border-b border-border shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex", children: PERIOD_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": `wingo.period.tab.${tab.value}`,
        onClick: () => setActivePeriod(tab.value),
        className: `flex-1 py-3 text-sm font-semibold font-display transition-colors-fast border-b-2
                ${activePeriod === tab.value ? "text-primary border-primary" : "text-muted-foreground border-transparent hover:text-foreground"}`,
        children: tab.label
      },
      tab.value
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg mx-auto px-4 py-4 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "game-card p-4 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-4 h-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "Balance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "font-display font-bold text-accent text-lg",
              "data-ocid": "wingo.balance",
              children: [
                balance.toString(),
                " pts"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Period" }),
          periodLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-xs text-primary",
              "data-ocid": "wingo.period_number",
              children: ((_a = period == null ? void 0 : period.periodNumber) == null ? void 0 : _a.toString()) ?? "—"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "game-card p-5 text-center space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 text-muted-foreground text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Time Remaining" })
        ] }),
        periodLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-40 mx-auto" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: `font-display font-bold text-5xl tracking-widest ${urgent ? "text-destructive" : "text-foreground"}`,
            animate: urgent ? { scale: [1, 1.05, 1] } : {},
            transition: {
              duration: 0.4,
              repeat: urgent ? Number.POSITIVE_INFINITY : 0
            },
            "data-ocid": "wingo.countdown",
            children: fmtTime(secs)
          },
          secs
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: (period == null ? void 0 : period.hasResult) && period.result ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            className: "flex flex-col items-center gap-2",
            "data-ocid": "wingo.result",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ResultBall, { result: period.result }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: period.result.color === Color.green ? "bg-game-green text-white" : period.result.color === Color.red ? "bg-game-red text-white" : "bg-game-violet text-white",
                    children: COLOR_LABEL[period.result.color]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-foreground capitalize",
                    children: period.result.size
                  }
                )
              ] })
            ]
          },
          "result"
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "text-xs text-muted-foreground",
            children: betting_closed ? "Processing result..." : "Place your bets!"
          },
          "waiting"
        ) })
      ] }),
      history && history.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "game-card p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-semibold uppercase tracking-wide", children: "Recent Results" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-2 flex-wrap",
            "data-ocid": "wingo.recent_results",
            children: history.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: history items have no stable id
              /* @__PURE__ */ jsxRuntimeExports.jsx(MiniResultBall, { state: s }, `result-${i}`)
            ))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "game-card p-4 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4 text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground", children: "Place Your Bet" }),
          betting_closed && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "destructive", className: "ml-auto text-xs", children: "Closed" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2 uppercase tracking-wide", children: "Color (×2)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [
            {
              color: Color.green,
              label: "Green",
              bg: "bg-game-green",
              glow: "hover:shadow-[0_0_20px_oklch(0.65_0.2_150/0.5)]"
            },
            {
              color: Color.violet,
              label: "Violet",
              bg: "bg-game-violet",
              glow: "hover:shadow-[0_0_20px_oklch(0.58_0.22_280/0.5)]"
            },
            {
              color: Color.red,
              label: "Red",
              bg: "bg-game-red",
              glow: "hover:shadow-[0_0_20px_oklch(0.6_0.2_25/0.5)]"
            }
          ].map(({ color, label, bg, glow }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `wingo.color.${color}`,
              disabled: betting_closed,
              onClick: () => openBet({ __kind__: "color", color }),
              className: `py-3 rounded-xl ${bg} text-white font-display font-semibold text-sm
                    transition-smooth ${glow} active:scale-95
                    disabled:opacity-40 disabled:cursor-not-allowed
                    ${isSelectedColor(color) ? "ring-2 ring-white/50 scale-105" : ""}
                  `,
              children: label
            },
            color
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2 uppercase tracking-wide", children: "Number (×9)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 justify-center", children: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            NumberBall,
            {
              n,
              selected: (pendingTarget == null ? void 0 : pendingTarget.__kind__) === "number" && Number(pendingTarget.number) === n,
              onClick: () => openBet({ __kind__: "number", number: BigInt(n) })
            },
            n
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2 uppercase tracking-wide", children: "Size (×2)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: [
            { size: Size.big, label: "Big", range: "5 - 9" },
            { size: Size.small, label: "Small", range: "0 - 4" }
          ].map(({ size, label, range }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": `wingo.size.${size}`,
              disabled: betting_closed,
              onClick: () => openBet({ __kind__: "size", size }),
              className: `py-3 rounded-xl border-2 font-display font-semibold text-sm transition-smooth
                    active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
                    ${isSelectedSize(size) ? "bg-primary/20 border-primary text-primary" : "bg-secondary border-border text-foreground hover:border-primary/60 hover:text-primary"}
                  `,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-normal opacity-70", children: range })
              ]
            },
            size
          )) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(MyBetsPanel, { periodType: activePeriod })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      BetDialog,
      {
        open: betDialogOpen,
        target: pendingTarget,
        periodType: activePeriod,
        periodNumber: (period == null ? void 0 : period.periodNumber) ?? 0n,
        balance,
        onClose: () => {
          setBetDialogOpen(false);
          setPendingTarget(null);
        },
        onConfirm: confirmBet,
        isPending: placeBet.isPending
      }
    )
  ] });
}
function MyBetsPanel({ periodType }) {
  const { data: bets, isLoading } = useMyBets(periodType);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-xl" });
  if (!bets || bets.length === 0)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "game-card p-4 text-center",
        "data-ocid": "wingo.my_bets.empty_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "No bets placed yet this period" })
      }
    );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "game-card p-4", "data-ocid": "wingo.my_bets", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground mb-3", children: "My Bets" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: bets.slice(0, 10).map((bet, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(BetRow, { bet, index: i + 1 }, bet.id.toString())) })
  ] });
}
function BetRow({ bet, index }) {
  const targetStr = bet.target.__kind__ === "color" ? `Color: ${COLOR_LABEL[bet.target.color]}` : bet.target.__kind__ === "size" ? `Size: ${bet.target.size === Size.big ? "Big" : "Small"}` : `Number: ${bet.target.number.toString()}`;
  const statusColor = !bet.settled ? "text-muted-foreground" : bet.won ? "text-game-green" : "text-game-red";
  const statusLabel = !bet.settled ? "Pending" : bet.won ? `Won +${bet.payout}` : "Lost";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between bg-secondary/40 rounded-lg px-3 py-2",
      "data-ocid": `wingo.my_bets.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-medium", children: targetStr }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            bet.amount.toString(),
            " pts"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm font-semibold ${statusColor}`, children: statusLabel })
      ]
    }
  );
}
export {
  WinGoPage
};
