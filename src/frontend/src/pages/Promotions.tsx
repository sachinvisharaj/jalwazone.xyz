import {
  BarChart2,
  ChevronRight,
  Copy,
  Download,
  Gift,
  Link2,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function PromotionsPage() {
  const [activeTab, setActiveTab] = useState<"direct" | "team">("direct");
  const [copied, setCopied] = useState(false);

  const stats = [
    { label: "Number of register", value: "0", color: "text-white" },
    { label: "Deposit number", value: "0", color: "text-[#00c9a7]" },
    { label: "Deposit amount", value: "₹0", color: "text-[#f59e0b]" },
    {
      label: "Number of people making first deposit",
      value: "0",
      color: "text-white",
    },
  ];

  const listItems = [
    {
      icon: <Gift className="w-5 h-5" />,
      label: "Partner rewards",
      right: null,
    },
    {
      icon: <Link2 className="w-5 h-5" />,
      label: "Copy invitation code",
      right: "JALWA2024",
    },
    {
      icon: <Users className="w-5 h-5" />,
      label: "Subordinate data",
      right: null,
    },
    {
      icon: <BarChart2 className="w-5 h-5" />,
      label: "Commission detail",
      right: null,
    },
  ];

  function copyCode() {
    navigator.clipboard.writeText("JALWA2024");
    setCopied(true);
    toast.success("Invitation code copied!");
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      className="min-h-screen pb-24"
      style={{ backgroundColor: "#0a0e27" }}
      data-ocid="promotions.page"
    >
      {/* Sub-header */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{
          backgroundColor: "#0d1535",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div className="w-9" />
        <h2 className="text-white font-bold text-base">Agency</h2>
        <button
          type="button"
          data-ocid="promotions.filter_button"
          className="w-9 h-9 rounded-lg flex items-center justify-center hover:opacity-80 transition-colors"
          style={{ backgroundColor: "rgba(255,255,255,0.07)" }}
        >
          <SlidersHorizontal className="w-4 h-4 text-white" />
        </button>
      </div>

      <div className="px-4 pt-4 space-y-4">
        {/* Hero commission card */}
        <div
          className="rounded-2xl p-5 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #00c9a7 0%, #0096a0 100%)",
            boxShadow: "0 4px 24px rgba(0,201,167,0.35)",
          }}
          data-ocid="promotions.hero_card"
        >
          <div
            className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10"
            style={{
              background: "radial-gradient(circle, #fff 0%, transparent 70%)",
              transform: "translate(30%, -30%)",
            }}
          />
          <p className="text-white font-bold text-5xl mb-2">0</p>
          <div
            className="inline-flex px-3 py-1 rounded-full mb-2"
            style={{ backgroundColor: "rgba(0,0,0,0.25)" }}
          >
            <span className="text-white text-xs font-medium">
              Yesterday's total commission
            </span>
          </div>
          <p className="text-white/70 text-xs">
            Upgrade the level to increase commission income
          </p>
        </div>

        {/* Tab switcher */}
        <div
          className="flex rounded-xl p-1 gap-1"
          style={{ backgroundColor: "#0d1535" }}
          data-ocid="promotions.tab_switcher"
        >
          <button
            type="button"
            data-ocid="promotions.direct_tab"
            onClick={() => setActiveTab("direct")}
            className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
            style={{
              backgroundColor:
                activeTab === "direct" ? "#00c9a7" : "transparent",
              color: activeTab === "direct" ? "#fff" : "rgba(255,255,255,0.45)",
            }}
          >
            Direct subordinates
          </button>
          <button
            type="button"
            data-ocid="promotions.team_tab"
            onClick={() => setActiveTab("team")}
            className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
            style={{
              backgroundColor: activeTab === "team" ? "#00c9a7" : "transparent",
              color: activeTab === "team" ? "#fff" : "rgba(255,255,255,0.45)",
            }}
          >
            Team subordinates
          </button>
        </div>

        {/* Stats grid */}
        <div
          className="grid grid-cols-2 gap-3"
          data-ocid="promotions.stats_grid"
        >
          {stats.map(({ label, value, color }) => (
            <div
              key={label}
              className="rounded-xl p-4 flex flex-col gap-1"
              style={{
                backgroundColor: "#0d1535",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <span className={`text-2xl font-bold ${color}`}>{value}</span>
              <span
                className="text-xs leading-tight"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Download QR button */}
        <button
          type="button"
          data-ocid="promotions.download_qr_button"
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-white transition-opacity hover:opacity-90"
          style={{
            background: "linear-gradient(135deg, #00c9a7 0%, #0096a0 100%)",
            boxShadow: "0 2px 12px rgba(0,201,167,0.3)",
          }}
        >
          <Download className="w-4 h-4" />
          Download QR Code
        </button>

        {/* Action list */}
        <div
          className="rounded-xl overflow-hidden"
          style={{
            backgroundColor: "#0d1535",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {listItems.map(({ icon, label, right }, idx) => (
            <button
              key={label}
              type="button"
              data-ocid={`promotions.list_item.${idx + 1}`}
              onClick={label === "Copy invitation code" ? copyCode : undefined}
              className="w-full flex items-center gap-3 px-4 py-4 hover:bg-white/5 transition-colors"
              style={{
                borderBottom:
                  idx < listItems.length - 1
                    ? "1px solid rgba(255,255,255,0.06)"
                    : "none",
              }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "rgba(0,201,167,0.15)" }}
              >
                <span style={{ color: "#00c9a7" }}>{icon}</span>
              </div>
              <span className="flex-1 text-left text-white text-sm font-medium">
                {label}
              </span>
              {right && (
                <span
                  className="flex items-center gap-1.5 text-xs font-mono mr-1"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                >
                  {right}
                  <Copy
                    className="w-3.5 h-3.5"
                    style={{
                      color: copied ? "#00c9a7" : "rgba(255,255,255,0.4)",
                    }}
                  />
                </span>
              )}
              <ChevronRight
                className="w-4 h-4 flex-shrink-0"
                style={{ color: "rgba(255,255,255,0.3)" }}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
