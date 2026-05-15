import { c as createLucideIcon, u as useNavigate, r as reactExports, j as jsxRuntimeExports, b as ue } from "./index-BXekjxEf.js";
import { S as Skeleton } from "./skeleton-DsBWVvPd.js";
import { h as useTransactions } from "./useBackend-Cw47b0Ge.js";
import { T as TxKind } from "./backend.d-DlP7-a3w.js";
import { C as ChevronLeft } from "./chevron-left-D8X01Btq.js";
import { C as Copy } from "./copy-CwX9BTig.js";
import "./backend-OFuDyh-f.js";
import "./useWalletStore-BKbV-5K8.js";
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
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
const PAYMENT_METHODS = ["All", "UPI", "ARPay", "Gpay"];
function formatAmount(n) {
  return (Number(n) / 100).toFixed(2);
}
function formatTime(ts) {
  return new Date(Number(ts) / 1e6).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function generateOrderId(id) {
  return `WDL${String(id).padStart(12, "0")}`;
}
function WithdrawalCard({ tx, index }) {
  const orderId = generateOrderId(tx.id);
  const statuses = [
    "Completed",
    "Completed",
    "Rejected",
    "Completed",
    "Pending"
  ];
  const status = statuses[Number(tx.id) % statuses.length];
  const methods = ["UPI", "ARPay", "UPI", "Gpay", "ARPay"];
  const method = methods[Number(tx.id) % methods.length];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-[#0d1535] border border-white/10 rounded-2xl p-4 mb-3",
      "data-ocid": `withdrawal_history.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-[#ef4444]/20 text-[#ef4444] text-xs font-bold px-2.5 py-1 rounded-full border border-[#ef4444]/30", children: "Withdraw" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-xs font-semibold px-2.5 py-1 rounded-full ${status === "Completed" ? "bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/30" : status === "Rejected" ? "bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]/30" : "bg-[#8892b0]/20 text-[#8892b0] border border-[#8892b0]/30"}`,
              children: status
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[#f59e0b] font-bold text-xl mb-2", children: [
          "₹",
          formatAmount(tx.amount)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#8892b0] text-xs", children: "Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-xs", children: method })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#8892b0] text-xs", children: "Time" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-xs", children: formatTime(tx.createdAt) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#8892b0] text-xs", children: "Order" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "flex items-center gap-1 text-white text-xs hover:text-[#00c9a7] transition-colors",
                onClick: () => {
                  navigator.clipboard.writeText(orderId);
                  ue.success("Order ID copied!");
                },
                children: [
                  orderId,
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3 h-3" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#8892b0] text-xs", children: "Remarks" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#8892b0] text-xs", children: status === "Rejected" ? "Insufficient details" : "—" })
          ] })
        ] }),
        status === "Rejected" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-xl p-3 flex items-start gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3.5 h-3.5 text-[#f59e0b] shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#f59e0b] text-[10px] leading-relaxed", children: "Your order was rejected. Please resubmit the order with valid UTR/transaction ID to complete the withdrawal." })
        ] })
      ]
    }
  );
}
function WithdrawalHistoryPage() {
  const navigate = useNavigate();
  const [activeMethod, setActiveMethod] = reactExports.useState("All");
  const { data: transactions, isLoading } = useTransactions();
  const withdrawals = (transactions ?? []).filter(
    (tx) => tx.kind === TxKind.withdrawal
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-[#0a0e27] pb-24",
      "data-ocid": "withdrawal_history.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center justify-center px-4 py-4 bg-[#0d1535] border-b border-white/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "withdrawal_history.back_button",
              onClick: () => navigate({ to: "/wallet" }),
              className: "absolute left-4 p-1.5 rounded-full hover:bg-white/10 transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5 text-white" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-white font-bold text-lg", children: "Withdrawal history" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-2 overflow-x-auto pb-1",
            style: { scrollbarWidth: "none" },
            children: PAYMENT_METHODS.map((method) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `withdrawal_history.method_filter.${method.toLowerCase()}`,
                onClick: () => setActiveMethod(method),
                className: `shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-colors ${activeMethod === method ? "bg-[#00c9a7] text-[#0a0e27]" : "bg-[#111d3c] text-[#8892b0] border border-white/10 hover:border-[#00c9a7]/50"}`,
                children: method
              },
              method
            ))
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "space-y-3",
            "data-ocid": "withdrawal_history.loading_state",
            children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full rounded-2xl" }, i))
          }
        ) : withdrawals.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex flex-col items-center justify-center py-20",
            "data-ocid": "withdrawal_history.empty_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#8892b0] text-sm", children: "No withdrawals found" })
          }
        ) : withdrawals.map((tx, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(WithdrawalCard, { tx, index: i + 1 }, String(tx.id))) })
      ]
    }
  );
}
export {
  WithdrawalHistoryPage
};
