import { c as createLucideIcon, u as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link, b as ue } from "./index-BXekjxEf.js";
import { E as EyeOff, a as Eye, C as Checkbox } from "./checkbox-B8vv9DBU.js";
import { I as Input } from "./index-CWPM-5p8.js";
import { L as Label } from "./label-BW2JXmm-.js";
import { u as useLogin } from "./useBackend-Cw47b0Ge.js";
import { M as Mail } from "./mail-3TZUw8nA.js";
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
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode);
function LoginPage() {
  const navigate = useNavigate();
  const loginMutation = useLogin();
  const [tab, setTab] = reactExports.useState("phone");
  const [countryCode, setCountryCode] = reactExports.useState("+91");
  const [phone, setPhone] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [showPw, setShowPw] = reactExports.useState(false);
  const [remember, setRemember] = reactExports.useState(false);
  async function handleSubmit(e) {
    e.preventDefault();
    const identifier = tab === "phone" ? `${countryCode}${phone}` : email;
    if (!identifier || !password) {
      ue.error("Please fill all fields");
      return;
    }
    try {
      await loginMutation.mutateAsync({ phone: identifier, password });
      ue.success("Welcome back!");
      navigate({ to: "/" });
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Login failed");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-full flex flex-col items-center justify-center px-4 py-8 bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-3xl font-bold text-primary", children: [
        "Jalwa",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: ".Zone" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "India's Favourite Prediction Game" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm bg-card border border-border rounded-2xl overflow-hidden shadow-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex border-b border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setTab("phone"),
            className: `flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-2 transition-colors-fast ${tab === "phone" ? "text-primary border-b-2 border-primary bg-primary/5" : "text-muted-foreground hover:text-foreground"}`,
            "data-ocid": "login.phone_tab",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 14 }),
              " Phone"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setTab("email"),
            className: `flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-2 transition-colors-fast ${tab === "email" ? "text-primary border-b-2 border-primary bg-primary/5" : "text-muted-foreground hover:text-foreground"}`,
            "data-ocid": "login.email_tab",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 14 }),
              " Email"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "p-6 space-y-5", children: [
        tab === "phone" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "phone", className: "text-xs text-muted-foreground", children: "Phone Number" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                value: countryCode,
                onChange: (e) => setCountryCode(e.target.value),
                className: "bg-secondary border border-border rounded-lg px-2 py-2 text-sm text-foreground min-w-[72px] focus:outline-none focus:ring-1 focus:ring-primary",
                "data-ocid": "login.country_select",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "+91", children: "🇮🇳 +91" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "+1", children: "🇺🇸 +1" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "+44", children: "🇬🇧 +44" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "+971", children: "🇦🇪 +971" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "+880", children: "🇧🇩 +880" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "+92", children: "🇵🇰 +92" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "phone",
                type: "tel",
                placeholder: "Enter phone number",
                value: phone,
                onChange: (e) => setPhone(e.target.value),
                className: "flex-1 bg-secondary border-border",
                "data-ocid": "login.phone_input"
              }
            )
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", className: "text-xs text-muted-foreground", children: "Email Address" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "email",
              type: "email",
              placeholder: "Enter email address",
              value: email,
              onChange: (e) => setEmail(e.target.value),
              className: "bg-secondary border-border",
              "data-ocid": "login.email_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "password", className: "text-xs text-muted-foreground", children: "Password" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "password",
                type: showPw ? "text" : "password",
                placeholder: "Enter password",
                value: password,
                onChange: (e) => setPassword(e.target.value),
                className: "bg-secondary border-border pr-10",
                "data-ocid": "login.password_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowPw(!showPw),
                className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
                "aria-label": showPw ? "Hide password" : "Show password",
                "data-ocid": "login.toggle_password",
                children: showPw ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Checkbox,
              {
                id: "remember",
                checked: remember,
                onCheckedChange: (v) => setRemember(Boolean(v)),
                "data-ocid": "login.remember_checkbox"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "remember",
                className: "text-xs text-muted-foreground cursor-pointer",
                children: "Remember me"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "text-xs text-primary hover:underline",
              "data-ocid": "login.forgot_password",
              children: "Forgot password?"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "submit",
            disabled: loginMutation.isPending,
            className: "w-full py-3 bg-primary text-primary-foreground font-display font-bold rounded-xl transition-smooth hover:opacity-90 disabled:opacity-50 glow-teal text-sm",
            "data-ocid": "login.submit_button",
            children: loginMutation.isPending ? "Logging in…" : "Login"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground", children: [
          "New to Jalwa.Zone?",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/register",
              className: "text-accent font-semibold hover:underline",
              "data-ocid": "login.register_link",
              children: "Register Now"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
export {
  LoginPage
};
