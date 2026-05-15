import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-BXekjxEf.js";
import { S as Skeleton } from "./skeleton-DsBWVvPd.js";
import { h as useTransactions } from "./useBackend-Cw47b0Ge.js";
import { T as TxKind } from "./backend.d-DlP7-a3w.js";
import { C as ChevronLeft } from "./chevron-left-D8X01Btq.js";
import "./backend-OFuDyh-f.js";
import "./useWalletStore-BKbV-5K8.js";
const TX_FILTERS = [
  "All",
  "Deposit",
  "Withdrawal",
  "Bet Placed",
  "Bet Won",
  "Bet Lost"
];
const KIND_LABELS = {
  [TxKind.deposit]: "Account Recharge",
  [TxKind.withdrawal]: "Withdrawal Applied",
  [TxKind.betPlaced]: "Game moved out",
  [TxKind.betWon]: "Game moved in (Win)",
  [TxKind.betLost]: "Game moved out (Lost)",
  [TxKind.adminCredit]: "Admin Credit"
};
const KIND_COLORS = {
  [TxKind.deposit]: "text-[#22c55e]",
  [TxKind.withdrawal]: "text-[#ef4444]",
  [TxKind.betPlaced]: "text-[#ef4444]",
  [TxKind.betWon]: "text-[#00c9a7]",
  [TxKind.betLost]: "text-[#ef4444]",
  [TxKind.adminCredit]: "text-[#22c55e]"
};
function formatAmount(n) {
  return (Number(n) / 100).toFixed(2);
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function formatTime(ts) {
  return new Date(Number(ts) / 1e6).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit"
  });
}
function groupByDate(txns) {
  const groups = {};
  for (const tx of txns) {
    const key = formatDate(tx.createdAt);
    if (!groups[key]) groups[key] = [];
    groups[key].push(tx);
  }
  return groups;
}
function TransactionHistoryPage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = reactExports.useState("All");
  const { data: transactions, isLoading } = useTransactions();
  const filtered = (transactions ?? []).filter((tx) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Deposit") return tx.kind === TxKind.deposit;
    if (activeFilter === "Withdrawal") return tx.kind === TxKind.withdrawal;
    if (activeFilter === "Bet Placed") return tx.kind === TxKind.betPlaced;
    if (activeFilter === "Bet Won") return tx.kind === TxKind.betWon;
    if (activeFilter === "Bet Lost") return tx.kind === TxKind.betLost;
    return true;
  });
  const grouped = groupByDate(filtered);
  const dateKeys = Object.keys(grouped);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-[#0a0e27] pb-24",
      "data-ocid": "transaction_history.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center justify-center px-4 py-4 bg-[#0d1535] border-b border-white/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "transaction_history.back_button",
              onClick: () => navigate({ to: "/wallet" }),
              className: "absolute left-4 p-1.5 rounded-full hover:bg-white/10 transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5 text-white" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-white font-bold text-lg", children: "Transaction history" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              "data-ocid": "transaction_history.filter_select",
              value: activeFilter,
              onChange: (e) => setActiveFilter(e.target.value),
              className: "flex-1 bg-[#111d3c] border border-white/10 text-white text-xs rounded-lg px-3 py-2 outline-none",
              children: TX_FILTERS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: f, children: f }, f))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              "data-ocid": "transaction_history.date_select",
              className: "flex-1 bg-[#111d3c] border border-white/10 text-white text-xs rounded-lg px-3 py-2 outline-none",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Choose a date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Today" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Last 7 days" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Last 30 days" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "space-y-2",
            "data-ocid": "transaction_history.loading_state",
            children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-xl" }, i))
          }
        ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex flex-col items-center justify-center py-20",
            "data-ocid": "transaction_history.empty_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#8892b0] text-sm", children: "No transactions found" })
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          dateKeys.map((dateKey) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#8892b0] text-xs font-semibold mb-2 px-1", children: dateKey }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-[#0d1535] border border-white/10 rounded-2xl overflow-hidden", children: grouped[dateKey].map((tx, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": `transaction_history.item.${idx + 1}`,
                className: "flex items-center justify-between px-4 py-3 border-b border-white/05 last:border-0 hover:bg-white/05 transition-colors",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-xs font-medium truncate", children: KIND_LABELS[tx.kind] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#3a4466] text-[10px] mt-0.5", children: formatTime(tx.createdAt) }),
                    tx.note && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#8892b0] text-[10px] mt-0.5 truncate", children: tx.note })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `text-sm font-bold ml-3 ${KIND_COLORS[tx.kind]}`,
                      children: [
                        tx.kind === TxKind.deposit || tx.kind === TxKind.betWon ? "+" : "-",
                        "₹",
                        formatAmount(tx.amount)
                      ]
                    }
                  )
                ]
              },
              String(tx.id)
            )) })
          ] }, dateKey)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-[#3a4466] text-xs py-4", children: "No more" })
        ] }) })
      ]
    }
  );
}
export {
  TransactionHistoryPage
};
