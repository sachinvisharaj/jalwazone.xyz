import { useNavigate } from "@tanstack/react-router";
import { ChevronLeft, Mail, MailOpen, Trash2 } from "lucide-react";
import { useState } from "react";

interface Notification {
  id: number;
  type: string;
  message: string;
  time: string;
  read: boolean;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    type: "LOGIN NOTIFICATION",
    message: "You have successfully logged in to your Jalwa Zone account.",
    time: "2026-05-13 00:28",
    read: true,
  },
  {
    id: 2,
    type: "ACCOUNT RECHARGE",
    message:
      "Your deposit of ₹500 has been credited to your account successfully.",
    time: "2026-05-12 23:15",
    read: false,
  },
  {
    id: 3,
    type: "APPLY FOR WITHDRAWAL",
    message:
      "Your withdrawal request of ₹200 is being processed. Please wait 24 hours.",
    time: "2026-05-12 20:42",
    read: false,
  },
  {
    id: 4,
    type: "LOGIN NOTIFICATION",
    message: "You have successfully logged in to your Jalwa Zone account.",
    time: "2026-05-11 14:03",
    read: true,
  },
  {
    id: 5,
    type: "ACCOUNT RECHARGE",
    message:
      "Your deposit of ₹1000 has been credited to your account successfully.",
    time: "2026-05-10 09:30",
    read: true,
  },
];

const typeColors: Record<string, string> = {
  "LOGIN NOTIFICATION": "text-[#00c9a7]",
  "ACCOUNT RECHARGE": "text-[#22c55e]",
  "APPLY FOR WITHDRAWAL": "text-[#f59e0b]",
};

export function NotificationsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>(
    INITIAL_NOTIFICATIONS,
  );

  function deleteNotification(id: number) {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }

  function markRead(id: number) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  }

  return (
    <div
      className="min-h-screen bg-[#0a0e27] pb-24"
      data-ocid="notifications.page"
    >
      {/* Header */}
      <div className="relative flex items-center justify-center px-4 py-4 bg-[#0d1535] border-b border-white/10">
        <button
          type="button"
          data-ocid="notifications.back_button"
          onClick={() => navigate({ to: "/account" })}
          className="absolute left-4 p-1.5 rounded-full hover:bg-white/10 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-white font-bold text-lg">Notification</h1>
      </div>

      {/* Notification List */}
      <div className="px-4 py-4 space-y-3">
        {notifications.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-20"
            data-ocid="notifications.empty_state"
          >
            <Mail className="w-12 h-12 text-[#3a4466] mb-3" />
            <p className="text-[#8892b0] text-sm">No notifications yet</p>
          </div>
        ) : (
          notifications.map((notif, idx) => (
            <button
              key={notif.id}
              type="button"
              data-ocid={`notifications.item.${idx + 1}`}
              className="w-full text-left bg-[#0d1535] border border-white/10 rounded-2xl p-4"
              onClick={() => markRead(notif.id)}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="mt-0.5 shrink-0">
                    {notif.read ? (
                      <MailOpen className="w-5 h-5 text-[#00c9a7]" />
                    ) : (
                      <Mail className="w-5 h-5 text-[#00c9a7]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`text-xs font-bold tracking-wide ${typeColors[notif.type] ?? "text-white"}`}
                      >
                        {notif.type}
                      </span>
                      {!notif.read && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] shrink-0" />
                      )}
                    </div>
                    <p className="text-[#8892b0] text-xs mt-1 leading-relaxed">
                      {notif.message}
                    </p>
                    <p className="text-[#3a4466] text-[10px] mt-1.5">
                      {notif.time}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  data-ocid={`notifications.delete_button.${idx + 1}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteNotification(notif.id);
                  }}
                  className="shrink-0 p-1.5 hover:bg-[#ef4444]/20 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-[#8892b0] hover:text-[#ef4444]" />
                </button>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
