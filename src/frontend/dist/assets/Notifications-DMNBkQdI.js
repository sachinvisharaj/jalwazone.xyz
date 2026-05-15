import { c as createLucideIcon, u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-BXekjxEf.js";
import { C as ChevronLeft } from "./chevron-left-D8X01Btq.js";
import { M as Mail } from "./mail-3TZUw8nA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z",
      key: "1jhwl8"
    }
  ],
  ["path", { d: "m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10", key: "1qfld7" }]
];
const MailOpen = createLucideIcon("mail-open", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    type: "LOGIN NOTIFICATION",
    message: "You have successfully logged in to your Jalwa Zone account.",
    time: "2026-05-13 00:28",
    read: true
  },
  {
    id: 2,
    type: "ACCOUNT RECHARGE",
    message: "Your deposit of ₹500 has been credited to your account successfully.",
    time: "2026-05-12 23:15",
    read: false
  },
  {
    id: 3,
    type: "APPLY FOR WITHDRAWAL",
    message: "Your withdrawal request of ₹200 is being processed. Please wait 24 hours.",
    time: "2026-05-12 20:42",
    read: false
  },
  {
    id: 4,
    type: "LOGIN NOTIFICATION",
    message: "You have successfully logged in to your Jalwa Zone account.",
    time: "2026-05-11 14:03",
    read: true
  },
  {
    id: 5,
    type: "ACCOUNT RECHARGE",
    message: "Your deposit of ₹1000 has been credited to your account successfully.",
    time: "2026-05-10 09:30",
    read: true
  }
];
const typeColors = {
  "LOGIN NOTIFICATION": "text-[#00c9a7]",
  "ACCOUNT RECHARGE": "text-[#22c55e]",
  "APPLY FOR WITHDRAWAL": "text-[#f59e0b]"
};
function NotificationsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = reactExports.useState(
    INITIAL_NOTIFICATIONS
  );
  function deleteNotification(id) {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }
  function markRead(id) {
    setNotifications(
      (prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n)
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-[#0a0e27] pb-24",
      "data-ocid": "notifications.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center justify-center px-4 py-4 bg-[#0d1535] border-b border-white/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "notifications.back_button",
              onClick: () => navigate({ to: "/account" }),
              className: "absolute left-4 p-1.5 rounded-full hover:bg-white/10 transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5 text-white" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-white font-bold text-lg", children: "Notification" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-4 space-y-3", children: notifications.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-20",
            "data-ocid": "notifications.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-12 h-12 text-[#3a4466] mb-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#8892b0] text-sm", children: "No notifications yet" })
            ]
          }
        ) : notifications.map((notif, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": `notifications.item.${idx + 1}`,
            className: "w-full text-left bg-[#0d1535] border border-white/10 rounded-2xl p-4",
            onClick: () => markRead(notif.id),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 shrink-0", children: notif.read ? /* @__PURE__ */ jsxRuntimeExports.jsx(MailOpen, { className: "w-5 h-5 text-[#00c9a7]" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-5 h-5 text-[#00c9a7]" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `text-xs font-bold tracking-wide ${typeColors[notif.type] ?? "text-white"}`,
                        children: notif.type
                      }
                    ),
                    !notif.read && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-[#ef4444] shrink-0" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#8892b0] text-xs mt-1 leading-relaxed", children: notif.message }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#3a4466] text-[10px] mt-1.5", children: notif.time })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `notifications.delete_button.${idx + 1}`,
                  onClick: (e) => {
                    e.stopPropagation();
                    deleteNotification(notif.id);
                  },
                  className: "shrink-0 p-1.5 hover:bg-[#ef4444]/20 rounded-lg transition-colors",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4 text-[#8892b0] hover:text-[#ef4444]" })
                }
              )
            ] })
          },
          notif.id
        )) })
      ]
    }
  );
}
export {
  NotificationsPage
};
