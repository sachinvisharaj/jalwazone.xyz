import { useAuthStore } from "@/hooks/useAuthStore";
import { useNavigate } from "@tanstack/react-router";
import { ChevronLeft, Crown, Info } from "lucide-react";

const VIP_TIERS = [
  {
    level: 1,
    name: "VIP 1",
    expRequired: 1000,
    totalExp: 1000,
    achieved: true,
    gradient: "from-[#7c8fa6] to-[#4a5568]",
    borderColor: "border-[#7c8fa6]",
    textColor: "text-[#c0cdd8]",
    levelUpBonus: "₹28",
    monthlyBonus: "₹88",
    rebate: "0.05%",
  },
  {
    level: 2,
    name: "VIP 2",
    expRequired: 30000,
    totalExp: 30000,
    achieved: false,
    gradient: "from-[#d4a017] to-[#8b6914]",
    borderColor: "border-[#d4a017]",
    textColor: "text-[#fcd34d]",
    levelUpBonus: "₹88",
    monthlyBonus: "₹188",
    rebate: "0.10%",
  },
  {
    level: 3,
    name: "VIP 3",
    expRequired: 400000,
    totalExp: 400000,
    achieved: false,
    gradient: "from-[#e05a5a] to-[#9b2c2c]",
    borderColor: "border-[#e05a5a]",
    textColor: "text-[#fc8181]",
    levelUpBonus: "₹188",
    monthlyBonus: "₹588",
    rebate: "0.15%",
  },
  {
    level: 4,
    name: "VIP 4",
    expRequired: 4000000,
    totalExp: 4000000,
    achieved: false,
    gradient: "from-[#6b46c1] to-[#44337a]",
    borderColor: "border-[#6b46c1]",
    textColor: "text-[#b794f4]",
    levelUpBonus: "₹488",
    monthlyBonus: "₹1888",
    rebate: "0.20%",
  },
  {
    level: 5,
    name: "VIP 5",
    expRequired: 20000000,
    totalExp: 20000000,
    achieved: false,
    gradient: "from-[#2b6cb0] to-[#1a365d]",
    borderColor: "border-[#2b6cb0]",
    textColor: "text-[#63b3ed]",
    levelUpBonus: "₹1888",
    monthlyBonus: "₹5888",
    rebate: "0.25%",
  },
];

const MY_EXP = 13603;
const CURRENT_VIP = 1;

function formatExp(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return String(n);
}

