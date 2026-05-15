import { useAuthStore } from "@/hooks/useAuthStore";
import { useWalletStore } from "@/hooks/useWalletStore";
import { Link, useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// Announcement ticker text
const TICKER_TEXT =
  "Warm prompt: This platform only recharges and does not provide cash payment channel. Withdrawals can only be made to the bank card bound to a real-name verified account. ";

// Promo banners data
const PROMO_CARDS = [
  {
    id: "wheel",
    title: "Wheel of",
    title2: "Fortune",
    icon: "🎡",
    gradient: "linear-gradient(135deg, #1a1060 0%, #2d1b8e 50%, #1a1060 100%)",
    textColor: "#f59e0b",
    border: "rgba(139, 92, 246, 0.4)",
  },
  {
    id: "vip",
    title: "VIP",
    title2: "Privileges",
    icon: "💎",
    gradient: "linear-gradient(135deg, #0a2e28 0%, #0d4a3e 50%, #0a2e28 100%)",
    textColor: "#00c9a7",
    border: "rgba(0, 201, 167, 0.4)",
  },
];

// Game category icons
const GAME_CATEGORIES = [
  { id: "lottery", label: "Lottery", icon: "🎱", bg: "#0d2052", path: null },
  { id: "mini", label: "Mini games", icon: "🏆", bg: "#0d3d1a", path: null },
  { id: "hotslots", label: "Hot Slots", icon: "❤️", bg: "#3d0d0d", path: null },
  { id: "slots", label: "Slots", icon: "7️⃣", bg: "#3d2800", path: null },
  { id: "fishing", label: "Fishing", icon: "🐟", bg: "#003d35", path: null },
  { id: "pvc", label: "PVC", icon: "🃏", bg: "#1a0d3d", path: null },
  { id: "casino", label: "Casino", icon: "🎰", bg: "#3d0d2e", path: null },
  { id: "sports", label: "Sports", icon: "🏏", bg: "#0d1a3d", path: null },
];

// Featured games (Aviator + Chicken Road)
const FEATURED_GAMES = [
  {
    id: "aviator",
    title: "Aviator",
    subtitle: "Cash out before crash!",
    icon: "✈️",
    path: "/aviator",
    gradient: "linear-gradient(135deg, #060c2e 0%, #0f1f5c 50%, #060c2e 100%)",
    accentColor: "#00c9a7",
    glowColor: "rgba(0,201,167,0.4)",
    badge: "LIVE",
    badgeColor: "#00c9a7",
  },
  {
    id: "chicken-road",
    title: "Chicken Road",
    subtitle: "Hop across & survive!",
    icon: "🐔",
    path: "/chicken-road",
    gradient: "linear-gradient(135deg, #1a0900 0%, #3d1800 50%, #1a0900 100%)",
    accentColor: "#f59e0b",
    glowColor: "rgba(245,158,11,0.4)",
    badge: "HOT",
    badgeColor: "#f59e0b",
  },
];

// Lottery game cards
const LOTTERY_GAMES = [
  {
    id: "wingo",
    title: "Win Go",
    subtitle: "Guess the Color",
    period: "30s",
    bg: "linear-gradient(135deg, #003d35 0%, #005c4f 100%)",
    path: "/wingo",
    badge: null,
  },
  {
    id: "wingo1",
    title: "Win Go",
    subtitle: "1 Min",
    period: "1m",
    bg: "linear-gradient(135deg, #003d35 0%, #005c4f 100%)",
    path: "/wingo",
    badge: null,
  },
  {
    id: "wingo3",
    title: "Win Go",
    subtitle: "3 Min",
    period: "3m",
    bg: "linear-gradient(135deg, #003d35 0%, #005c4f 100%)",
    path: "/wingo",
    badge: null,
  },
  {
    id: "k3",
    title: "K3",
    subtitle: "Dice Game",
    period: "1m",
    bg: "linear-gradient(135deg, #2d1b8e 0%, #3d2aaa 100%)",
    path: null,
    badge: "Soon",
  },
];

// Carousel slides
const CAROUSEL_SLIDES = [
  {
    id: 1,
    title: "CHICKEN ROAD 2",
    subtitle: "New Season Launched",
    color: "#f59e0b",
    bg: "linear-gradient(135deg, #1a0d00 0%, #2d1800 60%, #1a0d00 100%)",
  },
  {
    id: 2,
    title: "WIN GO",
    subtitle: "Color Prediction Game",
    color: "#00c9a7",
    bg: "linear-gradient(135deg, #001a15 0%, #00302a 60%, #001a15 100%)",
  },
  {
    id: 3,
    title: "MEGA SLOTS",
    subtitle: "Jackpot Up to ₹1 Crore",
    color: "#ef4444",
    bg: "linear-gradient(135deg, #1a0000 0%, #2d0000 60%, #1a0000 100%)",
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated());
  const balance = useWalletStore((s) => s.balance);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const tickerRef = useRef<HTMLDivElement>(null);

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCarouselIndex((i) => (i + 1) % CAROUSEL_SLIDES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  function handleGameNav(path: string | null) {
    if (!path) return;
    if (!isAuthenticated) {
      navigate({ to: "/login" });
      return;
    }
    navigate({ to: path as "/" });
  }

  const slide = CAROUSEL_SLIDES[carouselIndex];

  return (
    <div
      className="min-h-full pb-24"
      style={{ backgroundColor: "#0a0e27" }}
      data-ocid="home.page"
    >
      {/* ── 2 Promo mini-cards ── */}
      <div className="flex gap-2.5 px-3 pt-3">
        {PROMO_CARDS.map((card) => (
          <button
            key={card.id}
            type="button"
            className="flex-1 rounded-xl flex items-center gap-2.5 px-3 py-3 transition-smooth hover:opacity-90 active:scale-95"
            style={{
              background: card.gradient,
              border: `1px solid ${card.border}`,
              minHeight: 72,
            }}
            data-ocid={`home.promo_${card.id}_button`}
          >
            <span className="text-3xl shrink-0">{card.icon}</span>
            <div className="text-left">
              <p
                className="text-xs font-bold leading-tight"
                style={{ color: card.textColor }}
              >
                {card.title}
              </p>
              <p
                className="text-xs font-bold leading-tight"
                style={{ color: card.textColor }}
              >
                {card.title2}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* ── Main Banner Carousel ── */}
      <div className="px-3 pt-2.5">
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{ height: 160 }}
        >
          <motion.div
            key={slide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 flex flex-col items-center justify-center"
            style={{ background: slide.bg }}
          >
            {/* decorative grid */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 1px, transparent 1px, transparent 40px)",
              }}
            />
            <p
              className="font-display font-black text-3xl tracking-wider relative z-10"
              style={{
                color: slide.color,
                textShadow: `0 0 30px ${slide.color}`,
              }}
            >
              {slide.title}
            </p>
            <p className="text-xs text-white/60 mt-1 relative z-10">
              {slide.subtitle}
            </p>
            {carouselIndex === 0 && (
              <div className="mt-3 flex items-center gap-1 relative z-10">
                <span className="text-2xl">🐔</span>
              </div>
            )}
          </motion.div>
          {/* Dot indicators */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-20">
            {CAROUSEL_SLIDES.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCarouselIndex(i)}
                className="transition-all"
                style={{
                  width: i === carouselIndex ? 18 : 6,
                  height: 6,
                  borderRadius: 3,
                  background:
                    i === carouselIndex ? "#00c9a7" : "rgba(255,255,255,0.3)",
                }}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Announcement Ticker ── */}
      <div className="mx-3 mt-2.5">
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-full overflow-hidden"
          style={{
            background: "#111d3c",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <span className="text-base shrink-0" style={{ color: "#f59e0b" }}>
            📢
          </span>
          <div className="overflow-hidden flex-1" ref={tickerRef}>
            <p
              className="text-xs whitespace-nowrap"
              style={{
                color: "rgba(255,255,255,0.7)",
                animation: "marquee 22s linear infinite",
              }}
            >
              {TICKER_TEXT + TICKER_TEXT}
            </p>
          </div>
          <button
            type="button"
            className="text-xs font-semibold shrink-0 px-2.5 py-0.5 rounded-full transition-smooth hover:opacity-80"
            style={{
              backgroundColor: "transparent",
              color: "#00c9a7",
              border: "1px solid #00c9a7",
            }}
            data-ocid="home.ticker_detail_button"
          >
            Detail
          </button>
        </div>
      </div>

      {/* ── Wallet Balance Row ── */}
      <div
        className="mx-3 mt-2.5 rounded-xl px-3 py-3 flex items-center justify-between"
        style={{
          background: "#111d3c",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: "#f59e0b" }}
          />
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>
            Wallet balance
          </span>
          {isAuthenticated ? (
            <span
              className="font-display font-bold text-sm"
              style={{ color: "#f59e0b" }}
            >
              ₹{Number(balance).toFixed(2)}
            </span>
          ) : (
            <Link
              to="/login"
              className="text-xs font-semibold"
              style={{ color: "#00c9a7" }}
              data-ocid="home.login_register_link"
            >
              Login / Register
            </Link>
          )}
        </div>
        {isAuthenticated ? (
          <div className="flex gap-2">
            <Link to="/wallet">
              <button
                type="button"
                className="text-xs font-bold px-3 py-1.5 rounded-lg text-white transition-smooth hover:opacity-90"
                style={{ backgroundColor: "#ef4444" }}
                data-ocid="home.withdraw_button"
              >
                Withdraw
              </button>
            </Link>
            <Link to="/wallet">
              <button
                type="button"
                className="text-xs font-bold px-3 py-1.5 rounded-lg text-white transition-smooth hover:opacity-90"
                style={{ backgroundColor: "#f59e0b" }}
                data-ocid="home.deposit_button"
              >
                Deposit
              </button>
            </Link>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link to="/register">
              <button
                type="button"
                className="text-xs font-bold px-3 py-1.5 rounded-lg text-white transition-smooth hover:opacity-90"
                style={{ backgroundColor: "#ef4444" }}
                data-ocid="home.register_button"
              >
                Register
              </button>
            </Link>
          </div>
        )}
      </div>

      {/* ── Game Category Section ── */}
      <div className="mt-3 px-3">
        <div className="flex items-center gap-2 mb-2.5">
          <span className="text-base">🎱</span>
          <h2
            className="font-display font-bold text-sm"
            style={{ color: "rgba(255,255,255,0.9)" }}
          >
            Game category
          </h2>
        </div>
        {/* 2-row × 4-col icon grid */}
        <div className="grid grid-cols-4 gap-2">
          {GAME_CATEGORIES.map((cat, i) => (
            <motion.button
              key={cat.id}
              type="button"
              onClick={() => handleGameNav(cat.path)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="flex flex-col items-center gap-1.5 py-2.5 rounded-xl transition-smooth hover:opacity-80 active:scale-95"
              style={{
                background: "#0d1535",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
              data-ocid={`home.category.${i + 1}`}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                style={{ backgroundColor: cat.bg }}
              >
                {cat.icon}
              </div>
              <p
                className="text-[10px] font-medium leading-tight text-center"
                style={{ color: "rgba(255,255,255,0.8)" }}
              >
                {cat.label}
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* ── Featured Games Section ── */}
      <div className="mt-4 px-3">
        <div className="flex items-center gap-2 mb-2.5">
          <span className="text-base">🔥</span>
          <h2
            className="font-display font-bold text-sm"
            style={{ color: "rgba(255,255,255,0.9)" }}
          >
            Featured Games
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {FEATURED_GAMES.map((game, i) => (
            <motion.button
              key={game.id}
              type="button"
              onClick={() => handleGameNav(game.path)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-2xl overflow-hidden flex flex-col items-start justify-between p-4 transition-smooth hover:scale-105 active:scale-95"
              style={{
                background: game.gradient,
                border: `1px solid ${game.glowColor}`,
                height: 130,
                boxShadow: `0 0 18px ${game.glowColor}`,
              }}
              data-ocid={`home.featured_game.${i + 1}`}
              aria-label={game.title}
            >
              {/* Badge */}
              <span
                className="absolute top-3 right-3 text-[10px] font-black px-1.5 py-0.5 rounded-full tracking-widest"
                style={{ background: game.badgeColor, color: "#000" }}
              >
                {game.badge}
              </span>
              {/* Icon */}
              <div className="text-4xl mb-1">{game.icon}</div>
              {/* Text */}
              <div className="text-left">
                <p
                  className="font-display font-bold text-sm leading-tight"
                  style={{ color: game.accentColor }}
                >
                  {game.title}
                </p>
                <p
                  className="text-[10px] leading-tight mt-0.5"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                >
                  {game.subtitle}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* ── Lottery Section ── */}
      <div className="mt-4 px-3">
        <div className="flex items-center gap-2 mb-2.5">
          <span className="text-base">🎱</span>
          <h2
            className="font-display font-bold text-sm"
            style={{ color: "rgba(255,255,255,0.9)" }}
          >
            Lottery
          </h2>
        </div>
        {/* Horizontal scroll game cards */}
        <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide">
          {LOTTERY_GAMES.map((game, i) => (
            <motion.button
              key={game.id}
              type="button"
              onClick={() => handleGameNav(game.path)}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex-shrink-0 rounded-xl overflow-hidden transition-smooth hover:scale-105 active:scale-95 relative"
              style={{
                width: 110,
                height: 130,
                background: game.bg,
                border: "1px solid rgba(255,255,255,0.1)",
              }}
              data-ocid={`home.lottery_game.${i + 1}`}
              aria-label={game.title}
            >
              <div className="absolute inset-0 p-3 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                    style={{
                      background: "rgba(0,0,0,0.4)",
                      color: "#00c9a7",
                    }}
                  >
                    {game.period}
                  </span>
                  {game.badge && (
                    <span
                      className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                      style={{
                        background: "rgba(245,158,11,0.9)",
                        color: "#fff",
                      }}
                    >
                      {game.badge}
                    </span>
                  )}
                </div>
                <div className="text-center py-2">
                  <div className="text-3xl">🎯</div>
                </div>
                <div>
                  <p className="font-display font-bold text-xs text-white leading-tight">
                    {game.title}
                  </p>
                  <p
                    className="text-[10px] leading-tight"
                    style={{ color: "rgba(255,255,255,0.6)" }}
                  >
                    {game.subtitle}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* ── Add to Desktop Banner ── */}
      <div className="mx-3 mt-4 mb-2">
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-xl"
          style={{
            background: "linear-gradient(135deg, #0d3d2e 0%, #0d3d1a 100%)",
            border: "1px solid rgba(0,201,167,0.2)",
          }}
        >
          <span className="text-2xl">📱</span>
          <div className="flex-1">
            <p
              className="font-display font-bold text-sm"
              style={{ color: "#00c9a7" }}
            >
              Add to Desktop
            </p>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
              Quick access to Jalwa Zone anytime
            </p>
          </div>
          <button
            type="button"
            className="text-xs font-bold px-3 py-1.5 rounded-lg text-white transition-smooth hover:opacity-90"
            style={{ backgroundColor: "#00c9a7" }}
            data-ocid="home.add_to_desktop_button"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
