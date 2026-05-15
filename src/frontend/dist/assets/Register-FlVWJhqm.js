import { c as createLucideIcon, u as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link, b as ue } from "./index-BXekjxEf.js";
import { E as EyeOff, a as Eye, C as Checkbox } from "./checkbox-B8vv9DBU.js";
import { I as Input } from "./index-CWPM-5p8.js";
import { L as Label } from "./label-BW2JXmm-.js";
import { a as useRegister } from "./useBackend-Cw47b0Ge.js";
import "./index-Dg2-qUz2.js";
import "./index-DXXH4z-V.js";
import "./index-Gr-xXv01.js";
import "./backend-OFuDyh-f.js";
import "./useWalletStore-BKbV-5K8.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode);
function RegisterPage() {
  const navigate = useNavigate();
  const registerMutation = useRegister();
  const [countryCode] = reactExports.useState("+91");
  const [phone, setPhone] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [confirmPassword, setConfirmPassword] = reactExports.useState("");
  const [inviteCode, setInviteCode] = reactExports.useState("");
  const [agreed, setAgreed] = reactExports.useState(false);
  const [showPw, setShowPw] = reactExports.useState(false);
  const [showConfirmPw, setShowConfirmPw] = reactExports.useState(false);
  async function handleSubmit(e) {
    e.preventDefault();
    if (!phone || !password) {
      ue.error("Phone and password are required");
      return;
    }
    if (password !== confirmPassword) {
      ue.error("Passwords do not match");
      return;
    }
    if (!agreed) {
      ue.error("Please agree to the Terms & Privacy Policy");
      return;
    }
    try {
      await registerMutation.mutateAsync({
        phone: `${countryCode}${phone}`,
        password
      });
      ue.success("Account created! Please login.");
      navigate({ to: "/login" });
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Registration failed");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-full flex flex-col items-center justify-center px-4 py-8 bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-3xl font-bold text-primary", children: [
        "Jalwa",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: ".Zone" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Create Your Account" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm bg-card border border-border rounded-2xl overflow-hidden shadow-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gradient-to-r from-primary/20 to-accent/10 px-6 py-4 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 18, className: "text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground", children: "Secure Registration" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "p-6 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "reg-phone",
              className: "text-xs text-muted-foreground",
              children: "Phone Number"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-muted-foreground min-w-[64px] flex items-center", children: [
              "🇮🇳 ",
              countryCode
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "reg-phone",
                type: "tel",
                placeholder: "Enter phone number",
                value: phone,
                onChange: (e) => setPhone(e.target.value),
                className: "flex-1 bg-secondary border-border",
                "data-ocid": "register.phone_input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "reg-password",
              className: "text-xs text-muted-foreground",
              children: "Password"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "reg-password",
                type: showPw ? "text" : "password",
                placeholder: "Create password (min 6 chars)",
                value: password,
                onChange: (e) => setPassword(e.target.value),
                className: "bg-secondary border-border pr-10",
                "data-ocid": "register.password_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowPw(!showPw),
                className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
                "aria-label": "Toggle password",
                "data-ocid": "register.toggle_password",
                children: showPw ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "reg-confirm",
              className: "text-xs text-muted-foreground",
              children: "Confirm Password"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "reg-confirm",
                type: showConfirmPw ? "text" : "password",
                placeholder: "Re-enter password",
                value: confirmPassword,
                onChange: (e) => setConfirmPassword(e.target.value),
                className: "bg-secondary border-border pr-10",
                "data-ocid": "register.confirm_password_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowConfirmPw(!showConfirmPw),
                className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
                "aria-label": "Toggle confirm password",
                "data-ocid": "register.toggle_confirm_password",
                children: showConfirmPw ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 })
              }
            )
          ] }),
          confirmPassword && password !== confirmPassword && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive-foreground",
              "data-ocid": "register.password_match_error",
              children: "Passwords do not match"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Label,
            {
              htmlFor: "invite-code",
              className: "text-xs text-muted-foreground",
              children: [
                "Invite Code",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/60", children: "(Optional)" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "invite-code",
              type: "text",
              placeholder: "Enter invite code",
              value: inviteCode,
              onChange: (e) => setInviteCode(e.target.value),
              className: "bg-secondary border-border",
              "data-ocid": "register.invite_code_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Checkbox,
            {
              id: "reg-agree",
              checked: agreed,
              onCheckedChange: (v) => setAgreed(Boolean(v)),
              className: "mt-0.5",
              "data-ocid": "register.agree_checkbox"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Label,
            {
              htmlFor: "reg-agree",
              className: "text-xs text-muted-foreground cursor-pointer leading-relaxed",
              children: [
                "I agree to the",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium", children: "Terms of Service" }),
                " ",
                "and",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium", children: "Privacy Policy" }),
                ". I confirm I am 18+ years old."
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "submit",
            disabled: registerMutation.isPending,
            className: "w-full py-3 bg-primary text-primary-foreground font-display font-bold rounded-xl transition-smooth hover:opacity-90 disabled:opacity-50 glow-teal text-sm",
            "data-ocid": "register.submit_button",
            children: registerMutation.isPending ? "Creating Account…" : "Create Account"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground", children: [
          "Already have an account?",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/login",
              className: "text-accent font-semibold hover:underline",
              "data-ocid": "register.login_link",
              children: "Login"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
export {
  RegisterPage
};
