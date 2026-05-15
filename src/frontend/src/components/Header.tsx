import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown, Download } from "lucide-react";
import { useAuthStore } from "../hooks/useAuthStore";

export function Header() {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  return (
    <header
      className="sticky top-0 z-40"
      style={{
        backgroundColor: "#0d1535",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        height: "56px",
      }}
    >
      <div className="flex items-center justify-between px-4 h-full">
        {/* Logo */}
        <Link to="/" data-ocid="header.logo_link">
          <span
            className="font-display font-bold italic"
            style={{
              fontSize: "22px",
              color: "#00c9a7",
              letterSpacing: "-0.3px",
            }}
          >
            Jalwa Zone
          </span>
        </Link>

        {/* Right side icons */}
        <div className="flex items-center gap-3">
          {/* Download icon */}
          <button
            type="button"
            data-ocid="header.download_button"
            aria-label="Download app"
            className="flex items-center justify-center w-8 h-8 rounded-lg transition-colors-fast hover:opacity-80"
            style={{ backgroundColor: "rgba(0,201,167,0.1)" }}
          >
            <Download className="w-4 h-4" style={{ color: "#00c9a7" }} />
          </button>

          {/* Language selector */}
          <button
            type="button"
            data-ocid="header.language_button"
            aria-label="Language selector"
            className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-medium transition-colors-fast hover:opacity-80"
            style={{
              backgroundColor: "rgba(255,255,255,0.07)",
              color: "rgba(255,255,255,0.85)",
            }}
          >
            <span className="text-sm">🇮🇳</span>
            <span>EN</span>
            <ChevronDown className="w-3 h-3 opacity-60" />
          </button>

          {/* Admin link (if admin) */}
          {user?.isAdmin && (
            <button
              type="button"
              data-ocid="header.admin_link"
              onClick={() => navigate({ to: "/admin" })}
              className="text-xs px-2 py-1 rounded font-semibold"
              style={{ backgroundColor: "#f59e0b", color: "#0a0e27" }}
            >
              Admin
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
