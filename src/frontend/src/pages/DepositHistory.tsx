import { Skeleton } from "@/components/ui/skeleton";
import { useMyDepositRequests } from "@/hooks/useBackend";
import { DepositStatus } from "@/types";
import type { DepositRequest } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { ChevronLeft, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const STATUS_FILTERS = ["All", "Complete", "Pending", "Rejected"];

function formatAmount(n: bigint) {
  return (Number(n) / 100).toFixed(2);
}

function formatTime(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function generateOrderId(id: bigint) {
  return `DEP${String(id).padStart(12, "0")}`;
}

function DepositCard({ req, index }: { req: DepositRequest; index: number }) {
  const orderId = generateOrderId(req.id);

  const isApproved = req.status === DepositStatus.approved;
  const isPending = req.status === DepositStatus.pending;
  const isRejected = req.status === DepositStatus.rejected;

  const statusLabel = isApproved
    ? "Complete"
    : isPending
      ? "Pending"
      : "Rejected";
  const statusClass = isApproved
    ? "bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/30"
    : isPending
      ? "bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]/30"
      : "bg-[#ef4444]/20 text-[#ef4444] border border-[#ef4444]/30";

  return (
    <div
      className="bg-[#0d1535] border border-white/10 rounded-2xl p-4 mb-3"
      data-ocid={`deposit_history.item.${index}`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="bg-[#22c55e]/20 text-[#22c55e] text-xs font-bold px-2.5 py-1 rounded-full border border-[#22c55e]/30">
          Deposit
        </span>
        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusClass}`}
        >
          {statusLabel}
        </span>
      </div>

      <p className="text-[#f59e0b] font-bold text-xl mb-2">
        ₹{formatAmount(req.amount)}
      </p>

      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <span className="text-[#8892b0] text-xs">UTR</span>
          <span className="text-white text-xs font-mono">{req.utrNumber}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#8892b0] text-xs">Time</span>
          <span className="text-white text-xs">
            {formatTime(req.createdAt)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#8892b0] text-xs">Order</span>
          <button
            type="button"
            className="flex items-center gap-1 text-white text-xs hover:text-[#00c9a7] transition-colors"
            onClick={() => {
              navigator.clipboard.writeText(orderId);
              toast.success("Order ID copied!");
            }}
          >
            {orderId}
            <Copy className="w-3 h-3" />
          </button>
        </div>
        {isRejected && req.adminNote && (
          <div
            className="mt-2 rounded-lg px-3 py-2"
            style={{
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.2)",
            }}
          >
            <p className="text-[#ef4444] text-xs">Rejected: {req.adminNote}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function DepositHistoryPage() {
  const navigate = useNavigate();
  const [activeStatus, setActiveStatus] = useState("All");
  const { data: requests = [], isLoading } = useMyDepositRequests();

  const filtered =
    activeStatus === "All"
      ? requests
      : requests.filter((r) => {
          if (activeStatus === "Complete")
            return r.status === DepositStatus.approved;
          if (activeStatus === "Pending")
            return r.status === DepositStatus.pending;
          if (activeStatus === "Rejected")
            return r.status === DepositStatus.rejected;
          return true;
        });
  const sorted = [...filtered].sort((a, b) => Number(b.id) - Number(a.id));

  return (
    <div
      className="min-h-screen bg-[#0a0e27] pb-24"
      data-ocid="deposit_history.page"
    >
      {/* Header */}
      <div className="relative flex items-center justify-center px-4 py-4 bg-[#0d1535] border-b border-white/10">
        <button
          type="button"
          data-ocid="deposit_history.back_button"
          onClick={() => navigate({ to: "/wallet" })}
          className="absolute left-4 p-1.5 rounded-full hover:bg-white/10 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-white font-bold text-lg">Deposit history</h1>
      </div>

      {/* Status Filter Tabs */}
      <div className="px-4 py-3">
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          style={{ scrollbarWidth: "none" }}
        >
          {STATUS_FILTERS.map((s) => (
            <button
              key={s}
              type="button"
              data-ocid={`deposit_history.status_filter.${s.toLowerCase()}`}
              onClick={() => setActiveStatus(s)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                activeStatus === s
                  ? "bg-[#00c9a7] text-[#0a0e27]"
                  : "bg-[#111d3c] text-[#8892b0] border border-white/10 hover:border-[#00c9a7]/50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="px-4">
        {isLoading ? (
          <div className="space-y-3" data-ocid="deposit_history.loading_state">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-36 w-full rounded-2xl" />
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-20"
            data-ocid="deposit_history.empty_state"
          >
            <p className="text-[#8892b0] text-sm">No deposits found</p>
          </div>
        ) : (
          sorted.map((req, i) => (
            <DepositCard key={String(req.id)} req={req} index={i + 1} />
          ))
        )}
      </div>
    </div>
  );
}
