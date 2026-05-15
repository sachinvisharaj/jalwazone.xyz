import { c as createLucideIcon, u as useNavigate, a as useAuthStore, r as reactExports, j as jsxRuntimeExports, b as ue, W as Wallet, G as Gift } from "./index-BXekjxEf.js";
import { B as Button } from "./button-CZ7u37to.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-QxfSenfr.js";
import { I as Input } from "./index-CWPM-5p8.js";
import { L as Label } from "./label-BW2JXmm-.js";
import { S as Skeleton } from "./skeleton-DsBWVvPd.js";
import { g as useBalance, h as useTransactions, i as useDepositSettings, j as useDeposit, k as useWithdrawalSettings, l as useWithdraw } from "./useBackend-Cw47b0Ge.js";
import { u as useWalletStore } from "./useWalletStore-BKbV-5K8.js";
import { T as TxKind } from "./backend.d-DlP7-a3w.js";
import { C as Copy } from "./copy-CwX9BTig.js";
import { R as RefreshCw } from "./refresh-cw-DCXZ3Xo4.js";
import { C as ChevronRight } from "./chevron-right-DfPwmg3b.js";
import { C as CreditCard } from "./credit-card-CuyIy0s6.js";
import { H as History } from "./history-CJROepT6.js";
import "./backend-OFuDyh-f.js";
import "./index-Dg2-qUz2.js";
import "./index-CQ4J3yCX.js";
import "./index-Gr-xXv01.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M12 17V3", key: "1cwfxf" }],
  ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
  ["path", { d: "M19 21H5", key: "150jfl" }]
];
const ArrowDownToLine = createLucideIcon("arrow-down-to-line", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "m18 9-6-6-6 6", key: "kcunyi" }],
  ["path", { d: "M12 3v14", key: "7cf3v8" }],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const ArrowUpFromLine = createLucideIcon("arrow-up-from-line", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
];
const ChartColumn = createLucideIcon("chart-column", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode$1);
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
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
function formatBalance(n) {
  return (Number(n) / 100).toFixed(2);
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function DepositModal({
  open,
  onClose
}) {
  const [amount, setAmount] = reactExports.useState("");
  const { data: settings } = useDepositSettings();
  const deposit = useDeposit();
  const setBalance = useWalletStore((s) => s.setBalance);
  const minAmt = settings ? Number(settings.minAmount) / 100 : 100;
  const maxAmt = settings ? Number(settings.maxAmount) / 100 : 5e4;
  const enabled = (settings == null ? void 0 : settings.enabled) ?? true;
  async function handleDeposit() {
    const num = Number.parseFloat(amount);
    if (Number.isNaN(num) || num <= 0) {
      ue.error("Enter a valid amount");
      return;
    }
    if (!enabled) {
      ue.error("Deposits are currently disabled");
      return;
    }
    if (num < minAmt) {
      ue.error(`Minimum deposit: ₹${minAmt}`);
      return;
    }
    if (num > maxAmt) {
      ue.error(`Maximum deposit: ₹${maxAmt}`);
      return;
    }
    try {
      const newBal = await deposit.mutateAsync(BigInt(Math.round(num * 100)));
      setBalance(newBal);
      ue.success(`₹${num.toFixed(2)} deposited successfully!`);
      setAmount("");
      onClose();
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Deposit failed");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-sm mx-auto",
      style: {
        backgroundColor: "#0d1535",
        border: "1px solid rgba(255,255,255,0.1)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-foreground font-display", children: "Deposit Funds" }) }),
        !enabled && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-destructive/10 border border-destructive/30 rounded-lg p-3 text-sm text-destructive-foreground", children: "Deposits are currently disabled by admin." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground", children: "Amount (₹)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                "data-ocid": "deposit.input",
                type: "number",
                placeholder: `Min ₹${minAmt} · Max ₹${maxAmt}`,
                value: amount,
                onChange: (e) => setAmount(e.target.value),
                className: "bg-background border-border",
                disabled: !enabled
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Min: ₹",
              minAmt,
              " · Max: ₹",
              maxAmt
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: [500, 1e3, 5e3].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setAmount(String(v)),
              className: "py-1.5 rounded-lg text-sm transition-colors-fast hover:opacity-90",
              style: {
                backgroundColor: "rgba(0,201,167,0.15)",
                color: "#00c9a7",
                border: "1px solid rgba(0,201,167,0.3)"
              },
              children: [
                "₹",
                v
              ]
            },
            v
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": "deposit.submit_button",
              type: "button",
              className: "w-full font-display font-semibold",
              style: {
                background: "linear-gradient(135deg, #00c9a7, #00a885)",
                color: "#fff"
              },
              onClick: handleDeposit,
              disabled: deposit.isPending || !enabled,
              children: deposit.isPending ? "Processing…" : "Deposit Now"
            }
          )
        ] })
      ]
    }
  ) });
}
function WithdrawModal({
  open,
  onClose
}) {
  const [amount, setAmount] = reactExports.useState("");
  const { data: settings } = useWithdrawalSettings();
  const balance = useWalletStore((s) => s.balance);
  const setBalance = useWalletStore((s) => s.setBalance);
  const withdraw = useWithdraw();
  const minAmt = settings ? Number(settings.minAmount) / 100 : 500;
  const maxAmt = settings ? Number(settings.maxAmount) / 100 : 2e4;
  const enabled = (settings == null ? void 0 : settings.enabled) ?? true;
  async function handleWithdraw() {
    const num = Number.parseFloat(amount);
    if (Number.isNaN(num) || num <= 0) {
      ue.error("Enter a valid amount");
      return;
    }
    if (!enabled) {
      ue.error("Withdrawals are currently disabled");
      return;
    }
    if (num < minAmt) {
      ue.error(`Minimum withdrawal: ₹${minAmt}`);
      return;
    }
    if (num > maxAmt) {
      ue.error(`Maximum withdrawal: ₹${maxAmt}`);
      return;
    }
    if (BigInt(Math.round(num * 100)) > balance) {
      ue.error("Insufficient balance");
      return;
    }
    try {
      const newBal = await withdraw.mutateAsync(BigInt(Math.round(num * 100)));
      setBalance(newBal);
      ue.success(`₹${num.toFixed(2)} withdrawal requested!`);
      setAmount("");
      onClose();
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Withdrawal failed");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-sm mx-auto",
      style: {
        backgroundColor: "#0d1535",
        border: "1px solid rgba(255,255,255,0.1)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-foreground font-display", children: "Withdraw Funds" }) }),
        !enabled && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-destructive/10 border border-destructive/30 rounded-lg p-3 text-sm text-destructive-foreground", children: "Withdrawals are currently disabled by admin." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground", children: "Amount (₹)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                "data-ocid": "withdraw.input",
                type: "number",
                placeholder: `Min ₹${minAmt} · Max ₹${maxAmt}`,
                value: amount,
                onChange: (e) => setAmount(e.target.value),
                className: "bg-background border-border",
                disabled: !enabled
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Available: ₹",
              formatBalance(balance),
              " · Min: ₹",
              minAmt,
              " · Max: ₹",
              maxAmt
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": "withdraw.submit_button",
              type: "button",
              className: "w-full font-display font-semibold",
              style: {
                background: "#ef4444",
                color: "#fff"
              },
              onClick: handleWithdraw,
              disabled: withdraw.isPending || !enabled,
              children: withdraw.isPending ? "Processing…" : "Withdraw Now"
            }
          )
        ] })
      ]
    }
  ) });
}
function TxRow({ tx }) {
  const isCredit = tx.kind === TxKind.deposit || tx.kind === TxKind.betWon;
  const kindLabel = {
    [TxKind.deposit]: "Deposit",
    [TxKind.withdrawal]: "Withdrawal",
    [TxKind.betPlaced]: "Bet Placed",
    [TxKind.betWon]: "Bet Won",
    [TxKind.betLost]: "Bet Lost",
    [TxKind.adminCredit]: "Admin Credit"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between py-3",
      style: { borderBottom: "1px solid rgba(255,255,255,0.06)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: kindLabel[tx.kind] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: formatDate(tx.createdAt) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: `text-sm font-bold ${isCredit ? "text-game-green" : "text-game-red"}`,
            children: [
              isCredit ? "+" : "-",
              "₹",
              formatBalance(tx.amount)
            ]
          }
        )
      ]
    }
  );
}
function AccountPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const logoutStore = useAuthStore((s) => s.logout);
  const balance = useWalletStore((s) => s.balance);
  const [depositOpen, setDepositOpen] = reactExports.useState(false);
  const [withdrawOpen, setWithdrawOpen] = reactExports.useState(false);
  useBalance();
  const { data: txns, isLoading: txLoading } = useTransactions();
  const uid = user ? String(user.id).padStart(8, "0") : "--------";
  const username = (user == null ? void 0 : user.phone) ? `User_${user.phone.slice(-4)}` : "User";
  const lastLogin = (/* @__PURE__ */ new Date()).toLocaleString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
  function handleLogout() {
    logoutStore();
    navigate({ to: "/login" });
    ue.success("Logged out successfully");
  }
  function copyUID() {
    navigator.clipboard.writeText(uid);
    ue.success("UID copied!");
  }
  if (!isAuthenticated()) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-screen flex flex-col items-center justify-center gap-6 px-6 pb-24",
        style: { backgroundColor: "#0a0e27" },
        "data-ocid": "account.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-20 h-20 rounded-full flex items-center justify-center mb-2",
              style: {
                background: "linear-gradient(135deg, #1a2456, #0d1535)",
                border: "2px solid rgba(0,201,167,0.3)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", style: { color: "rgba(255,255,255,0.4)" }, children: "👤" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-lg", children: "Please log in" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-sm text-center",
              style: { color: "rgba(255,255,255,0.5)" },
              children: "Sign in to access your account, wallet and game history."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": "account.login_button",
              type: "button",
              className: "w-full max-w-xs font-semibold py-3",
              style: {
                background: "linear-gradient(135deg, #00c9a7, #00a885)",
                color: "#fff"
              },
              onClick: () => navigate({ to: "/login" }),
              children: "Login / Register"
            }
          )
        ]
      }
    );
  }
  const topActionButtons = [
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-5 h-5 text-white" }),
      label: "ARWallet",
      iconBg: "rgba(255,255,255,0.15)",
      action: () => navigate({ to: "/wallet" }),
      ocid: "account.arwallet_button"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownToLine, { className: "w-5 h-5 text-white" }),
      label: "Deposit",
      iconBg: "#f59e0b",
      action: () => setDepositOpen(true),
      ocid: "account.deposit_button"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpFromLine, { className: "w-5 h-5 text-white" }),
      label: "Withdraw",
      iconBg: "#3b82f6",
      action: () => setWithdrawOpen(true),
      ocid: "account.withdraw_button"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-5 h-5 text-white" }),
      label: "VIP",
      iconBg: "#eab308",
      action: () => navigate({ to: "/vip" }),
      ocid: "account.vip_button"
    }
  ];
  const gridMenuItems = [
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-5 h-5", style: { color: "#3b82f6" } }),
      title: "Game History",
      subtitle: "Game records",
      iconBg: "rgba(59,130,246,0.15)",
      action: () => navigate({ to: "/wingo" }),
      ocid: "account.game_history_button"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "w-5 h-5", style: { color: "#00c9a7" } }),
      title: "Transaction",
      subtitle: "Financial records",
      iconBg: "rgba(0,201,167,0.15)",
      action: () => navigate({ to: "/transaction-history" }),
      ocid: "account.transaction_button"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-5 h-5", style: { color: "#ef4444" } }),
      title: "Deposit",
      subtitle: "Make a deposit",
      iconBg: "rgba(239,68,68,0.15)",
      action: () => navigate({ to: "/deposit-history" }),
      ocid: "account.deposit_grid_button"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpFromLine, { className: "w-5 h-5", style: { color: "#f59e0b" } }),
      title: "Withdraw",
      subtitle: "Withdraw funds",
      iconBg: "rgba(245,158,11,0.15)",
      action: () => navigate({ to: "/withdrawal-history" }),
      ocid: "account.withdraw_grid_button"
    }
  ];
  const listMenuItems = [
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-5 h-5", style: { color: "#f59e0b" } }),
      label: "Notification",
      badge: 5,
      right: null,
      action: () => navigate({ to: "/notifications" }),
      ocid: "account.notification_button"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-5 h-5", style: { color: "#ec4899" } }),
      label: "Gifts",
      badge: null,
      right: null,
      action: void 0,
      ocid: "account.gifts_button"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "w-5 h-5", style: { color: "#8b5cf6" } }),
      label: "Game statistics",
      badge: null,
      right: null,
      action: void 0,
      ocid: "account.game_stats_button"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-5 h-5", style: { color: "#00c9a7" } }),
      label: "Language",
      badge: null,
      right: "English",
      action: () => alert("English only for now"),
      ocid: "account.language_button"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen pb-24",
      style: { backgroundColor: "#0a0e27" },
      "data-ocid": "account.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "px-4 pt-6 pb-5",
            style: {
              backgroundColor: "#0d1535",
              borderBottom: "1px solid rgba(255,255,255,0.07)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0",
                    style: {
                      background: "linear-gradient(135deg, #1e2c6e, #0d1535)",
                      border: "2px solid rgba(0,201,167,0.4)",
                      boxShadow: "0 0 20px rgba(0,201,167,0.2)"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl font-bold", style: { color: "#00c9a7" }, children: username.slice(0, 2).toUpperCase() })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-bold text-base truncate", children: username }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center gap-1 px-2 py-0.5 rounded-full flex-shrink-0",
                        style: {
                          background: "linear-gradient(135deg, #94a3b8, #64748b)"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-white text-white" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-xs font-bold", children: "1" })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs", style: { color: "rgba(255,255,255,0.45)" }, children: [
                    "Last login: ",
                    lastLogin
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": "account.uid_copy",
                  onClick: copyUID,
                  className: "flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full hover:opacity-80 transition-smooth",
                  style: {
                    backgroundColor: "rgba(245,158,11,0.15)",
                    border: "1px solid rgba(245,158,11,0.3)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-medium", style: { color: "#f59e0b" }, children: [
                      "UID | ",
                      uid
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5", style: { color: "#f59e0b" } })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-xl px-4 py-4 mb-4",
                  style: {
                    backgroundColor: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs mb-1",
                        style: { color: "rgba(255,255,255,0.5)" },
                        children: "Total balance"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white font-bold text-2xl font-display", children: [
                        "₹",
                        formatBalance(balance)
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "account.refresh_balance",
                          className: "ml-auto p-1.5 rounded-full hover:bg-white/10 transition-colors-fast",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            RefreshCw,
                            {
                              className: "w-4 h-4",
                              style: { color: "rgba(255,255,255,0.5)" }
                            }
                          )
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: topActionButtons.map(({ icon, label, iconBg, action, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": ocid,
                  onClick: action,
                  className: "flex flex-col items-center gap-2 py-3 rounded-xl hover:opacity-80 transition-smooth",
                  style: {
                    backgroundColor: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.06)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-9 h-9 rounded-full flex items-center justify-center",
                        style: { backgroundColor: iconBg },
                        children: icon
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-xs",
                        style: { color: "rgba(255,255,255,0.8)" },
                        children: label
                      }
                    )
                  ]
                },
                label
              )) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: gridMenuItems.map(
          ({ icon, title, subtitle, iconBg, action, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": ocid,
              onClick: action,
              className: "flex items-center gap-3 px-4 py-4 rounded-xl hover:opacity-80 transition-smooth",
              style: {
                backgroundColor: "#0d1535",
                border: "1px solid rgba(255,255,255,0.07)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
                    style: { backgroundColor: iconBg },
                    children: icon
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-left min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-sm font-medium truncate", children: title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs truncate",
                      style: { color: "rgba(255,255,255,0.45)" },
                      children: subtitle
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ChevronRight,
                  {
                    className: "w-4 h-4 flex-shrink-0",
                    style: { color: "rgba(255,255,255,0.3)" }
                  }
                )
              ]
            },
            title
          )
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "mx-4 mt-4 rounded-xl overflow-hidden",
            style: {
              backgroundColor: "#0d1535",
              border: "1px solid rgba(255,255,255,0.07)"
            },
            children: listMenuItems.map(
              ({ icon, label, badge, right, action, ocid }, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": ocid,
                  onClick: action,
                  className: "w-full flex items-center gap-3 px-4 py-4 hover:bg-white/5 transition-colors-fast",
                  style: {
                    borderBottom: idx < listMenuItems.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0",
                        style: { backgroundColor: "rgba(255,255,255,0.06)" },
                        children: icon
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-left text-white text-sm font-medium", children: label }),
                    badge !== null && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-white text-xs font-bold px-2 py-0.5 rounded-full",
                        style: { backgroundColor: "#ef4444" },
                        children: badge
                      }
                    ),
                    right && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-sm mr-1",
                        style: { color: "rgba(255,255,255,0.45)" },
                        children: right
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ChevronRight,
                      {
                        className: "w-4 h-4",
                        style: { color: "rgba(255,255,255,0.3)" }
                      }
                    )
                  ]
                },
                label
              )
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm mb-3", children: "Recent Transactions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "rounded-xl px-4",
              style: {
                backgroundColor: "#0d1535",
                border: "1px solid rgba(255,255,255,0.07)"
              },
              children: txLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 py-3", "data-ocid": "account.loading_state", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg" }, i)) }) : !txns || txns.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-8 text-center", "data-ocid": "account.empty_state", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "rgba(255,255,255,0.4)" }, children: "No transactions yet" }) }) : txns.slice(0, 5).map((tx) => /* @__PURE__ */ jsxRuntimeExports.jsx(TxRow, { tx }, String(tx.id)))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mt-5 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            "data-ocid": "account.logout_button",
            type: "button",
            className: "w-full py-3 rounded-xl text-sm font-semibold transition-smooth hover:opacity-80",
            style: {
              backgroundColor: "rgba(239,68,68,0.12)",
              border: "1px solid rgba(239,68,68,0.3)",
              color: "#ef4444"
            },
            onClick: handleLogout,
            children: "Log Out"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DepositModal, { open: depositOpen, onClose: () => setDepositOpen(false) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          WithdrawModal,
          {
            open: withdrawOpen,
            onClose: () => setWithdrawOpen(false)
          }
        )
      ]
    }
  );
}
export {
  AccountPage
};
