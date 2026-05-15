import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRegister } from "@/hooks/useBackend";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function RegisterPage() {
  const navigate = useNavigate();
  const registerMutation = useRegister();

  const [countryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!phone || !password) {
      toast.error("Phone and password are required");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (!agreed) {
      toast.error("Please agree to the Terms & Privacy Policy");
      return;
    }
    try {
      await registerMutation.mutateAsync({
        phone: `${countryCode}${phone}`,
        password,
      });
      toast.success("Account created! Please login.");
      navigate({ to: "/login" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Registration failed");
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
          Create Your Account
        </p>
      </div>

      <div className="w-full max-w-sm bg-card border border-border rounded-2xl overflow-hidden shadow-xl">
        <div className="bg-gradient-to-r from-primary/20 to-accent/10 px-6 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-primary" />
            <p className="font-display font-semibold text-sm text-foreground">
              Secure Registration
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-1.5">
            <Label
              htmlFor="reg-phone"
              className="text-xs text-muted-foreground"
            >
              Phone Number
            </Label>
            <div className="flex gap-2">
              <div className="bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-muted-foreground min-w-[64px] flex items-center">
                🇮🇳 {countryCode}
              </div>
              <Input
                id="reg-phone"
                type="tel"
                placeholder="Enter phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="flex-1 bg-secondary border-border"
                data-ocid="register.phone_input"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="reg-password"
              className="text-xs text-muted-foreground"
            >
              Password
            </Label>
            <div className="relative">
              <Input
                id="reg-password"
                type={showPw ? "text" : "password"}
                placeholder="Create password (min 6 chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-secondary border-border pr-10"
                data-ocid="register.password_input"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Toggle password"
                data-ocid="register.toggle_password"
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="reg-confirm"
              className="text-xs text-muted-foreground"
            >
              Confirm Password
            </Label>
            <div className="relative">
              <Input
                id="reg-confirm"
                type={showConfirmPw ? "text" : "password"}
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="bg-secondary border-border pr-10"
                data-ocid="register.confirm_password_input"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPw(!showConfirmPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Toggle confirm password"
                data-ocid="register.toggle_confirm_password"
              >
                {showConfirmPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {confirmPassword && password !== confirmPassword && (
              <p
                className="text-xs text-destructive-foreground"
                data-ocid="register.password_match_error"
              >
                Passwords do not match
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="invite-code"
              className="text-xs text-muted-foreground"
            >
              Invite Code{" "}
              <span className="text-muted-foreground/60">(Optional)</span>
            </Label>
            <Input
              id="invite-code"
              type="text"
              placeholder="Enter invite code"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              className="bg-secondary border-border"
              data-ocid="register.invite_code_input"
            />
          </div>

          <div className="flex items-start gap-2">
            <Checkbox
              id="reg-agree"
              checked={agreed}
              onCheckedChange={(v) => setAgreed(Boolean(v))}
              className="mt-0.5"
              data-ocid="register.agree_checkbox"
            />
            <Label
              htmlFor="reg-agree"
              className="text-xs text-muted-foreground cursor-pointer leading-relaxed"
            >
              I agree to the{" "}
              <span className="text-primary font-medium">Terms of Service</span>{" "}
              and{" "}
              <span className="text-primary font-medium">Privacy Policy</span>.
              I confirm I am 18+ years old.
            </Label>
          </div>

          <button
            type="submit"
            disabled={registerMutation.isPending}
            className="w-full py-3 bg-primary text-primary-foreground font-display font-bold rounded-xl transition-smooth hover:opacity-90 disabled:opacity-50 glow-teal text-sm"
            data-ocid="register.submit_button"
          >
            {registerMutation.isPending
              ? "Creating Account…"
              : "Create Account"}
          </button>

          <p className="text-center text-xs text-muted-foreground">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-accent font-semibold hover:underline"
              data-ocid="register.login_link"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
