import { c as createLucideIcon, u as useNavigate, a as useAuthStore, j as jsxRuntimeExports } from "./index-BXekjxEf.js";
import { C as ChevronLeft } from "./chevron-left-D8X01Btq.js";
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
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const Crown = createLucideIcon("crown", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode);
const VIP_TIERS = [
  {
    level: 1,
    name: "VIP 1",
    expRequired: 1e3,
    totalExp: 1e3,
    achieved: true,
    gradient: "from-[#7c8fa6] to-[#4a5568]",
    borderColor: "border-[#7c8fa6]",
    textColor: "text-[#c0cdd8]",
    levelUpBonus: "₹28",
    monthlyBonus: "₹88",
    rebate: "0.05%"
  },
  {
    level: 2,
    name: "VIP 2",
    expRequired: 3e4,
    totalExp: 3e4,
    achieved: false,
    gradient: "from-[#d4a017] to-[#8b6914]",
    borderColor: "border-[#d4a017]",
    textColor: "text-[#fcd34d]",
    levelUpBonus: "₹88",
    monthlyBonus: "₹188",
    rebate: "0.10%"
  },
  {
    level: 3,
    name: "VIP 3",
    expRequired: 4e5,
    totalExp: 4e5,
    achieved: false,
    gradient: "from-[#e05a5a] to-[#9b2c2c]",
    borderColor: "border-[#e05a5a]",
    textColor: "text-[#fc8181]",
    levelUpBonus: "₹188",
    monthlyBonus: "₹588",
    rebate: "0.15%"
  },
  {
    level: 4,
    name: "VIP 4",
    expRequired: 4e6,
    totalExp: 4e6,
    achieved: false,
    gradient: "from-[#6b46c1] to-[#44337a]",
    borderColor: "border-[#6b46c1]",
    textColor: "text-[#b794f4]",
    levelUpBonus: "₹488",
    monthlyBonus: "₹1888",
    rebate: "0.20%"
  },
  {
    level: 5,
    name: "VIP 5",
    expRequired: 2e7,
    totalExp: 2e7,
    achieved: false,
    gradient: "from-[#2b6cb0] to-[#1a365d]",
    borderColor: "border-[#2b6cb0]",
    textColor: "text-[#63b3ed]",
    levelUpBonus: "₹1888",
    monthlyBonus: "₹5888",
    rebate: "0.25%"
  }
];
const MY_EXP = 13603;
const CURRENT_VIP = 1;
function formatExp(n) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(0)}K`;
  return String(n);
}
function VIPPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const username = (user == null ? void 0 : user.phone) ?? "User";
  const initials = username.slice(-4);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#0a0e27] pb-24", "data-ocid": "vip.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center justify-center px-4 py-4 bg-[#0d1535] border-b border-white/10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "data-ocid": "vip.back_button",
          onClick: () => navigate({ to: "/account" }),
          className: "absolute left-4 p-1.5 rounded-full hover:bg-white/10 transition-colors",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5 text-white" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-white font-bold text-lg", children: "VIP" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-6 flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-[#1a2855] border-2 border-[#00c9a7] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#00c9a7] font-bold text-xl", children: initials }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -bottom-1 -right-1 bg-[#7c8fa6] rounded-full px-1.5 py-0.5 flex items-center gap-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-2.5 h-2.5 text-white" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white text-[9px] font-bold", children: [
            "VIP",
            CURRENT_VIP
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-base", children: username }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#8892b0] text-xs mt-0.5", children: "Member since 2024" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 grid grid-cols-2 gap-3 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#0d1535] border border-white/10 rounded-xl p-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#00c9a7] font-bold text-2xl", children: MY_EXP.toLocaleString() }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#8892b0] text-xs mt-1", children: "My experience" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#0d1535] border border-white/10 rounded-xl p-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-bold text-2xl", children: "1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#8892b0] text-xs mt-1", children: "Payout time (days)" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-4 mb-5 bg-[#111d3c] border border-white/10 rounded-full px-4 py-2.5 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-3.5 h-3.5 text-[#8892b0] shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#8892b0] text-[11px] leading-tight", children: "VIP level rewards are settled at 2:00 am on the 1st of every month" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-3 overflow-x-auto pb-2 scrollbar-hide",
        style: { scrollbarWidth: "none" },
        children: VIP_TIERS.map((tier) => {
          const progress = Math.min(MY_EXP / tier.expRequired * 100, 100);
          const expLeft = Math.max(tier.expRequired - MY_EXP, 0);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `vip.tier_card.${tier.level}`,
              className: `shrink-0 w-44 bg-gradient-to-b ${tier.gradient} border ${tier.borderColor} rounded-2xl p-3.5 relative overflow-hidden`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2.5 right-2.5", children: tier.achieved ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-[#22c55e] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full", children: "Achieved" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-[#ef4444] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full", children: "Not open yet" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: `w-4 h-4 ${tier.textColor}` }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-bold text-sm ${tier.textColor}`, children: tier.name })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-black/30 rounded-full px-2 py-0.5 inline-flex items-center gap-1 mb-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-[10px]", children: "Bet ₹1=1EXP" }) }),
                !tier.achieved && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/70 text-[10px] mb-1.5", children: [
                  formatExp(expLeft),
                  " EXP required"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-black/40 rounded-full h-1.5 mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-1.5 bg-[#00c9a7] rounded-full transition-all",
                    style: { width: `${progress}%` }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/60 text-[10px]", children: MY_EXP.toLocaleString() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/60 text-[10px]", children: tier.expRequired.toLocaleString() })
                ] })
              ]
            },
            tier.level
          );
        })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#0d1535] border border-white/10 rounded-2xl overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 border-b border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm", children: "Bonus amount" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-white/10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "🪙" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#8892b0] text-xs", children: "Level up rewards" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#00c9a7] font-bold text-sm", children: VIP_TIERS[0].levelUpBonus }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "❤️" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-xs", children: "0" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-white/10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "🪙" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#8892b0] text-xs", children: "Monthly reward" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#00c9a7] font-bold text-sm", children: VIP_TIERS[0].monthlyBonus }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "❤️" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-xs", children: "0" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-white/10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "📊" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#8892b0] text-xs", children: "Rebate rate" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#00c9a7] font-bold text-sm", children: VIP_TIERS[0].rebate })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-b border-white/10 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-4 h-4 text-[#f59e0b]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm", children: "My benefits" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [
        { label: "Safe", icon: "🔒", value: "0" },
        { label: "Upgrade", icon: "⬆️", value: "VIP1" },
        { label: "Cashback", icon: "💰", value: "0.05%" }
      ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-[#111d3c] rounded-xl p-3 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: item.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-xs font-semibold mt-1", children: item.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#8892b0] text-[10px] mt-0.5", children: item.label })
          ]
        },
        item.label
      )) }) })
    ] }) })
  ] });
}
export {
  VIPPage
};
