import { u as useNavigate, r as reactExports, j as jsxRuntimeExports, b as ue } from "./index-BXekjxEf.js";
import { S as Skeleton } from "./skeleton-DsBWVvPd.js";
import { D as useMyDepositRequests } from "./useBackend-Cw47b0Ge.js";
import { D as DepositStatus } from "./backend.d-DlP7-a3w.js";
import { C as ChevronLeft } from "./chevron-left-D8X01Btq.js";
import { C as Copy } from "./copy-CwX9BTig.js";
import "./backend-OFuDyh-f.js";
import "./useWalletStore-BKbV-5K8.js";
const STATUS_FILTERS = ["All", "Complete", "Pending", "Rejected"];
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
  return `DEP${String(id).padStart(12, "0")}`;
}
function DepositCard({ req, index }) {
  const orderId = generateOrderId(req.id);
  const isApproved = req.status === DepositStatus.approved;
  const isPending = req.status === DepositStatus.pending;
  const isRejected = req.status === DepositStatus.rejected;
  const statusLabel = isApproved ? "Complete" : isPending ? "Pending" : "Rejected";
  const statusClass = isApproved ? "bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/30" : isPending ? "bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]/30" : "bg-[#ef4444]/20 text-[#ef4444] border border-[#ef4444]/30";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-[#0d1535] border border-white/10 rounded-2xl p-4 mb-3",
      "data-ocid": `deposit_history.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-[#22c55e]/20 text-[#22c55e] text-xs font-bold px-2.5 py-1 rounded-full border border-[#22c55e]/30", children: "Deposit" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-xs font-semibold px-2.5 py-1 rounded-full ${statusClass}`,
              children: statusLabel
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[#f59e0b] font-bold text-xl mb-2", children: [
          "₹",
          formatAmount(req.amount)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#8892b0] text-xs", children: "UTR" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-xs font-mono", children: req.utrNumber })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#8892b0] text-xs", children: "Time" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-xs", children: formatTime(req.createdAt) })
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
          isRejected && req.adminNote && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "mt-2 rounded-lg px-3 py-2",
              style: {
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.2)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[#ef4444] text-xs", children: [
                "Rejected: ",
                req.adminNote
              ] })
            }
          )
        ] })
      ]
    }
  );
}
function DepositHistoryPage() {
  const navigate = useNavigate();
  const [activeStatus, setActiveStatus] = reactExports.useState("All");
  const { data: requests = [], isLoading } = useMyDepositRequests();
  const filtered = activeStatus === "All" ? requests : requests.filter((r) => {
    if (activeStatus === "Complete")
      return r.status === DepositStatus.approved;
    if (activeStatus === "Pending")
      return r.status === DepositStatus.pending;
    if (activeStatus === "Rejected")
      return r.status === DepositStatus.rejected;
    return true;
  });
  const sorted = [...filtered].sort((a, b) => Number(b.id) - Number(a.id));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-[#0a0e27] pb-24",
      "data-ocid": "deposit_history.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center justify-center px-4 py-4 bg-[#0d1535] border-b border-white/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "deposit_history.back_button",
              onClick: () => navigate({ to: "/wallet" }),
              className: "absolute left-4 p-1.5 rounded-full hover:bg-white/10 transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5 text-white" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-white font-bold text-lg", children: "Deposit history" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-2 overflow-x-auto pb-1",
            style: { scrollbarWidth: "none" },
            children: STATUS_FILTERS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `deposit_history.status_filter.${s.toLowerCase()}`,
                onClick: () => setActiveStatus(s),
                className: `shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-colors ${activeStatus === s ? "bg-[#00c9a7] text-[#0a0e27]" : "bg-[#111d3c] text-[#8892b0] border border-white/10 hover:border-[#00c9a7]/50"}`,
                children: s
              },
              s
            ))
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "deposit_history.loading_state", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-36 w-full rounded-2xl" }, i)) }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex flex-col items-center justify-center py-20",
            "data-ocid": "deposit_history.empty_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#8892b0] text-sm", children: "No deposits found" })
          }
        ) : sorted.map((req, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(DepositCard, { req, index: i + 1 }, String(req.id))) })
      ]
    }
  );
}
export {
  DepositHistoryPage
};
