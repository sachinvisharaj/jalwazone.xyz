import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, D as Download, G as Gift, b as ue } from "./index-BXekjxEf.js";
import { C as Copy } from "./copy-CwX9BTig.js";
import { C as ChevronRight } from "./chevron-right-DfPwmg3b.js";
import { U as Users } from "./users-BiYL9Cmj.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["line", { x1: "18", x2: "18", y1: "20", y2: "10", key: "1xfpm4" }],
  ["line", { x1: "12", x2: "12", y1: "20", y2: "4", key: "be30l9" }],
  ["line", { x1: "6", x2: "6", y1: "20", y2: "14", key: "1r4le6" }]
];
const ChartNoAxesColumn = createLucideIcon("chart-no-axes-column", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
];
const Link2 = createLucideIcon("link-2", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
function PromotionsPage() {
  const [activeTab, setActiveTab] = reactExports.useState("direct");
  const [copied, setCopied] = reactExports.useState(false);
  const stats = [
    { label: "Number of register", value: "0", color: "text-white" },
    { label: "Deposit number", value: "0", color: "text-[#00c9a7]" },
    { label: "Deposit amount", value: "₹0", color: "text-[#f59e0b]" },
    {
      label: "Number of people making first deposit",
      value: "0",
      color: "text-white"
    }
  ];
  const listItems = [
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-5 h-5" }),
      label: "Partner rewards",
      right: null
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Link2, { className: "w-5 h-5" }),
      label: "Copy invitation code",
      right: "JALWA2024"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5" }),
      label: "Subordinate data",
      right: null
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-5 h-5" }),
      label: "Commission detail",
      right: null
    }
  ];
  function copyCode() {
    navigator.clipboard.writeText("JALWA2024");
    setCopied(true);
    ue.success("Invitation code copied!");
    setTimeout(() => setCopied(false), 2e3);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen pb-24",
      style: { backgroundColor: "#0a0e27" },
      "data-ocid": "promotions.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-between px-4 py-3",
            style: {
              backgroundColor: "#0d1535",
              borderBottom: "1px solid rgba(255,255,255,0.07)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-white font-bold text-base", children: "Agency" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "promotions.filter_button",
                  className: "w-9 h-9 rounded-lg flex items-center justify-center hover:opacity-80 transition-colors",
                  style: { backgroundColor: "rgba(255,255,255,0.07)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4 text-white" })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-2xl p-5 relative overflow-hidden",
              style: {
                background: "linear-gradient(135deg, #00c9a7 0%, #0096a0 100%)",
                boxShadow: "0 4px 24px rgba(0,201,167,0.35)"
              },
              "data-ocid": "promotions.hero_card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute top-0 right-0 w-32 h-32 rounded-full opacity-10",
                    style: {
                      background: "radial-gradient(circle, #fff 0%, transparent 70%)",
                      transform: "translate(30%, -30%)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-bold text-5xl mb-2", children: "0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "inline-flex px-3 py-1 rounded-full mb-2",
                    style: { backgroundColor: "rgba(0,0,0,0.25)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-xs font-medium", children: "Yesterday's total commission" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-xs", children: "Upgrade the level to increase commission income" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex rounded-xl p-1 gap-1",
              style: { backgroundColor: "#0d1535" },
              "data-ocid": "promotions.tab_switcher",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "promotions.direct_tab",
                    onClick: () => setActiveTab("direct"),
                    className: "flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200",
                    style: {
                      backgroundColor: activeTab === "direct" ? "#00c9a7" : "transparent",
                      color: activeTab === "direct" ? "#fff" : "rgba(255,255,255,0.45)"
                    },
                    children: "Direct subordinates"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "promotions.team_tab",
                    onClick: () => setActiveTab("team"),
                    className: "flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200",
                    style: {
                      backgroundColor: activeTab === "team" ? "#00c9a7" : "transparent",
                      color: activeTab === "team" ? "#fff" : "rgba(255,255,255,0.45)"
                    },
                    children: "Team subordinates"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-2 gap-3",
              "data-ocid": "promotions.stats_grid",
              children: stats.map(({ label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-xl p-4 flex flex-col gap-1",
                  style: {
                    backgroundColor: "#0d1535",
                    border: "1px solid rgba(255,255,255,0.07)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-2xl font-bold ${color}`, children: value }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-xs leading-tight",
                        style: { color: "rgba(255,255,255,0.45)" },
                        children: label
                      }
                    )
                  ]
                },
                label
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": "promotions.download_qr_button",
              className: "w-full flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-white transition-opacity hover:opacity-90",
              style: {
                background: "linear-gradient(135deg, #00c9a7 0%, #0096a0 100%)",
                boxShadow: "0 2px 12px rgba(0,201,167,0.3)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                "Download QR Code"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "rounded-xl overflow-hidden",
              style: {
                backgroundColor: "#0d1535",
                border: "1px solid rgba(255,255,255,0.07)"
              },
              children: listItems.map(({ icon, label, right }, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": `promotions.list_item.${idx + 1}`,
                  onClick: label === "Copy invitation code" ? copyCode : void 0,
                  className: "w-full flex items-center gap-3 px-4 py-4 hover:bg-white/5 transition-colors",
                  style: {
                    borderBottom: idx < listItems.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0",
                        style: { backgroundColor: "rgba(0,201,167,0.15)" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#00c9a7" }, children: icon })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-left text-white text-sm font-medium", children: label }),
                    right && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "flex items-center gap-1.5 text-xs font-mono mr-1",
                        style: { color: "rgba(255,255,255,0.55)" },
                        children: [
                          right,
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Copy,
                            {
                              className: "w-3.5 h-3.5",
                              style: {
                                color: copied ? "#00c9a7" : "rgba(255,255,255,0.4)"
                              }
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ChevronRight,
                      {
                        className: "w-4 h-4 flex-shrink-0",
                        style: { color: "rgba(255,255,255,0.3)" }
                      }
                    )
                  ]
                },
                label
              ))
            }
          )
        ] })
      ]
    }
  );
}
export {
  PromotionsPage
};
