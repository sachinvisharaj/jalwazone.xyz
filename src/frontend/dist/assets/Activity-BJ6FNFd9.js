import { j as jsxRuntimeExports, L as Link } from "./index-BXekjxEf.js";
import { S as Skeleton } from "./skeleton-DsBWVvPd.js";
import { f as useMyBets } from "./useBackend-Cw47b0Ge.js";
import { m as motion } from "./proxy-8SAwQqSs.js";
import "./backend-OFuDyh-f.js";
import "./useWalletStore-BKbV-5K8.js";
const BONUS_STATS = [
  { id: "today", label: "Today's bonus", value: "₹0.00", color: "#00c9a7" },
  { id: "total", label: "Total bonus", value: "₹161.73", color: "#ffffff" }
];
const ACTIVITY_ICONS = [
  {
    id: "award",
    label: "Activity Award",
    icon: "🏆",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)"
  },
  {
    id: "invite",
    label: "Invitation bonus",
    icon: "👥",
    gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)"
  },
  {
    id: "rebate",
    label: "Betting rebate",
    icon: "💰",
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)"
  },
  {
    id: "jackpot",
    label: "Super Jackpot",
    icon: "⭐",
    gradient: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)"
  }
];
const PROMO_CARDS = [
  {
    id: "gifts",
    title: "Gifts",
    subtitle: "Enter redemption code to receive gift rewards",
    icon: "🎁",
    gradient: "linear-gradient(135deg, #7c3aed 0%, #dc2626 100%)",
    border: "rgba(220, 38, 38, 0.3)"
  },
  {
    id: "attendance",
    title: "Attendance bonus",
    subtitle: "The more consecutive days you sign in, the higher the reward",
    icon: "📅",
    gradient: "linear-gradient(135deg, #0d4a3e 0%, #1d4ed8 100%)",
    border: "rgba(0, 201, 167, 0.3)"
  }
];
function betTargetLabel(bet) {
  const t = bet.target;
  if (t.__kind__ === "color") return `Color: ${String(t.color)}`;
  if (t.__kind__ === "number") return `Number: ${String(t.number)}`;
  if (t.__kind__ === "size") return `Size: ${String(t.size)}`;
  return "Unknown";
}
function BetRow({ bet, index }) {
  const won = bet.settled && bet.won === true;
  const lost = bet.settled && bet.won === false;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-3 rounded-xl p-3",
      style: {
        background: "#0d1535",
        border: "1px solid rgba(255,255,255,0.07)"
      },
      "data-ocid": `activity.bet_row.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-base",
            style: {
              background: won ? "rgba(34,197,94,0.15)" : lost ? "rgba(239,68,68,0.15)" : "rgba(255,255,255,0.07)"
            },
            children: won ? "✅" : lost ? "❌" : "⏳"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "font-display font-semibold text-xs truncate",
              style: { color: "rgba(255,255,255,0.9)" },
              children: [
                "Period #",
                String(bet.periodNumber)
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-[10px] mt-0.5",
              style: { color: "rgba(255,255,255,0.45)" },
              children: betTargetLabel(bet)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-display font-bold text-sm",
              style: {
                color: won ? "#22c55e" : lost ? "#ef4444" : "rgba(255,255,255,0.5)"
              },
              children: won ? `+₹${(Number(bet.payout) / 100).toFixed(2)}` : lost ? `-₹${(Number(bet.amount) / 100).toFixed(2)}` : `₹${(Number(bet.amount) / 100).toFixed(2)}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-[10px] font-semibold",
              style: {
                color: won ? "#22c55e" : lost ? "#ef4444" : "rgba(0,201,167,0.8)"
              },
              children: won ? "Won" : lost ? "Lost" : "Pending"
            }
          )
        ] })
      ]
    }
  );
}
function ActivityPage() {
  const { data: bets, isLoading, error } = useMyBets(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-full pb-24",
      style: { backgroundColor: "#0a0e27" },
      "data-ocid": "activity.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pt-3 flex gap-3", children: BONUS_STATS.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: i * 0.1 },
            className: "flex-1 rounded-xl p-4 text-center",
            style: {
              background: "#0d1535",
              border: "1px solid rgba(255,255,255,0.07)"
            },
            "data-ocid": `activity.stat_${stat.id}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-display font-bold text-xl leading-tight",
                  style: { color: stat.color },
                  children: stat.value
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs mt-1",
                  style: { color: "rgba(255,255,255,0.45)" },
                  children: stat.label
                }
              )
            ]
          },
          stat.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "w-full py-2.5 rounded-xl text-sm font-semibold transition-smooth hover:opacity-80",
            style: {
              background: "transparent",
              border: "1px solid #00c9a7",
              color: "#00c9a7"
            },
            "data-ocid": "activity.bonus_details_button",
            children: "Bonus details"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 mt-3 grid grid-cols-4 gap-2", children: ACTIVITY_ICONS.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.button,
          {
            type: "button",
            initial: { opacity: 0, scale: 0.85 },
            animate: { opacity: 1, scale: 1 },
            transition: { delay: i * 0.08 },
            className: "flex flex-col items-center gap-2 py-3 rounded-xl transition-smooth hover:opacity-80",
            style: {
              background: "#0d1535",
              border: "1px solid rgba(255,255,255,0.07)"
            },
            "data-ocid": `activity.icon_${item.id}_button`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-11 h-11 rounded-full flex items-center justify-center text-xl",
                  style: { background: item.gradient },
                  children: item.icon
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-[10px] font-medium text-center leading-tight px-1",
                  style: { color: "rgba(255,255,255,0.75)" },
                  children: item.label
                }
              )
            ]
          },
          item.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 mt-3 flex gap-3", children: PROMO_CARDS.map((card, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.button,
          {
            type: "button",
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.2 + i * 0.1 },
            className: "flex-1 rounded-xl p-3 text-left transition-smooth hover:opacity-90 active:scale-95",
            style: {
              background: card.gradient,
              border: `1px solid ${card.border}`,
              minHeight: 96
            },
            "data-ocid": `activity.promo_${card.id}_button`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl mb-1.5", children: card.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xs text-white leading-tight mb-1", children: card.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-[10px] leading-snug",
                  style: { color: "rgba(255,255,255,0.65)" },
                  children: card.subtitle
                }
              )
            ]
          },
          card.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 mt-3 space-y-2.5", children: [
          {
            id: "first_deposit",
            title: "First Deposit Bonus",
            subtitle: "Get up to ₹500 on your first deposit",
            icon: "💵",
            color: "#f59e0b",
            bg: "linear-gradient(135deg, #2d1800 0%, #3d2200 100%)"
          },
          {
            id: "referral",
            title: "Refer & Earn",
            subtitle: "Earn ₹100 for every friend you refer",
            icon: "🔗",
            color: "#00c9a7",
            bg: "linear-gradient(135deg, #002d26 0%, #003d35 100%)"
          }
        ].map((promo, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.button,
          {
            type: "button",
            initial: { opacity: 0, x: -10 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: 0.35 + i * 0.1 },
            className: "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-smooth hover:opacity-90",
            style: {
              background: promo.bg,
              border: `1px solid ${promo.color}33`
            },
            "data-ocid": `activity.extra_promo_${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: promo.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "font-display font-bold text-sm leading-tight",
                    style: { color: promo.color },
                    children: promo.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs mt-0.5",
                    style: { color: "rgba(255,255,255,0.55)" },
                    children: promo.subtitle
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "rgba(255,255,255,0.4)" }, children: "›" })
            ]
          },
          promo.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "📋" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "font-display font-bold text-sm",
                style: { color: "rgba(255,255,255,0.9)" },
                children: "Bet History"
              }
            )
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", "data-ocid": "activity.loading_state", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Skeleton,
            {
              className: "h-16 w-full rounded-xl",
              style: { background: "#0d1535" }
            },
            n
          )) }) : error ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-10", "data-ocid": "activity.error_state", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl mb-2", children: "⚠️" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "rgba(255,255,255,0.5)" }, children: "Failed to load activity" })
          ] }) : !bets || bets.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-12", "data-ocid": "activity.empty_state", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl mb-3", children: "🎯" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-display font-semibold text-sm mb-1",
                style: { color: "rgba(255,255,255,0.9)" },
                children: "No Bets Yet"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs mb-4",
                style: { color: "rgba(255,255,255,0.45)" },
                children: "Place your first bet on WinGo to get started"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/wingo",
                className: "inline-block px-6 py-2.5 rounded-xl text-sm font-bold text-white transition-smooth hover:opacity-90",
                style: { backgroundColor: "#00c9a7" },
                "data-ocid": "activity.play_now_button",
                children: "Play WinGo"
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", children: bets.map((bet, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            BetRow,
            {
              bet,
              index: i + 1
            },
            `${String(bet.periodNumber)}-${i}`
          )) })
        ] })
      ]
    }
  );
}
export {
  ActivityPage
};
