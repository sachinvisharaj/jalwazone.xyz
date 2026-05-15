import { Skeleton } from "@/components/ui/skeleton";
import { useTransactions } from "@/hooks/useBackend";
import { TxKind } from "@/types";
import type { Transaction } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { useState } from "react";

const TX_FILTERS = [
  "All",
  "Deposit",
  "Withdrawal",
  "Bet Placed",
  "Bet Won",
  "Bet Lost",
];

const KIND_LABELS: Record<TxKind, string> = {
  [TxKind.deposit]: "Account Recharge",
  [TxKind.withdrawal]: "Withdrawal Applied",
  [TxKind.betPlaced]: "Game moved out",
  [TxKind.betWon]: "Game moved in (Win)",
  [TxKind.betLost]: "Game moved out (Lost)",
  [TxKind.adminCredit]: "Admin Credit",
};

const KIND_COLORS: Record<TxKind, string> = {
  [TxKind.deposit]: "text-[#22c55e]",
  [TxKind.withdrawal]: "text-[#ef4444]",
  [TxKind.betPlaced]: "text-[#ef4444]",
  [TxKind.betWon]: "text-[#00c9a7]",
  [TxKind.betLost]: "text-[#ef4444]",
  [TxKind.adminCredit]: "text-[#22c55e]",
};

function formatAmount(n: bigint) {
  return (Number(n) / 100).toFixed(2);
}

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function groupByDate(txns: Transaction[]): Record<string, Transaction[]> {
  const groups: Record<string, Transaction[]> = {};
  for (const tx of txns) {
    const key = formatDate(tx.createdAt);
    if (!groups[key]) groups[key] = [];
    groups[key].push(tx);
  }
  return groups;
}

export function TransactionHistoryPage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("All");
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

  return (
    <div
      className="min-h-screen bg-[#0a0e27] pb-24"
      data-ocid="transaction_history.page"
    >
      {/* Header */}
      <div className="relative flex items-center justify-center px-4 py-4 bg-[#0d1535] border-b border-white/10">
        <button
          type="button"
          data-ocid="transaction_history.back_button"
          onClick={() => navigate({ to: "/wallet" })}
          className="absolute left-4 p-1.5 rounded-full hover:bg-white/10 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-white font-bold text-lg">Transaction history</h1>
      </div>

      {/* Filters */}
      <div className="px-4 py-3 flex gap-3">
        <select
          data-ocid="transaction_history.filter_select"
          value={activeFilter}
          onChange={(e) => setActiveFilter(e.target.value)}
          className="flex-1 bg-[#111d3c] border border-white/10 text-white text-xs rounded-lg px-3 py-2 outline-none"
        >
          {TX_FILTERS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
        <select
          data-ocid="transaction_history.date_select"
          className="flex-1 bg-[#111d3c] border border-white/10 text-white text-xs rounded-lg px-3 py-2 outline-none"
        >
          <option>Choose a date</option>
          <option>Today</option>
          <option>Last 7 days</option>
          <option>Last 30 days</option>
        </select>
      </div>

      {/* List */}
      <div className="px-4">
        {isLoading ? (
          <div
            className="space-y-2"
            data-ocid="transaction_history.loading_state"
          >
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-20"
            data-ocid="transaction_history.empty_state"
          >
            <p className="text-[#8892b0] text-sm">No transactions found</p>
          </div>
        ) : (
          <>
            {dateKeys.map((dateKey) => (
              <div key={dateKey} className="mb-4">
                <p className="text-[#8892b0] text-xs font-semibold mb-2 px-1">
                  {dateKey}
                </p>
                <div className="bg-[#0d1535] border border-white/10 rounded-2xl overflow-hidden">
                  {grouped[dateKey].map((tx, idx) => (
                    <div
                      key={String(tx.id)}
                      data-ocid={`transaction_history.item.${idx + 1}`}
                      className="flex items-center justify-between px-4 py-3 border-b border-white/05 last:border-0 hover:bg-white/05 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-xs font-medium truncate">
                          {KIND_LABELS[tx.kind]}
                        </p>
                        <p className="text-[#3a4466] text-[10px] mt-0.5">
                          {formatTime(tx.createdAt)}
                        </p>
                        {tx.note && (
                          <p className="text-[#8892b0] text-[10px] mt-0.5 truncate">
                            {tx.note}
                          </p>
                        )}
                      </div>
                      <span
                        className={`text-sm font-bold ml-3 ${KIND_COLORS[tx.kind]}`}
                      >
                        {tx.kind === TxKind.deposit || tx.kind === TxKind.betWon
                          ? "+"
                          : "-"}
                        ₹{formatAmount(tx.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <p className="text-center text-[#3a4466] text-xs py-4">No more</p>
          </>
        )}
      </div>
    </div>
  );
}
