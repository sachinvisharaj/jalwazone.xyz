import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, W as Wallet, b as ue } from "./index-BXekjxEf.js";
import { B as Button } from "./button-CZ7u37to.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-QxfSenfr.js";
import { I as Input } from "./index-CWPM-5p8.js";
import { L as Label } from "./label-BW2JXmm-.js";
import { g as useBalance, i as useDepositSettings, m as useGetPaymentQR, n as useSubmitDepositRequest, k as useWithdrawalSettings, l as useWithdraw } from "./useBackend-Cw47b0Ge.js";
import { u as useWalletStore } from "./useWalletStore-BKbV-5K8.js";
import { R as RefreshCw } from "./refresh-cw-DCXZ3Xo4.js";
import { C as CreditCard } from "./credit-card-CuyIy0s6.js";
import { H as History } from "./history-CJROepT6.js";
import { Q as QrCode, C as ClipboardCopy } from "./qr-code-C37H-a_r.js";
import "./backend-OFuDyh-f.js";
import "./index-Dg2-qUz2.js";
import "./index-CQ4J3yCX.js";
import "./index-Gr-xXv01.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode);
function formatBalance(n) {
  return (Number(n) / 100).toFixed(2);
}
function ProgressRing({
  percent,
  color,
  size = 110,
  strokeWidth = 8
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - percent / 100 * circumference;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      width: size,
      height: size,
      style: { transform: "rotate(-90deg)" },
      role: "img",
      "aria-label": "Progress ring",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: size / 2,
            cy: size / 2,
            r: radius,
            fill: "none",
            stroke: "rgba(255,255,255,0.08)",
            strokeWidth
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: size / 2,
            cy: size / 2,
            r: radius,
            fill: "none",
            stroke: color,
            strokeWidth,
            strokeDasharray: circumference,
            strokeDashoffset: offset,
            strokeLinecap: "round"
          }
        )
      ]
    }
  );
}
function QRDisplay({ qrData }) {
  const isImage = qrData.startsWith("data:");
  if (!qrData) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "rounded-xl p-4 text-center text-sm",
        style: {
          background: "rgba(239,68,68,0.1)",
          color: "#ef4444",
          border: "1px solid rgba(239,68,68,0.2)"
        },
        children: "Payment QR not configured. Contact support."
      }
    );
  }
  if (isImage) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: qrData,
        alt: "Payment QR Code",
        className: "w-48 h-48 rounded-xl object-contain",
        style: { background: "white", padding: "8px" }
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-14 h-14 rounded-full flex items-center justify-center",
        style: {
          background: "rgba(0,201,167,0.15)",
          border: "1px solid rgba(0,201,167,0.3)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "w-7 h-7", style: { color: "#00c9a7" } })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: { color: "rgba(255,255,255,0.5)" }, children: "UPI ID" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2 px-4 py-2.5 rounded-xl",
        style: {
          background: "rgba(0,201,167,0.08)",
          border: "1px solid rgba(0,201,167,0.25)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-base font-bold font-mono",
              style: { color: "#00c9a7" },
              children: qrData
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                navigator.clipboard.writeText(qrData);
                ue.success("UPI ID copied!");
              },
              className: "p-1 rounded hover:bg-white/10 transition-colors",
              "aria-label": "Copy UPI ID",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                ClipboardCopy,
                {
                  className: "w-4 h-4",
                  style: { color: "rgba(255,255,255,0.6)" }
                }
              )
            }
          )
        ]
      }
    )
  ] });
}
function DepositModal({
  open,
  onClose
}) {
  const [step, setStep] = reactExports.useState(1);
  const [amount, setAmount] = reactExports.useState("");
  const [utr, setUtr] = reactExports.useState("");
  const [success, setSuccess] = reactExports.useState(false);
  const { data: settings } = useDepositSettings();
  const { data: qrData = "" } = useGetPaymentQR();
  const submitRequest = useSubmitDepositRequest();
  const minAmt = settings ? Number(settings.minAmount) / 100 : 100;
  const maxAmt = settings ? Number(settings.maxAmount) / 100 : 5e4;
  const enabled = (settings == null ? void 0 : settings.enabled) ?? true;
  function handleClose() {
    setStep(1);
    setAmount("");
    setUtr("");
    setSuccess(false);
    onClose();
  }
  function handleProceed() {
    const num = Number.parseFloat(amount);
    if (Number.isNaN(num) || num <= 0) {
      ue.error("Enter a valid amount");
      return;
    }
    if (!enabled) {
      ue.error("Deposits are currently disabled");
      return;
    }
    if (num < minAmt) {
      ue.error(`Minimum deposit: ₹${minAmt}`);
      return;
    }
    if (num > maxAmt) {
      ue.error(`Maximum deposit: ₹${maxAmt}`);
      return;
    }
    setStep(2);
  }
  async function handleSubmitUTR() {
    if (utr.length < 6) {
      ue.error("UTR must be at least 6 characters");
      return;
    }
    try {
      const amountPaise = BigInt(Math.round(Number.parseFloat(amount) * 100));
      await submitRequest.mutateAsync({ amount: amountPaise, utrNumber: utr });
      setSuccess(true);
      setTimeout(() => {
        handleClose();
      }, 3e3);
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Submission failed");
    }
  }
  const STEPS = [
    { n: 1, label: "Amount" },
    { n: 2, label: "Payment" },
    { n: 3, label: "Confirm" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: handleClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-sm mx-auto",
      style: {
        backgroundColor: "#0d1535",
        border: "1px solid rgba(255,255,255,0.1)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-foreground font-display", children: "Deposit Funds" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 mb-1", children: STEPS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold",
                style: {
                  background: step >= s.n ? "#00c9a7" : "rgba(255,255,255,0.08)",
                  color: step >= s.n ? "#0a0e27" : "rgba(255,255,255,0.4)"
                },
                children: s.n
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-xs",
                style: {
                  color: step >= s.n ? "#00c9a7" : "rgba(255,255,255,0.4)"
                },
                children: s.label
              }
            )
          ] }),
          i < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex-1 h-px",
              style: {
                background: step > s.n ? "#00c9a7" : "rgba(255,255,255,0.1)"
              }
            }
          )
        ] }, s.n)) }),
        step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          !enabled && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-destructive/10 border border-destructive/30 rounded-lg p-3 text-sm text-destructive-foreground", children: "Deposits are currently disabled by admin." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground text-sm", children: "Amount (₹)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                "data-ocid": "deposit.input",
                type: "number",
                placeholder: `Min ₹${minAmt} · Max ₹${maxAmt}`,
                value: amount,
                onChange: (e) => setAmount(e.target.value),
                className: "bg-background border-border",
                disabled: !enabled
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Min: ₹",
              minAmt,
              " · Max: ₹",
              maxAmt
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: [500, 1e3, 2e3, 5e3].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setAmount(String(v)),
              className: "py-1.5 rounded-lg text-xs font-medium transition-colors hover:opacity-90",
              style: {
                backgroundColor: amount === String(v) ? "rgba(0,201,167,0.3)" : "rgba(0,201,167,0.12)",
                color: "#00c9a7",
                border: `1px solid ${amount === String(v) ? "rgba(0,201,167,0.6)" : "rgba(0,201,167,0.25)"}`
              },
              children: [
                "₹",
                v
              ]
            },
            v
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": "deposit.proceed_button",
              type: "button",
              className: "w-full font-display font-semibold",
              style: {
                background: "linear-gradient(135deg, #00c9a7, #00a885)",
                color: "#fff"
              },
              onClick: handleProceed,
              disabled: !enabled || !amount,
              children: "Proceed to Payment"
            }
          )
        ] }),
        step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(QRDisplay, { qrData }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl p-3 space-y-2",
              style: {
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs font-semibold",
                    style: { color: "rgba(255,255,255,0.7)" },
                    children: "Payment Steps:"
                  }
                ),
                [
                  "Open your UPI app (GPay, PhonePe, Paytm, etc.)",
                  "Scan the QR code or enter the UPI ID shown above",
                  `Enter the exact amount: ₹${amount}`,
                  "Complete the payment and note the UTR/Transaction ID"
                ].map((step2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold mt-0.5",
                      style: {
                        background: "rgba(0,201,167,0.2)",
                        color: "#00c9a7"
                      },
                      children: [
                        "Open your UPI app (GPay, PhonePe, Paytm, etc.)",
                        "Scan the QR code or enter the UPI ID shown above",
                        `Enter the exact amount: ₹${amount}`,
                        "Complete the payment and note the UTR/Transaction ID"
                      ].indexOf(step2) + 1
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-xs",
                      style: { color: "rgba(255,255,255,0.65)" },
                      children: step2
                    }
                  )
                ] }, step2))
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                className: "flex-1 border-border text-muted-foreground text-sm h-9",
                onClick: () => setStep(1),
                children: "Back"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                "data-ocid": "deposit.paid_button",
                type: "button",
                className: "flex-1 font-semibold text-sm h-9",
                style: {
                  background: "linear-gradient(135deg, #00c9a7, #00a885)",
                  color: "#fff"
                },
                onClick: () => setStep(3),
                disabled: !qrData,
                children: "I have paid → Enter UTR"
              }
            )
          ] })
        ] }),
        step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: success ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center gap-3 py-4",
            "data-ocid": "deposit.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CircleCheckBig,
                {
                  className: "w-12 h-12",
                  style: { color: "#00c9a7" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-center text-sm font-semibold",
                  style: { color: "#00c9a7" },
                  children: "Request submitted!"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-center text-xs",
                  style: { color: "rgba(255,255,255,0.6)" },
                  children: "Admin will verify within 24 hours. Closing…"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl p-3 text-center",
              style: {
                background: "rgba(0,201,167,0.08)",
                border: "1px solid rgba(0,201,167,0.2)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs",
                    style: { color: "rgba(255,255,255,0.55)" },
                    children: "You paid"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "text-2xl font-bold font-display",
                    style: { color: "#00c9a7" },
                    children: [
                      "₹",
                      amount
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground text-sm", children: "Enter UTR / Transaction ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                "data-ocid": "deposit.utr_input",
                type: "text",
                placeholder: "e.g. 123456789012",
                value: utr,
                onChange: (e) => setUtr(e.target.value),
                className: "bg-background border-border font-mono"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Minimum 6 characters" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                className: "flex-1 border-border text-muted-foreground text-sm h-9",
                onClick: () => setStep(2),
                children: "Back"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                "data-ocid": "deposit.submit_button",
                type: "button",
                className: "flex-1 font-semibold text-sm h-9",
                style: {
                  background: "linear-gradient(135deg, #00c9a7, #00a885)",
                  color: "#fff"
                },
                onClick: handleSubmitUTR,
                disabled: submitRequest.isPending || utr.length < 6,
                children: submitRequest.isPending ? "Submitting…" : "Submit Deposit Request"
              }
            )
          ] }),
          submitRequest.isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "deposit.error_state",
              children: submitRequest.error instanceof Error ? submitRequest.error.message : "Submission failed"
            }
          )
        ] }) })
      ]
    }
  ) });
}
function WithdrawModal({
  open,
  onClose
}) {
  const [amount, setAmount] = reactExports.useState("");
  const { data: settings } = useWithdrawalSettings();
  const balance = useWalletStore((s) => s.balance);
  const setBalance = useWalletStore((s) => s.setBalance);
  const withdraw = useWithdraw();
  const minAmt = settings ? Number(settings.minAmount) / 100 : 500;
  const maxAmt = settings ? Number(settings.maxAmount) / 100 : 2e4;
  const enabled = (settings == null ? void 0 : settings.enabled) ?? true;
  async function handleWithdraw() {
    const num = Number.parseFloat(amount);
    if (Number.isNaN(num) || num <= 0) {
      ue.error("Enter a valid amount");
      return;
    }
    if (!enabled) {
      ue.error("Withdrawals are currently disabled");
      return;
    }
    if (num < minAmt) {
      ue.error(`Minimum withdrawal: ₹${minAmt}`);
      return;
    }
    if (num > maxAmt) {
      ue.error(`Maximum withdrawal: ₹${maxAmt}`);
      return;
    }
    if (BigInt(Math.round(num * 100)) > balance) {
      ue.error("Insufficient balance");
      return;
    }
    try {
      const newBal = await withdraw.mutateAsync(BigInt(Math.round(num * 100)));
      setBalance(newBal);
      ue.success(`₹${num.toFixed(2)} withdrawal requested!`);
      setAmount("");
      onClose();
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Withdrawal failed");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-sm mx-auto",
      style: {
        backgroundColor: "#0d1535",
        border: "1px solid rgba(255,255,255,0.1)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-foreground font-display", children: "Withdraw Funds" }) }),
        !enabled && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-destructive/10 border border-destructive/30 rounded-lg p-3 text-sm text-destructive-foreground", children: "Withdrawals are currently disabled by admin." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground text-sm", children: "Amount (₹)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                "data-ocid": "withdraw.input",
                type: "number",
                placeholder: `Min ₹${minAmt} · Max ₹${maxAmt}`,
                value: amount,
                onChange: (e) => setAmount(e.target.value),
                className: "bg-background border-border",
                disabled: !enabled
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Available: ₹",
              formatBalance(balance),
              " · Min: ₹",
              minAmt,
              " · Max: ₹",
              maxAmt
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": "withdraw.submit_button",
              type: "button",
              className: "w-full font-display font-semibold",
              style: {
                background: "#ef4444",
                color: "#fff"
              },
              onClick: handleWithdraw,
              disabled: withdraw.isPending || !enabled,
              children: withdraw.isPending ? "Processing…" : "Withdraw Now"
            }
          )
        ] })
      ]
    }
  ) });
}
const GAME_WALLETS = [
  { name: "ARGame", amount: "0.00", highlight: false },
  { name: "Lottery", amount: "0.36", highlight: true },
  { name: "Wickets9", amount: "0.00", highlight: false },
  { name: "Casino", amount: "0.00", highlight: false }
];
function WalletPage() {
  const balance = useWalletStore((s) => s.balance);
  const [depositOpen, setDepositOpen] = reactExports.useState(false);
  const [withdrawOpen, setWithdrawOpen] = reactExports.useState(false);
  useBalance();
  const balanceStr = formatBalance(balance);
  const mainWalletPercent = balance > 0n ? 100 : 0;
  const actionButtons = [
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-6 h-6", style: { color: "#f59e0b" } }),
      label: "Deposit",
      bg: "rgba(245,158,11,0.15)",
      border: "rgba(245,158,11,0.25)",
      action: () => setDepositOpen(true),
      ocid: "wallet.deposit_button"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-6 h-6", style: { color: "#3b82f6" } }),
      label: "Withdraw",
      bg: "rgba(59,130,246,0.15)",
      border: "rgba(59,130,246,0.25)",
      action: () => setWithdrawOpen(true),
      ocid: "wallet.withdraw_button"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-6 h-6", style: { color: "#ec4899" } }),
      label: "Deposit history",
      bg: "rgba(236,72,153,0.15)",
      border: "rgba(236,72,153,0.25)",
      action: () => {
        window.location.href = "/deposit-history";
      },
      ocid: "wallet.deposit_history_button"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "w-6 h-6", style: { color: "#00c9a7" } }),
      label: "Withdrawal history",
      bg: "rgba(0,201,167,0.15)",
      border: "rgba(0,201,167,0.25)",
      action: () => {
        window.location.href = "/withdrawal-history";
      },
      ocid: "wallet.withdraw_history_button"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen pb-24",
      style: { backgroundColor: "#0a0e27" },
      "data-ocid": "wallet.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center px-4 py-4 sticky top-0 z-10",
            style: {
              backgroundColor: "#0d1535",
              borderBottom: "1px solid rgba(255,255,255,0.07)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "wallet.back_button",
                  className: "w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors-fast",
                  onClick: () => window.history.back(),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5 text-foreground" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "flex-1 text-center text-white font-semibold text-base", children: "Wallet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center pt-8 pb-6 px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-16 h-16 rounded-full flex items-center justify-center mb-3",
              style: {
                background: "linear-gradient(135deg, #00c9a7, #0d8f79)",
                boxShadow: "0 0 24px rgba(0,201,167,0.4)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-8 h-8 text-white" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-3xl font-bold text-white font-display", children: [
            "₹",
            balanceStr
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", style: { color: "rgba(255,255,255,0.5)" }, children: "Total balance" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 px-4 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl px-4 py-3",
              style: {
                backgroundColor: "#0d1535",
                border: "1px solid rgba(255,255,255,0.07)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs mb-0.5",
                    style: { color: "rgba(255,255,255,0.5)" },
                    children: "Total amount"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-bold text-base", children: "942" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl px-4 py-3",
              style: {
                backgroundColor: "#0d1535",
                border: "1px solid rgba(255,255,255,0.07)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs mb-0.5",
                    style: { color: "rgba(255,255,255,0.5)" },
                    children: "Total deposit amount"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-bold text-base", children: "1800" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 px-4 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center py-5 rounded-xl",
              style: {
                backgroundColor: "#0d1535",
                border: "1px solid rgba(255,255,255,0.07)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ProgressRing,
                    {
                      percent: mainWalletPercent,
                      color: "#00c9a7",
                      size: 110,
                      strokeWidth: 8
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex flex-col items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    RefreshCw,
                    {
                      className: "w-4 h-4 mb-1",
                      style: { color: "#00c9a7" }
                    }
                  ) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs mt-2",
                    style: { color: "rgba(255,255,255,0.5)" },
                    children: "Main wallet"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white font-bold text-sm mt-0.5", children: [
                  "₹",
                  balanceStr
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center py-5 rounded-xl",
              style: {
                backgroundColor: "#0d1535",
                border: "1px solid rgba(255,255,255,0.07)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ProgressRing,
                    {
                      percent: 0,
                      color: "rgba(255,255,255,0.15)",
                      size: 110,
                      strokeWidth: 8
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex flex-col items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    RefreshCw,
                    {
                      className: "w-4 h-4",
                      style: { color: "rgba(255,255,255,0.3)" }
                    }
                  ) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs mt-2",
                    style: { color: "rgba(255,255,255,0.5)" },
                    children: "3rd party wallet"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "font-bold text-sm mt-0.5",
                    style: { color: "rgba(255,255,255,0.4)" },
                    children: "₹0.00"
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": "wallet.transfer_button",
            className: "w-full py-3 rounded-full font-semibold text-white text-sm transition-smooth hover:opacity-90",
            style: {
              background: "linear-gradient(135deg, #00c9a7 0%, #00a885 100%)",
              boxShadow: "0 4px 20px rgba(0,201,167,0.3)"
            },
            children: "Main wallet transfer"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-3 px-4 mb-6", children: actionButtons.map(({ icon, label, bg, border, action, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": ocid,
            onClick: action,
            className: "flex flex-col items-center gap-2 py-4 rounded-xl transition-smooth hover:opacity-80",
            style: {
              backgroundColor: "#0d1535",
              border: `1px solid ${border}`
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-10 h-10 rounded-full flex items-center justify-center",
                  style: { backgroundColor: bg },
                  children: icon
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-xs text-center leading-tight",
                  style: { color: "rgba(255,255,255,0.8)" },
                  children: label
                }
              )
            ]
          },
          label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm mb-3", children: "Game wallet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 overflow-x-auto pb-2", children: GAME_WALLETS.map((gw) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex-shrink-0 flex flex-col items-center py-4 px-5 rounded-xl min-w-[90px]",
              style: {
                backgroundColor: gw.highlight ? "rgba(0,201,167,0.12)" : "#0d1535",
                border: gw.highlight ? "1px solid rgba(0,201,167,0.4)" : "1px solid rgba(255,255,255,0.07)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-sm font-semibold mb-1",
                    style: {
                      color: gw.highlight ? "#00c9a7" : "rgba(255,255,255,0.7)"
                    },
                    children: gw.name
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "text-base font-bold",
                    style: { color: gw.highlight ? "#00c9a7" : "white" },
                    children: [
                      "₹",
                      gw.amount
                    ]
                  }
                )
              ]
            },
            gw.name
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DepositModal, { open: depositOpen, onClose: () => setDepositOpen(false) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          WithdrawModal,
          {
            open: withdrawOpen,
            onClose: () => setWithdrawOpen(false)
          }
        )
      ]
    }
  );
}
export {
  WalletPage
};
