import { Link, useRouterState } from "@tanstack/react-router";
import { Gamepad2, Gift, Heart, User, Wallet } from "lucide-react";
import type { ElementType } from "react";

export function BottomNav() {
  const { location } = useRouterState();
  const currentPath = location.pathname;

  const isActive = (to: string) => {
    if (to === "/") return currentPath === "/";
    return currentPath.startsWith(to);
  };

  const regularItems = [
    {
      to: "/promotions",
      label: "Promotion",
      icon: Heart,
      ocid: "bottom_nav.promotion_tab",
    },
    {
      to: "/activity",
      label: "Activity",
      icon: Gift,
      ocid: "bottom_nav.activity_tab",
    },
  ];
  const rightItems = [
    {
      to: "/wallet",
      label: "Wallet",
      icon: Wallet,
      ocid: "bottom_nav.wallet_tab",
    },
    {
      to: "/account",
      label: "Account",
      icon: User,
      ocid: "bottom_nav.account_tab",
    },
  ];

  const homeActive = isActive("/");

  const NavItem = ({
    to,
    label,
    icon: Icon,
    ocid,
  }: { to: string; label: string; icon: ElementType; ocid: string }) => {
    const active = isActive(to);
    return (
      <Link
        key={to}
        to={to}
        data-ocid={ocid}
        className="flex flex-col items-center justify-center gap-0.5 flex-1 py-2 transition-colors-fast"
      >
        <Icon
          className="w-5 h-5"
          style={{ color: active ? "#00c9a7" : "rgba(255,255,255,0.38)" }}
        />
        <span
          className="text-[10px] font-medium"
          style={{ color: active ? "#00c9a7" : "rgba(255,255,255,0.38)" }}
        >
          {label}
        </span>
      </Link>
    );
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50"
      style={{
        backgroundColor: "#0d1535",
        borderTop: "1px solid rgba(255,255,255,0.07)",
        height: "65px",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.5)",
        maxWidth: "28rem",
        left: "50%",
        transform: "translateX(-50%)",
        width: "100%",
      }}
      data-ocid="bottom_nav"
    >
      <div className="flex items-center h-full">
        {/* Left items */}
        {regularItems.map((item) => (
          <NavItem key={item.to} {...item} />
        ))}

        {/* Center home button */}
        <div
          className="flex flex-col items-center justify-center flex-1"
          style={{ marginTop: "-16px" }}
        >
          <Link
            to="/"
            data-ocid="bottom_nav.home_tab"
            className="flex flex-col items-center gap-0.5"
          >
            <div
              className="flex items-center justify-center rounded-full transition-smooth"
              style={{
                width: "50px",
                height: "50px",
                backgroundColor: homeActive ? "#00c9a7" : "#00c9a7",
                boxShadow: "0 4px 16px rgba(0,201,167,0.5)",
              }}
            >
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <span
              className="text-[10px] font-medium"
              style={{
                color: homeActive ? "#00c9a7" : "rgba(255,255,255,0.5)",
              }}
            >
              Home
            </span>
          </Link>
        </div>

        {/* Right items */}
        {rightItems.map((item) => (
          <NavItem key={item.to} {...item} />
        ))}
      </div>
    </nav>
  );
}
