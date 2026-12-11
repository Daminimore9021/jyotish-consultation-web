"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  MessageSquare,
  Phone,
  ShieldCheck,
  Clock,
  AlertCircle,
  ArrowRight,
  Bookmark,
} from "lucide-react";
import { Astrologer } from "@/data/astrologyData";
import { useAuth } from "@/context/AuthContext";

interface BookingModalProps {
  astrologer?: Astrologer | null;
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: "chat" | "audio";
  initialTopic?: string;
}

export default function BookingModal({
  isOpen,
  onClose,
  defaultMode = "chat",
  initialTopic = "",
}: BookingModalProps) {
  const router = useRouter();
  const { user, astrologer, savedKundlis, createBooking, openAuthModal } = useAuth();

  const [consultationType, setConsultationType] = useState<"chat" | "audio">(defaultMode);
  const [selectedKundliId, setSelectedKundliId] = useState<string>(savedKundlis[0]?.id || "");
  const [topicNote, setTopicNote] = useState(initialTopic);

  useEffect(() => {
    setConsultationType(defaultMode);
    if (initialTopic) setTopicNote(initialTopic);
    if (savedKundlis.length > 0) {
      setSelectedKundliId(savedKundlis[0].id);
    }
  }, [defaultMode, initialTopic, isOpen, savedKundlis]);

  if (!isOpen) return null;

  const isModeEnabled =
    consultationType === "chat" ? astrologer.chatEnabled : astrologer.audioEnabled;
  const isAvailableNow = astrologer.availability === "online" && isModeEnabled;

  const statusMeta = {
    online: { label: "Online Now", dot: "bg-[#2cb459]", badge: "bg-[#2cb459]/10 text-[#2cb459]" },
    busy: { label: "Busy", dot: "bg-[#c97812]", badge: "bg-[#c97812]/10 text-[var(--accent-saffron)]" },
    "on-chat": { label: "On a Chat Session", dot: "bg-[#c97812]", badge: "bg-[#c97812]/10 text-[var(--accent-saffron)]" },
    "on-audio": { label: "On an Audio Call", dot: "bg-[#c97812]", badge: "bg-[#c97812]/10 text-[var(--accent-saffron)]" },
    offline: { label: "Offline", dot: "bg-[#8b7358]", badge: "bg-[var(--surface-alt)] text-[var(--ink-muted)]" },
  }[astrologer.availability];

  const handleStartConsultation = () => {
    if (!user) {
      onClose();
      openAuthModal("login");
      return;
    }

    if (!isAvailableNow) return;

    const chosenKundli = savedKundlis.find((k) => k.id === selectedKundliId);
    const session = createBooking({
      type: consultationType,
      kundliId: chosenKundli?.id,
      kundliName: chosenKundli?.birthDetails.name || user.name,
      notes: topicNote.trim() || undefined,
    });

    onClose();
    router.push(`/consultation/${session.id}?type=${consultationType}`);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#1a1208]/45 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          className="relative w-full max-w-lg bg-[var(--card)] border border-[var(--line)] rounded-2xl shadow-xl text-[var(--ink)] flex flex-col max-h-[90vh] overflow-hidden z-10"
        >
          <button
            onClick={onClose}
            aria-label="Close consultation modal"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[var(--surface-alt)] hover:bg-[#f7ee7a] text-[var(--ink)] hover:text-[#1a1208] transition-colors flex items-center justify-center z-20 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header: Single Fixed Astrologer */}
          <div className="p-6 border-b border-[var(--line)] bg-[var(--surface-alt)]/60 pr-14">
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-[var(--line)] shrink-0">
                <img
                  src={astrologer.avatar}
                  alt={astrologer.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-[20px] font-semibold text-[var(--ink)]">{astrologer.name}</h3>
                  <ShieldCheck className="w-4 h-4 text-[#2cb459] shrink-0" />
                </div>
                <p className="text-[13px] text-[var(--ink-muted)]">{astrologer.title}</p>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[12px] font-medium ${statusMeta.badge}`}
                  >
                    <span className={`w-2 h-2 rounded-full ${statusMeta.dot}`} />
                    {statusMeta.label}
                  </span>
                  <span className="text-[12px] text-[var(--ink-muted)] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {astrologer.workingHours}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto space-y-5">
            {/* 1. Consultation Mode Selector (Chat & Audio Only) */}
            <div>
              <label className="block text-[13px] font-semibold text-[var(--ink)] mb-2">
                1. Choose Consultation Mode
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setConsultationType("chat")}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    consultationType === "chat"
                      ? "bg-[var(--surface-alt)] border-[#c97812] ring-2 ring-[#f7ee7a]"
                      : "bg-[var(--card)] border-[var(--line)] hover:bg-[var(--surface-alt)]/50"
                  }`}
                >
                  <div className="icon-chip mb-2.5">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div className="text-[15px] font-semibold text-[var(--ink)]">Text Chat</div>
                  <div className="text-[12px] text-[var(--ink-muted)] mt-0.5">
                    {astrologer.chatEnabled ? "One-to-one live chat" : "Currently disabled"}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setConsultationType("audio")}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    consultationType === "audio"
                      ? "bg-[var(--surface-alt)] border-[#c97812] ring-2 ring-[#f7ee7a]"
                      : "bg-[var(--card)] border-[var(--line)] hover:bg-[var(--surface-alt)]/50"
                  }`}
                >
                  <div className="icon-chip mb-2.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="text-[15px] font-semibold text-[var(--ink)]">Audio Call</div>
                  <div className="text-[12px] text-[var(--ink-muted)] mt-0.5">
                    {astrologer.audioEnabled ? "One-to-one voice call" : "Currently disabled"}
                  </div>
                </button>
              </div>
            </div>

            {/* Availability Alert if Offline / Busy / Disabled */}
            {!isAvailableNow && (
              <div className="p-4 rounded-2xl bg-[var(--surface-alt)] border border-[#c97812]/30 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[var(--accent-saffron)] shrink-0 mt-0.5" />
                <div className="text-[13px]">
                  <p className="font-semibold text-[var(--ink)]">
                    {!isModeEnabled
                      ? `${consultationType === "chat" ? "Chat" : "Audio"} consultation is currently paused.`
                      : `${astrologer.name} is currently ${statusMeta.label.toLowerCase()}.`}
                  </p>
                  <p className="text-[var(--ink-muted)] mt-0.5">
                    Only one active consultation is taken at a time. {astrologer.nextAvailableTime}
                  </p>
                </div>
              </div>
            )}

            {/* 2. Attach Saved Birth Details (Optional) */}
            <div>
              <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1.5 flex items-center gap-1.5">
                <Bookmark className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
                <span>2. Birth Details for Consultation (Optional)</span>
              </label>
              {savedKundlis.length > 0 ? (
                <select
                  value={selectedKundliId}
                  onChange={(e) => setSelectedKundliId(e.target.value)}
                  className="w-full h-11 px-3.5 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] focus:outline-none focus:border-[#c97812] focus:ring-2 focus:ring-[#f7ee7a]"
                >
                  {savedKundlis.map((k) => (
                    <option key={k.id} value={k.id}>
                      {k.birthDetails.name} ({k.birthDetails.dob}, {k.birthDetails.pob})
                    </option>
                  ))}
                </select>
              ) : (
                <p className="text-[13px] text-[var(--ink-muted)]">
                  No saved birth details yet — you can share them directly during your session.
                </p>
              )}
            </div>

            {/* 3. Question / Note */}
            <div>
              <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1.5">
                3. Primary Question (Optional)
              </label>
              <textarea
                rows={2}
                value={topicNote}
                onChange={(e) => setTopicNote(e.target.value)}
                placeholder="e.g. Career direction, marriage timing, or family harmony..."
                className="w-full p-3.5 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:border-[#c97812] focus:ring-2 focus:ring-[#f7ee7a] resize-none"
              />
            </div>
          </div>

          {/* Footer CTA */}
          <div className="p-6 border-t border-[var(--line)] bg-[var(--surface-alt)]/50 flex flex-col gap-3">
            <button
              type="button"
              disabled={!isAvailableNow}
              onClick={handleStartConsultation}
              className={`btn-primary w-full ${
                !isAvailableNow ? "opacity-50 cursor-not-allowed shadow-none" : ""
              }`}
            >
              {consultationType === "chat" ? (
                <MessageSquare className="w-4 h-4" />
              ) : (
                <Phone className="w-4 h-4" />
              )}
              <span>
                {!user
                  ? "Log In to Start Consultation"
                  : !isAvailableNow
                  ? `Unavailable (${statusMeta.label})`
                  : consultationType === "chat"
                  ? "Start Chat Consultation"
                  : "Request Audio Call"}
              </span>
              {isAvailableNow && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
