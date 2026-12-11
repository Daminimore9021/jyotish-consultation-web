"use client";

import React from "react";
import Link from "next/link";
import { Users, MessageSquare, PhoneCall, Activity, Star, AlertCircle } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useAuth } from "@/context/AuthContext";
import { AstrologerAvailability } from "@/data/astrologyData";

const operationalVolume = [
  { day: "Mon", chat: 18, audio: 12 },
  { day: "Tue", chat: 22, audio: 14 },
  { day: "Wed", chat: 19, audio: 16 },
  { day: "Thu", chat: 25, audio: 18 },
  { day: "Fri", chat: 21, audio: 15 },
  { day: "Sat", chat: 28, audio: 21 },
  { day: "Sun", chat: 24, audio: 19 },
];

export default function AdminDashboard() {
  const {
    registeredUsers,
    bookings,
    astrologer,
    feedbackList,
    setAstrologerAvailability,
    updateAstrologer,
  } = useAuth();

  const totalChats = bookings.filter((b) => b.type === "chat").length;
  const totalAudio = bookings.filter((b) => b.type === "audio").length;
  const activeSessions = bookings.filter((b) => b.status === "Active").length;
  const missedOrRejected = bookings.filter(
    (b) => b.status === "Missed" || b.status === "Rejected" || b.status === "Failed"
  ).length;

  const availabilityOptions: { value: AstrologerAvailability; label: string }[] = [
    { value: "online", label: "Online" },
    { value: "busy", label: "Busy" },
    { value: "on-chat", label: "On Chat" },
    { value: "on-audio", label: "On Audio Call" },
    { value: "offline", label: "Offline" },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-medium text-[var(--ink)]">Operational Overview</h1>
          <p className="text-[14px] text-[var(--ink-muted)]">
            Single-astrologer consultation metrics for {astrologer.name} (zero payment or wallet tracking).
          </p>
        </div>

        <Link href="/admin/astrologers" className="btn-primary !min-h-[42px] !py-2 !px-5 !text-[13px]">
          Manage Astrologer Profile
        </Link>
      </div>

      {/* Operational KPI Cards (NO revenue/wallet stats) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="astro-card !p-6 space-y-2">
          <div className="icon-chip">
            <Users className="w-5 h-5" />
          </div>
          <div className="text-[28px] font-semibold text-[var(--ink)]">{registeredUsers.length}</div>
          <div className="text-[13px] text-[var(--ink-muted)]">Total Registered Users</div>
        </div>

        <div className="astro-card !p-6 space-y-2">
          <div className="icon-chip">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div className="text-[28px] font-semibold text-[var(--ink)]">{totalChats}</div>
          <div className="text-[13px] text-[var(--ink-muted)]">Total Chat Sessions</div>
        </div>

        <div className="astro-card !p-6 space-y-2">
          <div className="icon-chip">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div className="text-[28px] font-semibold text-[var(--ink)]">{totalAudio}</div>
          <div className="text-[13px] text-[var(--ink-muted)]">Total Audio Calls</div>
        </div>

        <div className="astro-card !p-6 space-y-2">
          <div className="icon-chip">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div className="text-[28px] font-semibold text-[var(--ink)]">
            {activeSessions} / {missedOrRejected}
          </div>
          <div className="text-[13px] text-[var(--ink-muted)]">Active / Missed &amp; Rejected</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Consultation Volume Chart */}
        <div className="lg:col-span-7 astro-card !p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[18px] font-medium text-[var(--ink)]">Weekly Consultation Activity</h3>
            <div className="flex items-center gap-4 text-[12px] text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#c97812]" /> Chat Sessions
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2cb459]" /> Audio Calls
              </span>
            </div>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={operationalVolume}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7dfd0" />
                <XAxis dataKey="day" tick={{ fill: "#8b7358", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#8b7358", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="chat" stroke="#c97812" strokeWidth={2} fill="#f7ee7a" fillOpacity={0.55} />
                <Area type="monotone" dataKey="audio" stroke="#2cb459" strokeWidth={2} fill="#2cb459" fillOpacity={0.12} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Availability Control + Recent Feedback */}
        <div className="lg:col-span-5 astro-card !p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-[18px] font-medium text-[var(--ink)] flex items-center gap-2">
              <Activity className="w-4 h-4 text-[var(--accent-saffron)]" />
              Live Availability Override
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {availabilityOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setAstrologerAvailability(opt.value)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold border cursor-pointer transition-colors ${
                  astrologer.availability === opt.value
                    ? "bg-[#f7ee7a] border-[#c97812] text-[#1a1208]"
                    : "bg-[var(--surface-alt)] border-[var(--line)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[var(--line)] text-[13px]">
            <label className="flex items-center justify-between p-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--line)] cursor-pointer">
              <span>Chat Enabled</span>
              <input
                type="checkbox"
                checked={astrologer.chatEnabled}
                onChange={(e) => updateAstrologer({ chatEnabled: e.target.checked })}
                className="accent-[#c97812]"
              />
            </label>
            <label className="flex items-center justify-between p-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--line)] cursor-pointer">
              <span>Audio Enabled</span>
              <input
                type="checkbox"
                checked={astrologer.audioEnabled}
                onChange={(e) => updateAstrologer({ audioEnabled: e.target.checked })}
                className="accent-[#c97812]"
              />
            </label>
          </div>

          <div className="pt-2 border-t border-[var(--line)] space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-semibold text-[var(--ink)]">Recent Feedback</span>
              <Link href="/admin/consultations" className="text-[12px] font-semibold text-[var(--accent-saffron)] hover:underline">
                View All
              </Link>
            </div>
            {feedbackList.slice(0, 2).map((f) => (
              <div key={f.id} className="p-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--line)] text-[13px]">
                <div className="flex items-center justify-between">
                  <strong className="text-[var(--ink)]">{f.userName}</strong>
                  <span className="inline-flex items-center gap-1 text-[var(--accent-saffron)] font-semibold">
                    <Star className="w-3 h-3 fill-[#c97812]" />
                    {f.rating}.0
                  </span>
                </div>
                <p className="text-[var(--ink-muted)] line-clamp-1 mt-0.5">{f.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
