import { u as useNavigate, a as useAuthStore, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-BXekjxEf.js";
import { u as useWalletStore } from "./useWalletStore-BKbV-5K8.js";
import { m as motion } from "./proxy-8SAwQqSs.js";
const TICKER_TEXT = "Warm prompt: This platform only recharges and does not provide cash payment channel. Withdrawals can only be made to the bank card bound to a real-name verified account. ";
const PROMO_CARDS = [
  {
    id: "wheel",
    title: "Wheel of",
    title2: "Fortune",
    icon: "🎡",
    gradient: "linear-gradient(135deg, #1a1060 0%, #2d1b8e 50%, #1a1060 100%)",
    textColor: "#f59e0b",
    border: "rgba(139, 92, 246, 0.4)"
  },
  {
    id: "vip",
    title: "VIP",
    title2: "Privileges",
    icon: "💎",
    gradient: "linear-gradient(135deg, #0a2e28 0%, #0d4a3e 50%, #0a2e28 100%)",
    textColor: "#00c9a7",
    border: "rgba(0, 201, 167, 0.4)"
  }
];
const GAME_CATEGORIES = [
  { id: "lottery", label: "Lottery", icon: "🎱", bg: "#0d2052", path: null },
  { id: "mini", label: "Mini games", icon: "🏆", bg: "#0d3d1a", path: null },
  { id: "hotslots", label: "Hot Slots", icon: "❤️", bg: "#3d0d0d", path: null },
  { id: "slots", label: "Slots", icon: "7️⃣", bg: "#3d2800", path: null },
  { id: "fishing", label: "Fishing", icon: "🐟", bg: "#003d35", path: null },
  { id: "pvc", label: "PVC", icon: "🃏", bg: "#1a0d3d", path: null },
  { id: "casino", label: "Casino", icon: "🎰", bg: "#3d0d2e", path: null },
  { id: "sports", label: "Sports", icon: "🏏", bg: "#0d1a3d", path: null }
];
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
    badgeColor: "#00c9a7"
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
    badgeColor: "#f59e0b"
  }
];
const LOTTERY_GAMES = [
  {
    id: "wingo",
    title: "Win Go",
    subtitle: "Guess the Color",
    period: "30s",
    bg: "linear-gradient(135deg, #003d35 0%, #005c4f 100%)",
    path: "/wingo",
    badge: null
  },
  {
    id: "wingo1",
    title: "Win Go",
    subtitle: "1 Min",
    period: "1m",
    bg: "linear-gradient(135deg, #003d35 0%, #005c4f 100%)",
    path: "/wingo",
    badge: null
  },
  {
    id: "wingo3",
    title: "Win Go",
    subtitle: "3 Min",
    period: "3m",
    bg: "linear-gradient(135deg, #003d35 0%, #005c4f 100%)",
    path: "/wingo",
    badge: null
  },
  {
    id: "k3",
    title: "K3",
    subtitle: "Dice Game",
    period: "1m",
    bg: "linear-gradient(135deg, #2d1b8e 0%, #3d2aaa 100%)",
    path: null,
    badge: "Soon"
  }
];
const CAROUSEL_SLIDES = [
  {
    id: 1,
    title: "CHICKEN ROAD 2",
    subtitle: "New Season Launched",
    color: "#f59e0b",
    bg: "linear-gradient(135deg, #1a0d00 0%, #2d1800 60%, #1a0d00 100%)"
  },
  {
    id: 2,
    title: "WIN GO",
    subtitle: "Color Prediction Game",
    color: "#00c9a7",
    bg: "linear-gradient(135deg, #001a15 0%, #00302a 60%, #001a15 100%)"
  },
  {
    id: 3,
    title: "MEGA SLOTS",
    subtitle: "Jackpot Up to ₹1 Crore",
    color: "#ef4444",
    bg: "linear-gradient(135deg, #1a0000 0%, #2d0000 60%, #1a0000 100%)"
  }
];
function HomePage() {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated());
  const balance = useWalletStore((s) => s.balance);
  const [carouselIndex, setCarouselIndex] = reactExports.useState(0);
  const tickerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const timer = setInterval(() => {
      setCarouselIndex((i) => (i + 1) % CAROUSEL_SLIDES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);
  function handleGameNav(path) {
    if (!path) return;
    if (!isAuthenticated) {
      navigate({ to: "/login" });
      return;
    }
    navigate({ to: path });
  }
  const slide = CAROUSEL_SLIDES[carouselIndex];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-full pb-24",
      style: { backgroundColor: "#0a0e27" },
      "data-ocid": "home.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2.5 px-3 pt-3", children: PROMO_CARDS.map((card) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "flex-1 rounded-xl flex items-center gap-2.5 px-3 py-3 transition-smooth hover:opacity-90 active:scale-95",
            style: {
              background: card.gradient,
              border: `1px solid ${card.border}`,
              minHeight: 72
            },
            "data-ocid": `home.promo_${card.id}_button`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl shrink-0", children: card.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs font-bold leading-tight",
                    style: { color: card.textColor },
                    children: card.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs font-bold leading-tight",
                    style: { color: card.textColor },
                    children: card.title2
                  }
                )
              ] })
            ]
          },
          card.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pt-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative rounded-2xl overflow-hidden",
            style: { height: 160 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { duration: 0.5 },
                  className: "absolute inset-0 flex flex-col items-center justify-center",
                  style: { background: slide.bg },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute inset-0 opacity-10",
                        style: {
                          backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 1px, transparent 1px, transparent 40px)"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "font-display font-black text-3xl tracking-wider relative z-10",
                        style: {
                          color: slide.color,
                          textShadow: `0 0 30px ${slide.color}`
                        },
                        children: slide.title
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/60 mt-1 relative z-10", children: slide.subtitle }),
                    carouselIndex === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 flex items-center gap-1 relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "🐔" }) })
                  ]
                },
                slide.id
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-20", children: CAROUSEL_SLIDES.map((slide2, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setCarouselIndex(i),
                  className: "transition-all",
                  style: {
                    width: i === carouselIndex ? 18 : 6,
                    height: 6,
                    borderRadius: 3,
                    background: i === carouselIndex ? "#00c9a7" : "rgba(255,255,255,0.3)"
                  },
                  "aria-label": `Slide ${i + 1}`
                },
                slide2.id
              )) })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-3 mt-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2 px-3 py-2 rounded-full overflow-hidden",
            style: {
              background: "#111d3c",
              border: "1px solid rgba(255,255,255,0.07)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base shrink-0", style: { color: "#f59e0b" }, children: "📢" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden flex-1", ref: tickerRef, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs whitespace-nowrap",
                  style: {
                    color: "rgba(255,255,255,0.7)",
                    animation: "marquee 22s linear infinite"
                  },
                  children: TICKER_TEXT + TICKER_TEXT
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "text-xs font-semibold shrink-0 px-2.5 py-0.5 rounded-full transition-smooth hover:opacity-80",
                  style: {
                    backgroundColor: "transparent",
                    color: "#00c9a7",
                    border: "1px solid #00c9a7"
                  },
                  "data-ocid": "home.ticker_detail_button",
                  children: "Detail"
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "mx-3 mt-2.5 rounded-xl px-3 py-3 flex items-center justify-between",
            style: {
              background: "#111d3c",
              border: "1px solid rgba(255,255,255,0.07)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-2 h-2 rounded-full",
                    style: { backgroundColor: "#f59e0b" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", style: { color: "rgba(255,255,255,0.6)" }, children: "Wallet balance" }),
                isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "font-display font-bold text-sm",
                    style: { color: "#f59e0b" },
                    children: [
                      "₹",
                      Number(balance).toFixed(2)
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/login",
                    className: "text-xs font-semibold",
                    style: { color: "#00c9a7" },
                    "data-ocid": "home.login_register_link",
                    children: "Login / Register"
                  }
                )
              ] }),
              isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/wallet", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "text-xs font-bold px-3 py-1.5 rounded-lg text-white transition-smooth hover:opacity-90",
                    style: { backgroundColor: "#ef4444" },
                    "data-ocid": "home.withdraw_button",
                    children: "Withdraw"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/wallet", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "text-xs font-bold px-3 py-1.5 rounded-lg text-white transition-smooth hover:opacity-90",
                    style: { backgroundColor: "#f59e0b" },
                    "data-ocid": "home.deposit_button",
                    children: "Deposit"
                  }
                ) })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/register", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "text-xs font-bold px-3 py-1.5 rounded-lg text-white transition-smooth hover:opacity-90",
                  style: { backgroundColor: "#ef4444" },
                  "data-ocid": "home.register_button",
                  children: "Register"
                }
              ) }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 px-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "🎱" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "font-display font-bold text-sm",
                style: { color: "rgba(255,255,255,0.9)" },
                children: "Game category"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: GAME_CATEGORIES.map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.button,
            {
              type: "button",
              onClick: () => handleGameNav(cat.path),
              initial: { opacity: 0, scale: 0.9 },
              animate: { opacity: 1, scale: 1 },
              transition: { delay: i * 0.05 },
              className: "flex flex-col items-center gap-1.5 py-2.5 rounded-xl transition-smooth hover:opacity-80 active:scale-95",
              style: {
                background: "#0d1535",
                border: "1px solid rgba(255,255,255,0.07)"
              },
              "data-ocid": `home.category.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-10 h-10 rounded-xl flex items-center justify-center text-xl",
                    style: { backgroundColor: cat.bg },
                    children: cat.icon
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-[10px] font-medium leading-tight text-center",
                    style: { color: "rgba(255,255,255,0.8)" },
                    children: cat.label
                  }
                )
              ]
            },
            cat.id
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 px-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "🔥" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "font-display font-bold text-sm",
                style: { color: "rgba(255,255,255,0.9)" },
                children: "Featured Games"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: FEATURED_GAMES.map((game, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.button,
            {
              type: "button",
              onClick: () => handleGameNav(game.path),
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: i * 0.1 },
              className: "relative rounded-2xl overflow-hidden flex flex-col items-start justify-between p-4 transition-smooth hover:scale-105 active:scale-95",
              style: {
                background: game.gradient,
                border: `1px solid ${game.glowColor}`,
                height: 130,
                boxShadow: `0 0 18px ${game.glowColor}`
              },
              "data-ocid": `home.featured_game.${i + 1}`,
              "aria-label": game.title,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "absolute top-3 right-3 text-[10px] font-black px-1.5 py-0.5 rounded-full tracking-widest",
                    style: { background: game.badgeColor, color: "#000" },
                    children: game.badge
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-1", children: game.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-display font-bold text-sm leading-tight",
                      style: { color: game.accentColor },
                      children: game.title
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-[10px] leading-tight mt-0.5",
                      style: { color: "rgba(255,255,255,0.55)" },
                      children: game.subtitle
                    }
                  )
                ] })
              ]
            },
            game.id
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 px-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "🎱" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "font-display font-bold text-sm",
                style: { color: "rgba(255,255,255,0.9)" },
                children: "Lottery"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide", children: LOTTERY_GAMES.map((game, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.button,
            {
              type: "button",
              onClick: () => handleGameNav(game.path),
              initial: { opacity: 0, x: 20 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: i * 0.08 },
              className: "flex-shrink-0 rounded-xl overflow-hidden transition-smooth hover:scale-105 active:scale-95 relative",
              style: {
                width: 110,
                height: 130,
                background: game.bg,
                border: "1px solid rgba(255,255,255,0.1)"
              },
              "data-ocid": `home.lottery_game.${i + 1}`,
              "aria-label": game.title,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 p-3 flex flex-col justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-[10px] font-bold px-1.5 py-0.5 rounded",
                      style: {
                        background: "rgba(0,0,0,0.4)",
                        color: "#00c9a7"
                      },
                      children: game.period
                    }
                  ),
                  game.badge && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-[10px] font-bold px-1.5 py-0.5 rounded",
                      style: {
                        background: "rgba(245,158,11,0.9)",
                        color: "#fff"
                      },
                      children: game.badge
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl", children: "🎯" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xs text-white leading-tight", children: game.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-[10px] leading-tight",
                      style: { color: "rgba(255,255,255,0.6)" },
                      children: game.subtitle
                    }
                  )
                ] })
              ] })
            },
            game.id
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-3 mt-4 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-3 px-4 py-3 rounded-xl",
            style: {
              background: "linear-gradient(135deg, #0d3d2e 0%, #0d3d1a 100%)",
              border: "1px solid rgba(0,201,167,0.2)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "📱" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "font-display font-bold text-sm",
                    style: { color: "#00c9a7" },
                    children: "Add to Desktop"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: { color: "rgba(255,255,255,0.5)" }, children: "Quick access to Jalwa Zone anytime" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "text-xs font-bold px-3 py-1.5 rounded-lg text-white transition-smooth hover:opacity-90",
                  style: { backgroundColor: "#00c9a7" },
                  "data-ocid": "home.add_to_desktop_button",
                  children: "Add"
                }
              )
            ]
          }
        ) })
      ]
    }
  );
}
export {
  HomePage
};