export function VIPPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const username = user?.phone ?? "User";
  const initials = username.slice(-4);

  return (
    <div className="min-h-screen bg-[#0a0e27] pb-24" data-ocid="vip.page">
      {/* Header */}
      <div className="relative flex items-center justify-center px-4 py-4 bg-[#0d1535] border-b border-white/10">
        <button
          type="button"
          data-ocid="vip.back_button"
          onClick={() => navigate({ to: "/account" })}
          className="absolute left-4 p-1.5 rounded-full hover:bg-white/10 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-white font-bold text-lg">VIP</h1>
      </div>

      {/* User Section */}
      <div className="px-4 py-6 flex items-center gap-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-full bg-[#1a2855] border-2 border-[#00c9a7] flex items-center justify-center">
            <span className="text-[#00c9a7] font-bold text-xl">{initials}</span>
          </div>
          <div className="absolute -bottom-1 -right-1 bg-[#7c8fa6] rounded-full px-1.5 py-0.5 flex items-center gap-0.5">
            <Crown className="w-2.5 h-2.5 text-white" />
            <span className="text-white text-[9px] font-bold">
              VIP{CURRENT_VIP}
            </span>
          </div>
        </div>
        <div>
          <p className="text-white font-semibold text-base">{username}</p>
          <p className="text-[#8892b0] text-xs mt-0.5">Member since 2024</p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="px-4 grid grid-cols-2 gap-3 mb-4">
        <div className="bg-[#0d1535] border border-white/10 rounded-xl p-4 text-center">
          <p className="text-[#00c9a7] font-bold text-2xl">
            {MY_EXP.toLocaleString()}
          </p>
          <p className="text-[#8892b0] text-xs mt-1">My experience</p>
        </div>
        <div className="bg-[#0d1535] border border-white/10 rounded-xl p-4 text-center">
          <p className="text-white font-bold text-2xl">1</p>
          <p className="text-[#8892b0] text-xs mt-1">Payout time (days)</p>
        </div>
      </div>

      {/* Info Bar */}
      <div className="mx-4 mb-5 bg-[#111d3c] border border-white/10 rounded-full px-4 py-2.5 flex items-center gap-2">
        <Info className="w-3.5 h-3.5 text-[#8892b0] shrink-0" />
        <p className="text-[#8892b0] text-[11px] leading-tight">
          VIP level rewards are settled at 2:00 am on the 1st of every month
        </p>
      </div>

      {/* VIP Tier Cards - horizontal scroll */}
      <div className="px-4 mb-6">
        <div
          className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide"
          style={{ scrollbarWidth: "none" }}
        >
          {VIP_TIERS.map((tier) => {
            const progress = Math.min((MY_EXP / tier.expRequired) * 100, 100);
            const expLeft = Math.max(tier.expRequired - MY_EXP, 0);
            return (
              <div
                key={tier.level}
                data-ocid={`vip.tier_card.${tier.level}`}
                className={`shrink-0 w-44 bg-gradient-to-b ${tier.gradient} border ${tier.borderColor} rounded-2xl p-3.5 relative overflow-hidden`}
              >
                {/* Badge */}
                <div className="absolute top-2.5 right-2.5">
                  {tier.achieved ? (
                    <span className="bg-[#22c55e] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                      Achieved
                    </span>
                  ) : (
                    <span className="bg-[#ef4444] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                      Not open yet
                    </span>
                  )}
                </div>

                {/* Crown + Title */}
                <div className="flex items-center gap-1.5 mb-1">
                  <Crown className={`w-4 h-4 ${tier.textColor}`} />
                  <span className={`font-bold text-sm ${tier.textColor}`}>
                    {tier.name}
                  </span>
                </div>

                {/* Bet = EXP chip */}
                <div className="bg-black/30 rounded-full px-2 py-0.5 inline-flex items-center gap-1 mb-2.5">
                  <span className="text-white text-[10px]">Bet ₹1=1EXP</span>
                </div>

                {/* EXP needed */}
                {!tier.achieved && (
                  <p className="text-white/70 text-[10px] mb-1.5">
                    {formatExp(expLeft)} EXP required
                  </p>
                )}

                {/* Progress bar */}
                <div className="w-full bg-black/40 rounded-full h-1.5 mb-1">
                  <div
                    className="h-1.5 bg-[#00c9a7] rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/60 text-[10px]">
                    {MY_EXP.toLocaleString()}
                  </span>
                  <span className="text-white/60 text-[10px]">
                    {tier.expRequired.toLocaleString()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="px-4">
        <div className="bg-[#0d1535] border border-white/10 rounded-2xl overflow-hidden">
          {/* Bonus Amount Header */}
          <div className="px-4 py-3 border-b border-white/10">
            <p className="text-white font-semibold text-sm">Bonus amount</p>
          </div>

          {/* Level Up Reward */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="text-lg">🪙</span>
              <span className="text-[#8892b0] text-xs">Level up rewards</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#00c9a7] font-bold text-sm">
                {VIP_TIERS[0].levelUpBonus}
              </span>
              <div className="flex items-center gap-1">
                <span className="text-base">❤️</span>
                <span className="text-white text-xs">0</span>
              </div>
            </div>
          </div>

          {/* Monthly Reward */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="text-lg">🪙</span>
              <span className="text-[#8892b0] text-xs">Monthly reward</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#00c9a7] font-bold text-sm">
                {VIP_TIERS[0].monthlyBonus}
              </span>
              <div className="flex items-center gap-1">
                <span className="text-base">❤️</span>
                <span className="text-white text-xs">0</span>
              </div>
            </div>
          </div>

          {/* Rebate Rate */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="text-lg">📊</span>
              <span className="text-[#8892b0] text-xs">Rebate rate</span>
            </div>
            <span className="text-[#00c9a7] font-bold text-sm">
              {VIP_TIERS[0].rebate}
            </span>
          </div>

          {/* My Benefits Header */}
          <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2">
            <Crown className="w-4 h-4 text-[#f59e0b]" />
            <p className="text-white font-semibold text-sm">My benefits</p>
          </div>

          <div className="px-4 py-4">
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Safe", icon: "🔒", value: "0" },
                { label: "Upgrade", icon: "⬆️", value: "VIP1" },
                { label: "Cashback", icon: "💰", value: "0.05%" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-[#111d3c] rounded-xl p-3 text-center"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <p className="text-white text-xs font-semibold mt-1">
                    {item.value}
                  </p>
                  <p className="text-[#8892b0] text-[10px] mt-0.5">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
