"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bell, CheckCheck, Trash2, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function NotificationsPage() {
  const {
    notifications,
    unreadNotificationCount,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications,
  } = useAuth();
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const visible = notifications.filter((n) => (filter === "unread" ? !n.read : true));

  return (
    <main className="flex-1 bg-[var(--surface-alt)] py-12 px-4 sm:px-6 lg:px-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--line)]">
          <div>
            <span className="font-utility text-[13px] font-medium uppercase tracking-wider text-[var(--accent-saffron)]">
              Inbox &amp; Alerts
            </span>
            <h1 className="text-[34px] leading-[41px] font-medium text-[var(--ink)] mt-1">
              Notifications ({unreadNotificationCount} unread)
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {unreadNotificationCount > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="btn-secondary !min-h-[40px] !py-2 !px-4 !text-[13px]"
              >
                <CheckCheck className="w-4 h-4 text-[#2cb459]" />
                <span>Mark All Read</span>
              </button>
            )}
            {notifications.length > 0 && (
              <button
                type="button"
                onClick={clearNotifications}
                className="btn-secondary !min-h-[40px] !py-2 !px-4 !text-[13px] !text-[#d94b3d]"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        </div>

        <div className="inline-flex p-1 bg-[var(--card)] rounded-full border border-[var(--line)]">
          {(["all", "unread"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-5 py-1.5 rounded-full text-[13px] font-semibold capitalize cursor-pointer ${
                filter === tab ? "bg-[#f7ee7a] text-[#1a1208]" : "text-[var(--ink-muted)]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <div className="astro-card text-center space-y-3">
            <Bell className="w-9 h-9 text-[var(--ink-muted)] mx-auto" />
            <h3 className="text-[20px] font-medium text-[var(--ink)]">No notifications</h3>
            <p className="text-[14px] text-[var(--ink-muted)]">You are all caught up.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {visible.map((item) => (
              <div
                key={item.id}
                onClick={() => markNotificationRead(item.id)}
                className={`astro-card !p-5 flex items-start justify-between gap-4 cursor-pointer transition-colors ${
                  item.read ? "bg-[var(--card)]" : "!bg-[var(--card)] border-[#c97812]/40 ring-2 ring-[#f7ee7a]/60"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {!item.read && <span className="w-2.5 h-2.5 rounded-full bg-[#c97812]" />}
                    <h3 className="text-[16px] font-semibold text-[var(--ink)]">{item.title}</h3>
                    <span className="text-[12px] text-[var(--ink-muted)]">· {item.createdAt}</span>
                  </div>
                  <p className="text-[14px] text-[var(--ink-muted)]">{item.body}</p>
                </div>

                {item.href && (
                  <Link
                    href={item.href}
                    className="astro-pill text-[12px] font-semibold shrink-0 inline-flex items-center gap-1 hover:bg-[#f7ee7a]"
                  >
                    <span>Open</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
