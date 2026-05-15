import { Skeleton } from "@/components/ui/skeleton";
import { useTransactions } from "@/hooks/useBackend";
import { TxKind } from "@/types";
import type { Transaction } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { AlertTriangle, ChevronLeft, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const PAYMENT_METHODS = ["All", "UPI", "ARPay", "Gpay"];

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
  return `WDL${String(id).padStart(12, "0")}`;
}

function WithdrawalCard({ tx, index }: { tx: Transaction; index: number }) {
  const orderId = generateOrderId(tx.id);
  const statuses = [
    "Completed",
    "Completed",
    "Rejected",
    "Completed",
    "Pending",
  ];
  const status = statuses[Number(tx.id) % statuses.length];
  const methods = ["UPI", "ARPay", "UPI", "Gpay", "ARPay"];
  const method = methods[Number(tx.id) % methods.length];

  return (
    <div
      className="bg-[#0d1535] border border-white/10 rounded-2xl p-4 mb-3"
      data-ocid={`withdrawal_history.item.${index}`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="bg-[#ef4444]/20 text-[#ef4444] text-xs font-bold px-2.5 py-1 rounded-full border border-[#ef4444]/30">
          Withdraw
        </span>
        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
            status === "Completed"
              ? "bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/30"
              : status === "Rejected"
                ? "bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]/30"
                : "bg-[#8892b0]/20 text-[#8892b0] border border-[#8892b0]/30"
          }`}
        >
          {status}
        </span>
      </div>

      <p className="text-[#f59e0b] font-bold text-xl mb-2">
        ₹{formatAmount(tx.amount)}
      </p>

      <div className="space-y-1.5">
        <div className="flex justify-between">
          <span className="text-[#8892b0] text-xs">Type</span>
          <span className="text-white text-xs">{method}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#8892b0] text-xs">Time</span>
          <span className="text-white text-xs">{formatTime(tx.createdAt)}</span>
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
        <div className="flex justify-between">
          <span className="text-[#8892b0] text-xs">Remarks</span>
          <span className="text-[#8892b0] text-xs">
            {status === "Rejected" ? "Insufficient details" : "—"}
          </span>
        </div>
      </div>

      {status === "Rejected" && (
        <div className="mt-3 bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-xl p-3 flex items-start gap-2">
          <AlertTriangle className="w-3.5 h-3.5 text-[#f59e0b] shrink-0 mt-0.5" />
          <p className="text-[#f59e0b] text-[10px] leading-relaxed">
            Your order was rejected. Please resubmit the order with valid
            UTR/transaction ID to complete the withdrawal.
          </p>
        </div>
      )}
    </div>
  );
}

export function WithdrawalHistoryPage() {
  const navigate = useNavigate();
  const [activeMethod, setActiveMethod] = useState("All");
  const { data: transactions, isLoading } = useTransactions();

  const withdrawals = (transactions ?? []).filter(
    (tx) => tx.kind === TxKind.withdrawal,
  );

  return (
    <div
      className="min-h-screen bg-[#0a0e27] pb-24"
      data-ocid="withdrawal_history.page"
    >
      {/* Header */}
      <div className="relative flex items-center justify-center px-4 py-4 bg-[#0d1535] border-b border-white/10">
        <button
          type="button"
          data-ocid="withdrawal_history.back_button"
          onClick={() => navigate({ to: "/wallet" })}
          className="absolute left-4 p-1.5 rounded-full hover:bg-white/10 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-white font-bold text-lg">Withdrawal history</h1>
      </div>

      {/* Payment Method Filter */}
      <div className="px-4 py-3">
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          style={{ scrollbarWidth: "none" }}
        >
          {PAYMENT_METHODS.map((method) => (
            <button
              key={method}
              type="button"
              data-ocid={`withdrawal_history.method_filter.${method.toLowerCase()}`}
              onClick={() => setActiveMethod(method)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                activeMethod === method
                  ? "bg-[#00c9a7] text-[#0a0e27]"
                  : "bg-[#111d3c] text-[#8892b0] border border-white/10 hover:border-[#00c9a7]/50"
              }`}
            >
              {method}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="px-4">
        {isLoading ? (
          <div
            className="space-y-3"
            data-ocid="withdrawal_history.loading_state"
          >
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-40 w-full rounded-2xl" />
            ))}
          </div>
        ) : withdrawals.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-20"
            data-ocid="withdrawal_history.empty_state"
          >
            <p className="text-[#8892b0] text-sm">No withdrawals found</p>
          </div>
        ) : (
          withdrawals.map((tx, i) => (
            <WithdrawalCard key={String(tx.id)} tx={tx} index={i + 1} />
          ))
        )}
      </div>
    </div>
  );
}
