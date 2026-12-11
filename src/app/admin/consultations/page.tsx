"use client";

import React, { useState } from "react";
import { MessageSquare, Phone, Star, Bell, LifeBuoy, Shield, Send } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function AdminOperationsPage() {
  const {
    bookings,
    updateBookingStatus,
    feedbackList,
    moderateFeedback,
    broadcastNotification,
    supportTickets,
    updateTicketStatus,
    auditLogs,
  } = useAuth();

  const [tab, setTab] = useState<"sessions" | "feedback" | "notifications" | "support" | "audit">(
    "sessions"
  );
  const [notifTitle, setNotifTitle] = useState("");
  const [notifBody, setNotifBody] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifTitle.trim() || !notifBody.trim()) return;
    broadcastNotification(notifTitle.trim(), notifBody.trim(), "announcement");
    setNotifTitle("");
    setNotifBody("");
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-[28px] font-medium text-[var(--ink)]">
          Consultations, Feedback, Announcements &amp; Support
        </h1>
        <p className="text-[14px] text-[var(--ink-muted)]">
          Operational moderation and user communication tools.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "sessions", label: "Chat & Audio Sessions" },
            { id: "feedback", label: "Feedback Moderation" },
            { id: "notifications", label: "Broadcast Notification" },
            { id: "support", label: "Support Requests" },
            { id: "audit", label: "Audit Logs" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-full text-[13px] font-semibold border cursor-pointer ${
              tab === t.id
                ? "bg-[#f7ee7a] border-[#c97812] text-[#1a1208]"
                : "bg-[var(--card)] border-[var(--line)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* SESSIONS */}
      {tab === "sessions" && (
        <div className="space-y-3">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="astro-card !p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {b.type === "chat" ? (
                    <MessageSquare className="w-4 h-4 text-[var(--accent-saffron)]" />
                  ) : (
                    <Phone className="w-4 h-4 text-[var(--accent-saffron)]" />
                  )}
                  <strong className="text-[var(--ink)]">
                    {b.id} · {b.kundliName || "User"}
                  </strong>
                  <span className="astro-pill !py-0.5 !px-2.5 text-[12px]">{b.status}</span>
                </div>
                <div className="text-[13px] text-[var(--ink-muted)]">
                  {b.scheduledDate} {b.scheduledTime} · Duration: {Math.floor(b.durationSeconds / 60)}m{" "}
                  {b.durationSeconds % 60}s (display only)
                </div>
              </div>

              {b.status === "Active" && (
                <button
                  type="button"
                  onClick={() => updateBookingStatus(b.id, "Completed", b.durationSeconds)}
                  className="btn-secondary !min-h-[38px] !py-1.5 !px-4 !text-[12px]"
                >
                  End Session
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* FEEDBACK */}
      {tab === "feedback" && (
        <div className="space-y-3">
          {feedbackList.map((f) => (
            <div
              key={f.id}
              className="astro-card !p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <strong className="text-[var(--ink)]">{f.userName}</strong>
                  <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--accent-saffron)]">
                    <Star className="w-3.5 h-3.5 fill-[#c97812]" />
                    {f.rating}.0
                  </span>
                  <span className="text-[12px] text-[var(--ink-muted)]">· {f.createdAt}</span>
                </div>
                <p className="text-[14px] text-[var(--ink-muted)]">{f.comment}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  moderateFeedback(f.id, f.moderated === "Hidden" ? "Published" : "Hidden")
                }
                className="btn-secondary !min-h-[38px] !py-1.5 !px-4 !text-[12px]"
              >
                {f.moderated === "Hidden" ? "Publish" : "Hide"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* BROADCAST NOTIFICATIONS */}
      {tab === "notifications" && (
        <form onSubmit={handleBroadcast} className="astro-card !p-6 max-w-xl space-y-4">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-[var(--accent-saffron)]" />
            <h3 className="text-[18px] font-medium text-[var(--ink)]">Send Announcement Notification</h3>
          </div>
          {sentNotice && (
            <div className="p-3 rounded-xl bg-[#2cb459]/10 text-[#2cb459] text-[13px] font-medium">
              Notification broadcasted to all user inboxes.
            </div>
          )}
          <input
            type="text"
            required
            value={notifTitle}
            onChange={(e) => setNotifTitle(e.target.value)}
            placeholder="Announcement title..."
            className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
          />
          <textarea
            rows={3}
            required
            value={notifBody}
            onChange={(e) => setNotifBody(e.target.value)}
            placeholder="Message body (avoid sensitive chat content)..."
            className="w-full p-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
          />
          <button type="submit" className="btn-primary !min-h-[44px] !py-2">
            <Send className="w-4 h-4" />
            <span>Broadcast Now</span>
          </button>
        </form>
      )}

      {/* SUPPORT REQUESTS */}
      {tab === "support" && (
        <div className="space-y-3">
          {supportTickets.map((t) => (
            <div key={t.id} className="astro-card !p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <LifeBuoy className="w-4 h-4 text-[var(--accent-saffron)]" />
                  <strong className="text-[var(--ink)]">
                    {t.id} · {t.category}
                  </strong>
                  <span className="text-[12px] text-[var(--ink-muted)]">by {t.name}</span>
                </div>
                <div className="flex gap-2">
                  {(["Open", "In Progress", "Resolved"] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => updateTicketStatus(t.id, st)}
                      className={`px-3 py-1 rounded-full text-[12px] font-semibold cursor-pointer border ${
                        t.status === st
                          ? "bg-[#f7ee7a] border-[#c97812] text-[#1a1208]"
                          : "bg-[var(--card)] border-[var(--line)] text-[var(--ink-muted)]"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-[14px] text-[var(--ink-muted)]">{t.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* AUDIT LOGS */}
      {tab === "audit" && (
        <div className="astro-card !p-6 space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-[var(--accent-saffron)]" />
            <h3 className="text-[18px] font-medium text-[var(--ink)]">Admin Audit Trail</h3>
          </div>
          {auditLogs.map((log) => (
            <div
              key={log.id}
              className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--line)] text-[13px]"
            >
              <div>
                <strong className="text-[var(--ink)]">{log.actor}</strong>{" "}
                <span className="text-[var(--ink-muted)]">— {log.action} ({log.target})</span>
              </div>
              <span className="text-[12px] text-[var(--ink-muted)]">{log.createdAt}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
