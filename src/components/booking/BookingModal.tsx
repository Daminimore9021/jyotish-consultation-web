"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageSquare, Phone, Calendar, Clock, Sparkles, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";
import { Astrologer } from "@/data/astrologyData";
import { useAuth } from "@/context/AuthContext";

interface BookingModalProps {
  astrologer: Astrologer | null;
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: "chat" | "audio";
}

const TIME_SLOTS = [
  "10:00 AM", "11:30 AM", "01:00 PM", "02:30 PM", "04:00 PM", "05:30 PM", "07:00 PM", "08:30 PM", "10:00 PM"
];

const DURATION_OPTIONS = [
  { mins: 15, label: "15 Mins", desc: "Quick guidance on 1-2 questions" },
  { mins: 30, label: "30 Mins", desc: "Comprehensive Kundli & career/love reading" },
  { mins: 45, label: "45 Mins", desc: "Deep Dasha & family/remedies discussion" },
];

export default function BookingModal({
  astrologer,
  isOpen,
  onClose,
  defaultMode = "chat",
}: BookingModalProps) {
  const router = useRouter();
  const { user, savedKundlis, createBooking, openAuthModal } = useAuth();

  const [consultationType, setConsultationType] = useState<"chat" | "audio">(defaultMode || "chat");
  const [sessionOption, setSessionOption] = useState<"instant" | "schedule">("instant");
  const [selectedDate, setSelectedDate] = useState<string>("Today");
  const [selectedSlot, setSelectedSlot] = useState<string>("Today, 04:00 PM");
  const [durationMins, setDurationMins] = useState<number>(15);
  const [selectedKundliId, setSelectedKundliId] = useState<string>(savedKundlis[0]?.id || "");
  const [specialNotes, setSpecialNotes] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookedId, setBookedId] = useState("");

  if (!isOpen || !astrologer) return null;

  const handleConfirmBooking = () => {
    if (!user) {
      openAuthModal();
      return;
    }

    const chosenKundli = savedKundlis.find((k) => k.id === selectedKundliId);

    const newBooking = createBooking({
      astrologerId: astrologer.id,
      astrologer,
      type: consultationType,
      scheduledDate: sessionOption === "instant" ? "Instant (Now)" : selectedDate,
      scheduledTime: sessionOption === "instant" ? "Immediate" : selectedSlot,
      durationMinutes: durationMins,
      totalAmount: 0,
      kundliId: chosenKundli?.id,
      kundliName: chosenKundli?.birthDetails.name || user.name,
      notes: specialNotes,
    });

    setBookedId(newBooking.id);
    setIsSuccess(true);

    if (sessionOption === "instant") {
      setTimeout(() => {
        onClose();
        router.push(`/consultation/${newBooking.id}?type=${consultationType}`);
      }, 1200);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-surface-elevated/95 border border-primary/30 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-[0_0_50px_rgba(229,133,59,0.25)] text-foreground overflow-y-auto max-h-[92vh] z-10"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {isSuccess ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto border border-green-500/30">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-serif text-2xl text-white">
                {sessionOption === "instant" ? "Connecting You Now..." : "Appointment Confirmed!"}
              </h3>
              <p className="text-xs text-text-secondary max-w-sm mx-auto">
                {sessionOption === "instant"
                  ? `Initiating direct ${consultationType === "chat" ? "Live Chat" : "Audio Call"} session with ${astrologer.name}. Please wait a moment.`
                  : `Your session with ${astrologer.name} is scheduled for ${selectedDate} at ${selectedSlot}.`}
              </p>

              {sessionOption === "instant" ? (
                <div className="inline-flex items-center gap-2 text-primary text-xs font-semibold animate-pulse">
                  <Sparkles className="w-4 h-4" />
                  <span>Redirecting to Consultation Room...</span>
                </div>
              ) : (
                <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={() => {
                      onClose();
                      router.push(`/consultation/${bookedId}?type=${consultationType}`);
                    }}
                    className="px-6 py-2.5 bg-gradient-to-r from-primary to-accent text-white font-medium rounded-xl text-xs"
                  >
                    Enter Consultation Room Early
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      router.push("/bookings");
                    }}
                    className="px-6 py-2.5 bg-surface border border-white/10 text-white rounded-xl text-xs hover:bg-white/5"
                  >
                    View All Bookings
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {/* Astrologer preview banner */}
              <div className="flex items-center gap-3.5 pb-4 border-b border-white/10">
                <div className="w-12 h-12 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary shrink-0">
                  <Sparkles className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-lg text-white font-semibold">{astrologer.name}</h3>
                    <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                  </div>
                  <p className="text-xs text-text-secondary">{astrologer.title}</p>
                  <p className="text-[11px] text-text-secondary/70">
                    {astrologer.experienceYears}+ years exp • Free Vedic Janam Kundli Consultation
                  </p>
                </div>
              </div>

              {/* Step 1: Select Consultation Mode */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2 font-semibold">
                  1. Select Consultation Mode
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setConsultationType("chat")}
                    className={`p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                      consultationType === "chat"
                        ? "bg-primary/20 border-primary shadow-[0_0_15px_rgba(229,133,59,0.25)]"
                        : "bg-surface border-white/10 hover:border-white/20"
                    }`}
                  >
                    <MessageSquare className="w-5 h-5 text-primary" />
                    <span className="text-xs font-bold text-white">Live Chat</span>
                    <span className="text-[11px] text-accent font-semibold">Free Consultation</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setConsultationType("audio")}
                    className={`p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                      consultationType === "audio"
                        ? "bg-primary/20 border-primary shadow-[0_0_15px_rgba(229,133,59,0.25)]"
                        : "bg-surface border-white/10 hover:border-white/20"
                    }`}
                  >
                    <Phone className="w-5 h-5 text-primary" />
                    <span className="text-xs font-bold text-white">Audio Voice Call</span>
                    <span className="text-[11px] text-accent font-semibold">Free Consultation</span>
                  </button>
                </div>
              </div>

              {/* Step 2: Instant vs Schedule */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2 font-semibold">
                  2. Timing Preference
                </label>
                <div className="grid grid-cols-2 p-1 bg-surface rounded-xl border border-white/10 mb-3">
                  <button
                    type="button"
                    onClick={() => setSessionOption("instant")}
                    className={`py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                      sessionOption === "instant"
                        ? "bg-primary text-white shadow"
                        : "text-text-secondary hover:text-white"
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Instant Connect (Now)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSessionOption("schedule")}
                    className={`py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                      sessionOption === "schedule"
                        ? "bg-primary text-white shadow"
                        : "text-text-secondary hover:text-white"
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Schedule Slot</span>
                  </button>
                </div>

                {sessionOption === "schedule" && (
                  <div className="space-y-3 p-3.5 bg-surface/80 rounded-2xl border border-white/5">
                    <div>
                      <span className="text-[11px] text-text-secondary block mb-1">Pick Date:</span>
                      <div className="flex gap-2 overflow-x-auto pb-1">
                        {["Today", "Tomorrow", "In 2 Days", "In 3 Days"].map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setSelectedDate(d)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border shrink-0 ${
                              selectedDate === d
                                ? "bg-primary/20 border-primary text-white"
                                : "bg-surface-elevated border-white/10 text-text-secondary"
                            }`}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] text-text-secondary block mb-1">Pick Time Slot:</span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {TIME_SLOTS.slice(0, 6).map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`py-1.5 text-[11px] rounded-lg border font-medium ${
                              selectedSlot === slot
                                ? "bg-primary/20 border-primary text-accent"
                                : "bg-surface-elevated border-white/10 text-text-secondary hover:text-white"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Step 3: Duration Selection */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2 font-semibold">
                  3. Select Duration
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {DURATION_OPTIONS.map((opt) => (
                    <button
                      key={opt.mins}
                      type="button"
                      onClick={() => setDurationMins(opt.mins)}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        durationMins === opt.mins
                          ? "bg-primary/20 border-primary text-white"
                          : "bg-surface border-white/10 text-text-secondary hover:border-white/20"
                      }`}
                    >
                      <span className="block text-sm font-bold text-white">{opt.label}</span>
                      <span className="text-[10px] text-emerald-400 font-medium">Free</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 4: Kundli Sharing */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5 font-semibold">
                  4. Attach Kundli for Consultation
                </label>
                {savedKundlis.length > 0 ? (
                  <select
                    value={selectedKundliId}
                    onChange={(e) => setSelectedKundliId(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-surface border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-primary"
                  >
                    {savedKundlis.map((k) => (
                      <option key={k.id} value={k.id}>
                        {k.birthDetails.name} — ({k.birthDetails.dob}, {k.birthDetails.pob})
                      </option>
                    ))}
                  </select>
                ) : (
                  <p className="text-xs text-text-secondary italic">
                    No saved Kundli. Astrologer will take birth details during the session.
                  </p>
                )}
              </div>

              {/* Summary */}
              <div className="p-4 bg-surface rounded-2xl border border-white/10 space-y-2 text-xs">
                <div className="flex justify-between text-text-secondary">
                  <span>Consultation Type</span>
                  <span className="font-medium text-white capitalize">
                    {consultationType === "chat" ? "Live Chat" : "Audio Voice Call"} ({durationMins} mins)
                  </span>
                </div>
                <div className="flex justify-between text-text-secondary">
                  <span>Session Charges</span>
                  <span className="font-bold text-emerald-400">100% Free (निःशुल्क)</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={handleConfirmBooking}
                className="w-full py-3.5 bg-gradient-to-r from-primary to-accent text-white font-medium rounded-xl text-sm shadow-[0_0_20px_rgba(229,133,59,0.3)] hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {sessionOption === "instant" ? "Confirm & Start Free Session" : "Confirm & Schedule Free Appointment"}
                </span>
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
