import { Toaster } from "@/components/ui/sonner";
import { Outlet, useRouterState } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { BottomNav } from "./BottomNav";
import { Header } from "./Header";

const NO_CHROME_ROUTES = ["/login", "/register"];
const NO_BOTTOM_NAV_ROUTES = ["/admin"];

export function Layout() {
  const { location } = useRouterState();
  const path = location.pathname;

  const hideChrome = NO_CHROME_ROUTES.some((r) => path.startsWith(r));
  const hideBottomNav = NO_BOTTOM_NAV_ROUTES.some((r) => path.startsWith(r));

  return (
    <div
      className="min-h-screen flex flex-col max-w-md mx-auto relative"
      style={{ backgroundColor: "#0a0e27" }}
    >
      {!hideChrome && <Header />}
      <main
        className="flex-1 overflow-y-auto"
        style={{
          paddingBottom: !hideChrome && !hideBottomNav ? "65px" : "0",
        }}
      >
        <Outlet />
      </main>
      {!hideChrome && !hideBottomNav && <BottomNav />}

      {/* Floating chat button — above bottom nav */}
      {!hideChrome && (
        <button
          type="button"
          data-ocid="floating.chat_button"
          aria-label="Live chat support"
          className="fixed z-50 flex items-center justify-center rounded-full shadow-lg transition-smooth hover:scale-110 active:scale-95"
          style={{
            bottom: !hideBottomNav ? "85px" : "24px",
            right: "16px",
            width: "48px",
            height: "48px",
            backgroundColor: "#00c9a7",
            boxShadow: "0 4px 16px rgba(0,201,167,0.45)",
          }}
        >
          <MessageCircle className="w-5 h-5 text-white" />
        </button>
      )}

      <Toaster position="top-center" richColors />
    </div>
  );
}
