"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageSquare, Phone, Calendar, Clock, Zap, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";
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
          className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl text-slate-900 dark:text-white flex flex-col max-h-[88vh] overflow-hidden z-10 transition-colors"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors flex items-center justify-center z-20 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {isSuccess ? (
            <div className="p-6 sm:p-10 py-12 text-center space-y-4 overflow-y-auto">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-300 dark:border-emerald-800">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-serif text-2xl text-slate-900 dark:text-white">
                {sessionOption === "instant" ? "Connecting You Now..." : "Appointment Confirmed!"}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm mx-auto">
                {sessionOption === "instant"
                  ? `Initiating direct ${consultationType === "chat" ? "Live Chat" : "Audio Call"} session with ${astrologer.name}. Please wait a moment.`
                  : `Your session with ${astrologer.name} is scheduled for ${selectedDate} at ${selectedSlot}.`}
              </p>

              {sessionOption === "instant" ? (
                <div className="inline-flex items-center gap-2 text-amber-600 dark:text-amber-400 text-xs font-semibold animate-pulse">
                  <Zap className="w-4 h-4" />
                  <span>Connecting to Consultation Room...</span>
                </div>
              ) : (
                <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={() => {
                      onClose();
                      router.push(`/consultation/${bookedId}?type=${consultationType}`);
                    }}
                    className="h-11 px-6 inline-flex items-center justify-center bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-xs shadow transition-all cursor-pointer"
                  >
                    Enter Consultation Room Early
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      router.push("/bookings");
                    }}
                    className="h-11 px-6 inline-flex items-center justify-center bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer"
                  >
                    View All Bookings
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Fixed Astrologer Header */}
              <div className="p-5 sm:p-6 pb-4 border-b border-slate-100 dark:border-slate-800 shrink-0 pr-14 bg-white dark:bg-slate-900">
                <div className="flex items-center gap-3.5">
                  <div className="relative w-12 h-12 rounded-2xl overflow-hidden border-2 border-amber-400 shrink-0 shadow-sm">
                    {astrologer.avatar ? (
                      <img
                        src={astrologer.avatar}
                        alt={astrologer.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-amber-100 flex items-center justify-center text-amber-800 font-bold text-base">
                        {astrologer.name.charAt(0)}
                      </div>
                    )}
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-lg text-slate-900 dark:text-white font-bold">{astrologer.name}</h3>
                      <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{astrologer.title}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {astrologer.experienceYears}+ years exp • Free Vedic Janam Kundli Consultation
                    </p>
                  </div>
                </div>
              </div>

              {/* Scrollable Form Body with Visible Scrollbar */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
                {/* Step 1: Select Consultation Mode */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 font-semibold">
                    1. Select Consultation Mode
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setConsultationType("chat")}
                      className={`h-20 p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                        consultationType === "chat"
                          ? "bg-amber-50 dark:bg-amber-950/40 border-amber-500 shadow-sm"
                          : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-slate-300"
                      }`}
                    >
                      <MessageSquare className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                      <span className="text-xs font-bold text-slate-900 dark:text-white">Live Chat</span>
                      <span className="text-[11px] text-amber-700 dark:text-amber-400 font-semibold">Free Consultation</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setConsultationType("audio")}
                      className={`h-20 p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                        consultationType === "audio"
                          ? "bg-amber-50 dark:bg-amber-950/40 border-amber-500 shadow-sm"
                          : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-slate-300"
                      }`}
                    >
                      <Phone className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                      <span className="text-xs font-bold text-slate-900 dark:text-white">Audio Voice Call</span>
                      <span className="text-[11px] text-amber-700 dark:text-amber-400 font-semibold">Free Consultation</span>
                    </button>
                  </div>
                </div>

                {/* Step 2: Instant vs Schedule */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 font-semibold">
                    2. Timing Preference
                  </label>
                  <div className="grid grid-cols-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 mb-3">
                    <button
                      type="button"
                      onClick={() => setSessionOption("instant")}
                      className={`h-10 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        sessionOption === "instant"
                          ? "bg-amber-400 text-slate-950 font-bold shadow-sm"
                          : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Instant Connect (Now)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSessionOption("schedule")}
                      className={`h-10 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        sessionOption === "schedule"
                          ? "bg-amber-400 text-slate-950 font-bold shadow-sm"
                          : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Schedule Slot</span>
                    </button>
                  </div>

                  {sessionOption === "schedule" && (
                    <div className="space-y-3 p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700">
                      <div>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-1">Pick Date:</span>
                        <div className="flex gap-2 overflow-x-auto pb-1">
                          {["Today", "Tomorrow", "In 2 Days", "In 3 Days"].map((d) => (
                            <button
                              key={d}
                              type="button"
                              onClick={() => setSelectedDate(d)}
                              className={`h-8 px-3 rounded-lg text-xs font-medium border shrink-0 inline-flex items-center justify-center transition-all cursor-pointer ${
                                selectedDate === d
                                  ? "bg-amber-100 dark:bg-amber-950/60 border-amber-400 text-amber-900 dark:text-amber-300 font-bold"
                                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900"
                              }`}
                            >
                              {d}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-1">Pick Time Slot:</span>
                        <div className="grid grid-cols-3 gap-1.5">
                          {TIME_SLOTS.slice(0, 6).map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={`h-9 text-[11px] rounded-lg border font-medium inline-flex items-center justify-center transition-all cursor-pointer ${
                                selectedSlot === slot
                                  ? "bg-amber-100 dark:bg-amber-950/60 border-amber-400 text-amber-900 dark:text-amber-300 font-bold"
                                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900"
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
                  <label className="block text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 font-semibold">
                    3. Select Duration
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {DURATION_OPTIONS.map((opt) => (
                      <button
                        key={opt.mins}
                        type="button"
                        onClick={() => setDurationMins(opt.mins)}
                        className={`h-16 p-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center cursor-pointer ${
                          durationMins === opt.mins
                            ? "bg-amber-50 dark:bg-amber-950/40 border-amber-400 text-slate-900 dark:text-white shadow-sm"
                            : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-300"
                        }`}
                      >
                        <span className="block text-sm font-bold text-slate-900 dark:text-white">{opt.label}</span>
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">Free</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 4: Kundli Sharing */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5 font-semibold">
                    4. Attach Kundli for Consultation
                  </label>
                  {savedKundlis.length > 0 ? (
                    <select
                      value={selectedKundliId}
                      onChange={(e) => setSelectedKundliId(e.target.value)}
                      className="w-full h-11 px-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-xs focus:outline-none focus:border-amber-400 focus:bg-white dark:focus:bg-slate-900 transition-colors"
                    >
                      {savedKundlis.map((k) => (
                        <option key={k.id} value={k.id}>
                          {k.birthDetails.name} — ({k.birthDetails.dob}, {k.birthDetails.pob})
                        </option>
                      ))}
                    </select>
                  ) : (
                    <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                      No saved Kundli. Astrologer will take birth details during the session.
                    </p>
                  )}
                </div>
              </div>

              {/* Fixed Sticky Footer: Summary & CTA Button */}
              <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 shrink-0 space-y-3">
                <div className="flex justify-between items-center text-xs text-slate-600 dark:text-slate-300 px-1">
                  <div>
                    <span>Consultation: </span>
                    <strong className="text-slate-900 dark:text-white capitalize">
                      {consultationType === "chat" ? "Live Chat" : "Audio Call"} ({durationMins} mins)
                    </strong>
                  </div>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800">
                    100% Free (निःशुल्क)
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmBooking}
                  className="w-full h-12 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-sm shadow-md active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {sessionOption === "instant" ? "Confirm & Start Free Session" : "Confirm & Schedule Free Appointment"}
                  </span>
                </button>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
