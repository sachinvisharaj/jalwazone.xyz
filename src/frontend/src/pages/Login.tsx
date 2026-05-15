import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLogin } from "@/hooks/useBackend";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type Tab = "phone" | "email";

export function LoginPage() {
  const navigate = useNavigate();
  const loginMutation = useLogin();

  const [tab, setTab] = useState<Tab>("phone");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const identifier = tab === "phone" ? `${countryCode}${phone}` : email;
    if (!identifier || !password) {
      toast.error("Please fill all fields");
      return;
    }
    try {
      await loginMutation.mutateAsync({ phone: identifier, password });
      toast.success("Welcome back!");
      navigate({ to: "/" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Login failed");
    }
  }

  return (
    <div className="min-h-full flex flex-col items-center justify-center px-4 py-8 bg-background">
      {/* Logo */}
      <div className="mb-8 text-center">
        <h1 className="font-display text-3xl font-bold text-primary">
          Jalwa<span className="text-accent">.Zone</span>
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          India's Favourite Prediction Game
        </p>
      </div>

      <div className="w-full max-w-sm bg-card border border-border rounded-2xl overflow-hidden shadow-xl">
        {/* Tab switcher */}
        <div className="flex border-b border-border">
          <button
            type="button"
            onClick={() => setTab("phone")}
            className={`flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-2 transition-colors-fast ${
              tab === "phone"
                ? "text-primary border-b-2 border-primary bg-primary/5"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-ocid="login.phone_tab"
          >
            <Phone size={14} /> Phone
          </button>
          <button
            type="button"
            onClick={() => setTab("email")}
            className={`flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-2 transition-colors-fast ${
              tab === "email"
                ? "text-primary border-b-2 border-primary bg-primary/5"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-ocid="login.email_tab"
          >
            <Mail size={14} /> Email
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {tab === "phone" ? (
            <div className="space-y-1.5">
              <Label htmlFor="phone" className="text-xs text-muted-foreground">
                Phone Number
              </Label>
              <div className="flex gap-2">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="bg-secondary border border-border rounded-lg px-2 py-2 text-sm text-foreground min-w-[72px] focus:outline-none focus:ring-1 focus:ring-primary"
                  data-ocid="login.country_select"
                >
                  <option value="+91">🇮🇳 +91</option>
                  <option value="+1">🇺🇸 +1</option>
                  <option value="+44">🇬🇧 +44</option>
                  <option value="+971">🇦🇪 +971</option>
                  <option value="+880">🇧🇩 +880</option>
                  <option value="+92">🇵🇰 +92</option>
                </select>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="flex-1 bg-secondary border-border"
                  data-ocid="login.phone_input"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs text-muted-foreground">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-secondary border-border"
                data-ocid="login.email_input"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-xs text-muted-foreground">
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPw ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-secondary border-border pr-10"
                data-ocid="login.password_input"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showPw ? "Hide password" : "Show password"}
                data-ocid="login.toggle_password"
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Checkbox
                id="remember"
                checked={remember}
                onCheckedChange={(v) => setRemember(Boolean(v))}
                data-ocid="login.remember_checkbox"
              />
              <Label
                htmlFor="remember"
                className="text-xs text-muted-foreground cursor-pointer"
              >
                Remember me
              </Label>
            </div>
            <button
              type="button"
              className="text-xs text-primary hover:underline"
              data-ocid="login.forgot_password"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="w-full py-3 bg-primary text-primary-foreground font-display font-bold rounded-xl transition-smooth hover:opacity-90 disabled:opacity-50 glow-teal text-sm"
            data-ocid="login.submit_button"
          >
            {loginMutation.isPending ? "Logging in…" : "Login"}
          </button>

          <p className="text-center text-xs text-muted-foreground">
            New to Jalwa.Zone?{" "}
            <Link
              to="/register"
              className="text-accent font-semibold hover:underline"
              data-ocid="login.register_link"
            >
              Register Now
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
