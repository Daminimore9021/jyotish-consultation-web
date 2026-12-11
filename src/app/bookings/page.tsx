"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  History,
  Clock,
  MessageSquare,
  Phone,
  Calendar,
  X,
  FileText,
  ArrowRight,
} from "lucide-react";
import { useAuth, BookingItem } from "@/context/AuthContext";
import BookingModal from "@/components/booking/BookingModal";

export default function BookingsPage() {
  const router = useRouter();
  const { bookings, astrologer, user, openAuthModal, createBooking } = useAuth();
  const [activeTab, setActiveTab] = useState<"all" | "chat" | "audio">("all");
  const [transcriptSession, setTranscriptSession] = useState<BookingItem | null>(null);
  const [isStartModalOpen, setIsStartModalOpen] = useState(false);

  if (!user) {
    return (
      <main className="flex-1 bg-[var(--surface-alt)] min-h-[70vh] flex items-center justify-center p-6">
        <div className="astro-card max-w-md w-full text-center space-y-4">
          <div className="icon-chip mx-auto">
            <History className="w-6 h-6" />
          </div>
          <h1 className="text-[26px] font-medium text-[var(--ink)]">Sign in to view History</h1>
          <p className="text-[14px] text-[var(--ink-muted)]">
            Review your past one-to-one Chat transcripts and Audio call logs with {astrologer.name}.
          </p>
          <button type="button" onClick={() => openAuthModal("login")} className="btn-primary w-full">
            Log In Now
          </button>
        </div>
      </main>
    );
  }

  const formatDuration = (secs: number) => {
    if (!secs) return "0m 00s";
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}m ${rem.toString().padStart(2, "0")}s`;
  };

  const filtered = [...bookings]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .filter((b) => (activeTab === "all" ? true : b.type === activeTab));

  const statusBadge = (status: BookingItem["status"]) => {
    switch (status) {
      case "Completed":
        return "bg-[#2cb459]/10 text-[#2cb459]";
      case "Active":
        return "bg-[#f7ee7a] text-[#1a1208]";
      case "Missed":
      case "Rejected":
      case "Failed":
        return "bg-[#d94b3d]/10 text-[#d94b3d]";
      default:
        return "bg-[var(--surface-alt)] text-[var(--ink-muted)]";
    }
  };

  const handleCallBack = () => {
    if (astrologer.availability === "online" && astrologer.audioEnabled) {
      const s = createBooking({ type: "audio", kundliName: user.name });
      router.push(`/consultation/${s.id}?type=audio`);
    } else {
      setIsStartModalOpen(true);
    }
  };

  return (
    <main className="flex-1 bg-[var(--surface-alt)] py-12 px-4 sm:px-6 lg:px-10">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--line)]">
          <div>
            <span className="font-utility text-[13px] font-medium uppercase tracking-wider text-[var(--accent-saffron)]">
              Consultation History
            </span>
            <h1 className="text-[34px] leading-[41px] font-medium text-[var(--ink)] mt-1">
              Chat &amp; Audio Call Records
            </h1>
            <p className="text-[14px] text-[var(--ink-muted)] mt-1">
              All sessions with {astrologer.name}. Duration is displayed for reference only (no billing).
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsStartModalOpen(true)}
            className="btn-primary !min-h-[46px] !py-2.5 !px-6 self-start sm:self-auto"
          >
            <span>New Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs: All / Chat History / Audio History */}
        <div className="inline-flex flex-wrap p-1 bg-[var(--card)] rounded-2xl sm:rounded-full border border-[var(--line)] gap-1">
          {(
            [
              { id: "all", label: "All Sessions" },
              { id: "chat", label: "Chat History" },
              { id: "audio", label: "Audio History" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 sm:px-5 py-2 rounded-full text-[12px] sm:text-[13px] font-semibold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#f7ee7a] text-[#1a1208]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* History List */}
        {filtered.length === 0 ? (
          <div className="astro-card text-center space-y-4">
            <History className="w-10 h-10 text-[var(--ink-muted)] mx-auto" />
            <h3 className="text-[20px] font-medium text-[var(--ink)]">No consultations recorded yet</h3>
            <p className="text-[14px] text-[var(--ink-muted)] max-w-md mx-auto">
              Start a one-to-one text chat or audio call with {astrologer.name} anytime during working hours.
            </p>
            <button
              type="button"
              onClick={() => setIsStartModalOpen(true)}
              className="btn-primary !min-h-[44px] !py-2"
            >
              Start First Consultation
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((item) => {
              const lastMessage = item.messages[item.messages.length - 1]?.text;
              return (
                <div
                  key={item.id}
                  className="astro-card !p-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={item.astrologer.avatar}
                      alt={item.astrologer.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-[var(--line)] shrink-0"
                    />
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[18px] font-medium text-[var(--ink)]">
                          {item.astrologer.name}
                        </h3>
                        <span className="text-[12px] font-utility px-2.5 py-0.5 rounded-full bg-[var(--surface-alt)] border border-[var(--line)] text-[var(--ink-muted)]">
                          {item.id}
                        </span>
                        <span
                          className={`text-[12px] font-semibold px-2.5 py-0.5 rounded-full ${statusBadge(
                            item.status
                          )}`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-[13px] text-[var(--ink-muted)]">
                        <span className="inline-flex items-center gap-1.5 text-[var(--ink)] font-medium">
                          {item.type === "chat" ? (
                            <MessageSquare className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
                          ) : (
                            <Phone className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
                          )}
                          {item.type === "chat" ? "Text Chat" : "Audio Call"}
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {item.scheduledDate} at {item.scheduledTime}
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {formatDuration(item.durationSeconds)}
                        </span>
                      </div>

                      {lastMessage && (
                        <p className="text-[13px] text-[var(--ink-muted)] line-clamp-1 pt-0.5">
                          Last message: &ldquo;{lastMessage}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    {item.status === "Active" ? (
                      <Link
                        href={`/consultation/${item.id}?type=${item.type}`}
                        className="btn-primary !min-h-[42px] !py-2 !px-5 !text-[13px]"
                      >
                        Resume Session
                      </Link>
                    ) : item.type === "chat" ? (
                      <button
                        type="button"
                        onClick={() => setTranscriptSession(item)}
                        className="btn-secondary !min-h-[42px] !py-2 !px-5 !text-[13px]"
                      >
                        <FileText className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
                        <span>View Conversation</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleCallBack}
                        className="btn-secondary !min-h-[42px] !py-2 !px-5 !text-[13px]"
                      >
                        <Phone className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
                        <span>Call Again</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Read-only Chat Transcript Modal */}
      {transcriptSession && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setTranscriptSession(null)}
            className="fixed inset-0 bg-[#1a1208]/45 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-lg bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6 shadow-xl z-10 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--line)]">
              <div>
                <h3 className="text-[20px] font-medium text-[var(--ink)]">
                  Read-Only Chat Transcript
                </h3>
                <p className="text-[12px] text-[var(--ink-muted)]">
                  {transcriptSession.scheduledDate} · {transcriptSession.scheduledTime}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTranscriptSession(null)}
                className="w-9 h-9 rounded-full bg-[var(--surface-alt)] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {transcriptSession.messages.length === 0 ? (
                <p className="text-[14px] text-[var(--ink-muted)] text-center py-6">
                  No messages stored for this session.
                </p>
              ) : (
                transcriptSession.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`p-3.5 rounded-2xl text-[14px] border ${
                      m.sender === "user"
                        ? "bg-[#f7ee7a]/60 border-[#c97812]/20 ml-8"
                        : "bg-[var(--surface-alt)] border-[var(--line)] mr-8"
                    }`}
                  >
                    <div className="text-[11px] font-semibold text-[var(--ink-muted)] mb-1">
                      {m.sender === "user" ? user.name : astrologer.name} · {m.timestamp}
                    </div>
                    <p className="text-[var(--ink)]">{m.text}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      <BookingModal
        isOpen={isStartModalOpen}
        onClose={() => setIsStartModalOpen(false)}
        defaultMode="chat"
      />
    </main>
  );
}
