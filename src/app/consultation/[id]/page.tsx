"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Phone,
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Send,
  Sun,
  Compass,
  User,
  Clock,
  ShieldCheck,
  FileText,
  X,
  Star,
  CheckCircle2,
  RefreshCw,
  Info,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ASTROLOGERS, Astrologer } from "@/data/astrologyData";
import KundliChart from "@/components/kundli/KundliChart";
import PlanetaryTable from "@/components/kundli/PlanetaryTable";

interface ChatMessage {
  id: string;
  sender: "user" | "astrologer";
  text: string;
  timestamp: string;
}

const PRESET_QUESTIONS = [
  "When will I experience a major career breakthrough?",
  "What does my chart say about marriage timing and compatibility?",
  "Are there specific remedies for my ongoing Rahu/Saturn phase?",
  "Which energized gemstone or rudraksha should I wear?"
];

function ConsultationContent() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const { user, walletBalance, savedKundlis, bookings, updateBookingStatus } = useAuth();

  const bookingId = (params?.id as string) || "BOK-9421";
  const consultationTypeParam = searchParams.get("type") as "chat" | "audio" | null;
  const consultationType: "chat" | "audio" = consultationTypeParam === "audio" ? "audio" : "chat";

  // Match booking or default to primary astrologer
  const existingBooking = bookings.find((b) => b.id === bookingId);
  const astrologer: Astrologer = existingBooking?.astrologer || ASTROLOGERS[0];
  const userKundli = savedKundlis[0];

  // Session duration timer (starts from 15 mins)
  const initialSeconds = (existingBooking?.durationMinutes || 15) * 60;
  const [secondsRemaining, setSecondsRemaining] = useState<number>(initialSeconds);
  const [isSessionActive, setIsSessionActive] = useState<boolean>(true);
  const [isSummaryOpen, setIsSummaryOpen] = useState<boolean>(false);
  const [rating, setRating] = useState<number>(5);

  // Drawer states
  const [isKundliDrawerOpen, setIsKundliDrawerOpen] = useState<boolean>(false);
  const [isInCallChatOpen, setIsInCallChatOpen] = useState<boolean>(false);

  // Audio controls
  const [isMicMuted, setIsMicMuted] = useState<boolean>(false);
  const [isSpeakerMuted, setIsSpeakerMuted] = useState<boolean>(false);

  // Chat state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg-1",
      sender: "astrologer",
      text: `Namaste ${user?.name || "Akshay ji"}! I am ${astrologer.name}. I have your Janam Kundli open. Your planetary placements show a strong Jupiter influence. What primary life question would you like to explore today?`,
      timestamp: "Just now"
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isAstrologerTyping, setIsAstrologerTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Countdown timer
  useEffect(() => {
    if (!isSessionActive || secondsRemaining <= 0) return;
    const interval = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          setIsSessionActive(false);
          setIsSummaryOpen(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isSessionActive, secondsRemaining]);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isAstrologerTyping]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage("");

    // Simulate intelligent Vedic astrologer response
    setIsAstrologerTyping(true);
    setTimeout(() => {
      setIsAstrologerTyping(false);
      let reply = "";
      const lower = text.toLowerCase();
      if (lower.includes("career") || lower.includes("job") || lower.includes("breakthrough")) {
        reply = `Looking at your 10th house of Karma, the sub-period (Antardasha) will shift favorably in the upcoming months. Focus on upgrading skills now; an advantageous promotion or career offer will solidify soon.`;
      } else if (lower.includes("marriage") || lower.includes("relationship") || lower.includes("love")) {
        reply = `Your 7th house lord is well-aspected by Venus. The timing for significant relationship developments is strongly indicated. I recommend fasting on Fridays or offering white sweets to foster marital harmony.`;
      } else if (lower.includes("gemstone") || lower.includes("rudraksha") || lower.includes("stone")) {
        reply = `Based on your Ascendant, wearing an energised ${userKundli?.luckyAttributes.gemstone || "Yellow Sapphire or Red Coral"} on a favorable morning will strengthen your mental fortitude and attract prosperity.`;
      } else if (lower.includes("rahu") || lower.includes("saturn") || lower.includes("remedies")) {
        reply = `For planetary balance, light a mustard oil lamp under a Peepal tree on Saturdays and chant the Gayatri Mantra 11 times every sunrise. You will notice clarity within 21 days.`;
      } else {
        reply = `I have examined this in your Lagna chart. The transiting planets are aligning to relieve current friction. Remain patient and maintain your daily spiritual routine. Is there any particular date or milestone you want me to calculate?`;
      }

      const replyMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: "astrologer",
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, replyMsg]);
    }, 1800);
  };

  const handleEndSession = () => {
    if (confirm("Are you sure you want to conclude this consultation?")) {
      setIsSessionActive(false);
      if (existingBooking) {
        updateBookingStatus(existingBooking.id, "Completed");
      }
      setIsSummaryOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Top Consultation Navigation Header */}
      <header className="bg-surface/95 border-b border-white/10 px-4 sm:px-6 py-3.5 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Astrologer Identity */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 rounded-2xl overflow-hidden border border-primary/40 flex items-center justify-center text-primary shadow-md bg-primary/20">
                {astrologer.avatar ? (
                  <img src={astrologer.avatar} alt={astrologer.name} className="w-full h-full object-cover" />
                ) : (
                  <Sun className="w-5 h-5 text-accent" />
                )}
              </div>
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-background animate-pulse" />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-serif text-sm sm:text-base font-bold text-white truncate max-w-[130px] sm:max-w-none">{astrologer.name}</h3>
                <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
              </div>
              <p className="text-[10px] sm:text-[11px] text-text-secondary truncate">
                {consultationType === "chat" ? "💬 Live Chat" : "📞 HD Voice Call"}
              </p>
            </div>
          </div>

          {/* Session Controls & Timer */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {/* Live Timer */}
            <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-surface-elevated border border-primary/30 text-accent">
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary animate-spin-slow shrink-0" />
              <span className="font-mono text-xs sm:text-sm font-bold">{formatTime(secondsRemaining)}</span>
            </div>

            {/* Free consultation badge */}
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-accent" />
              <span>Free Session</span>
            </div>

            {/* Kundli Drawer Toggle */}
            <button
              onClick={() => setIsKundliDrawerOpen(true)}
              className="p-2 sm:px-3 sm:py-1.5 bg-primary/20 hover:bg-primary/30 border border-primary/40 text-accent rounded-xl text-xs font-medium transition-colors flex items-center gap-1.5"
              title="View Kundli"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View Kundli</span>
            </button>

            {/* End Call / Chat Button */}
            <button
              onClick={handleEndSession}
              className="p-2 sm:px-3.5 sm:py-1.5 bg-red-600/90 hover:bg-red-600 text-white rounded-xl text-xs font-semibold shadow-md shadow-red-600/20 transition-all flex items-center gap-1.5"
              title="End Session"
            >
              <PhoneOff className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">End Session</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Consultation Stage */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 flex flex-col">
        {/* ================= MODE 1: CHAT ================= */}
        {consultationType === "chat" && (
          <div className="flex-1 flex flex-col bg-surface/80 border border-primary/20 rounded-2xl sm:rounded-3xl backdrop-blur-xl shadow-2xl overflow-hidden h-[calc(100dvh-130px)] sm:h-[calc(100vh-140px)]">
            {/* Chat Messages Log */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {messages.map((msg) => {
                const isUser = msg.sender === "user";
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-3 max-w-xl ${isUser ? "ml-auto justify-end" : "mr-auto justify-start"}`}
                  >
                    {!isUser && (
                      <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/30 flex items-center justify-center text-primary shrink-0 self-end mb-1 bg-primary/20">
                        {astrologer.avatar ? (
                          <img src={astrologer.avatar} alt={astrologer.name} className="w-full h-full object-cover" />
                        ) : (
                          <Sun className="w-4 h-4 text-accent" />
                        )}
                      </div>
                    )}
                    <div>
                      <div
                        className={`px-4 py-3 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                          isUser
                            ? "bg-gradient-to-r from-primary to-accent text-white rounded-br-none shadow-md shadow-primary/20"
                            : "bg-surface-elevated text-white rounded-bl-none border border-white/10"
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className={`block text-[10px] text-text-secondary mt-1 px-1 ${isUser ? "text-right" : "text-left"}`}>
                        {msg.timestamp}
                      </span>
                    </div>
                  </motion.div>
                );
              })}

              {isAstrologerTyping && (
                <div className="flex items-center gap-2 text-text-secondary text-xs italic">
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce delay-100" />
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce delay-200" />
                  <span>{astrologer.name} is calculating planetary positions...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Question Chips */}
            <div className="px-4 py-2 bg-surface-elevated/70 border-t border-white/5 flex gap-2 overflow-x-auto scrollbar-none">
              {PRESET_QUESTIONS.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  className="px-3 py-1.5 rounded-full bg-surface border border-white/10 hover:border-primary/40 text-[11px] text-text-secondary hover:text-white whitespace-nowrap transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 sm:p-4 bg-surface border-t border-white/10 flex items-center gap-3"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Type your question for the Astrologer..."
                className="flex-1 h-12 px-4 bg-surface-elevated border border-white/10 rounded-2xl text-white text-sm focus:outline-none focus:border-primary transition-colors"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim()}
                className="w-12 h-12 flex items-center justify-center bg-gradient-to-r from-primary to-accent text-white rounded-2xl shadow-md shadow-primary/20 hover:opacity-95 active:scale-95 disabled:opacity-40 transition-all shrink-0"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        )}

        {/* ================= MODE 2: AUDIO CALL ================= */}
        {consultationType === "audio" && (
          <div className="flex-1 flex flex-col items-center justify-between bg-surface/90 border border-primary/20 rounded-3xl p-6 sm:p-12 backdrop-blur-xl shadow-2xl relative overflow-hidden">
            <div className="text-center space-y-1">
              <span className="inline-flex items-center gap-2 text-xs text-primary font-semibold uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full border border-primary/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                256-Bit Encrypted Audio Stream
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-white mt-2">{astrologer.name}</h2>
              <p className="text-xs text-text-secondary">{astrologer.title} • {astrologer.experienceYears} Years Exp</p>
            </div>

            {/* Glowing Audio Waves Animation */}
            <div className="relative my-8 flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.25, 1], opacity: [0.15, 0.4, 0.15] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute w-64 h-64 rounded-full bg-primary/20 blur-xl"
              />
              <motion.div
                animate={{ scale: [1, 1.45, 1], opacity: [0.1, 0.25, 0.1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute w-80 h-80 rounded-full border border-primary/30"
              />
              <div className="w-36 h-36 rounded-full bg-surface-elevated border-4 border-primary shadow-[0_0_40px_rgba(229,133,59,0.4)] relative z-10 flex flex-col items-center justify-center text-center p-3">
                <Sun className="w-10 h-10 text-accent mb-1 animate-pulse" />
                <span className="font-serif text-xs font-bold text-white leading-tight">Vinod Kumar Joshi</span>
              </div>
            </div>

            {/* Live Audio Spectrum Bar Simulator */}
            <div className="flex items-center gap-1.5 h-8 mb-6">
              {[18, 32, 24, 45, 28, 55, 36, 48, 22, 60, 40, 20, 35].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{ height: isSpeakerMuted ? 4 : [h * 0.4, h, h * 0.6] }}
                  transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse", delay: i * 0.05 }}
                  className="w-1.5 bg-gradient-to-t from-primary to-accent rounded-full"
                />
              ))}
            </div>

            {/* Call Action Bar */}
            <div className="flex items-center gap-4 sm:gap-6 bg-surface-elevated/90 px-6 py-3.5 rounded-full border border-white/10 shadow-2xl">
              <button
                onClick={() => setIsMicMuted(!isMicMuted)}
                className={`w-12 h-12 rounded-full border transition-all flex items-center justify-center ${
                  isMicMuted
                    ? "bg-red-500/20 text-red-400 border-red-500/40"
                    : "bg-surface hover:bg-white/10 text-white border-white/10"
                }`}
                title={isMicMuted ? "Unmute Mic" : "Mute Mic"}
              >
                {isMicMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5 text-primary" />}
              </button>

              <button
                onClick={() => setIsSpeakerMuted(!isSpeakerMuted)}
                className={`w-12 h-12 rounded-full border transition-all flex items-center justify-center ${
                  isSpeakerMuted
                    ? "bg-amber-500/20 text-amber-400 border-amber-500/40"
                    : "bg-surface hover:bg-white/10 text-white border-white/10"
                }`}
                title={isSpeakerMuted ? "Unmute Speaker" : "Mute Speaker"}
              >
                {isSpeakerMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 text-accent" />}
              </button>

              <button
                onClick={() => setIsInCallChatOpen(true)}
                className="w-12 h-12 rounded-full bg-surface hover:bg-white/10 text-white border border-white/10 transition-colors flex items-center justify-center"
                title="Open In-Call Chat"
              >
                <MessageSquare className="w-5 h-5 text-primary" />
              </button>

              <button
                onClick={handleEndSession}
                className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30 transition-transform hover:scale-105 flex items-center justify-center"
                title="End Audio Call"
              >
                <PhoneOff className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Slide-out Kundli Drawer */}
      <AnimatePresence>
        {isKundliDrawerOpen && userKundli && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsKundliDrawerOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-2xl bg-surface-elevated border-l border-primary/30 h-full p-6 overflow-y-auto shadow-2xl z-10 space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <h3 className="font-serif text-xl text-white">Attached Janam Kundli</h3>
                  <p className="text-xs text-text-secondary">{userKundli.birthDetails.name} ({userKundli.birthDetails.dob})</p>
                </div>
                <button
                  onClick={() => setIsKundliDrawerOpen(false)}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <KundliChart kundli={userKundli} />
              <PlanetaryTable kundli={userKundli} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* In-Call Chat Drawer (for Audio mode) */}
      <AnimatePresence>
        {isInCallChatOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsInCallChatOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md bg-surface-elevated border-l border-primary/30 h-full p-5 flex flex-col shadow-2xl z-10"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                <h4 className="font-serif text-lg text-white">In-Call Messages</h4>
                <button onClick={() => setIsInCallChatOpen(false)} className="p-1.5 text-white/70 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`p-3 rounded-2xl text-xs ${
                      m.sender === "user" ? "bg-primary text-white ml-6" : "bg-surface text-white mr-6 border border-white/10"
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="mt-4 flex gap-2"
              >
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Type message..."
                  className="flex-1 px-3 py-2 bg-surface border border-white/10 rounded-xl text-xs text-white"
                />
                <button type="submit" className="px-4 py-2 bg-primary text-white rounded-xl text-xs">
                  Send
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Session Completed Summary & Rating Modal */}
      <AnimatePresence>
        {isSummaryOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-surface-elevated border border-primary/30 rounded-3xl p-6 sm:p-8 shadow-2xl text-foreground z-10 text-center space-y-5"
            >
              <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto border border-green-500/30">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div>
                <h3 className="font-serif text-2xl text-white">Consultation Concluded</h3>
                <p className="text-xs text-text-secondary mt-1">
                  Thank you for consulting with {astrologer.name}.
                </p>
              </div>

              {/* Summary stats */}
              <div className="p-4 bg-surface rounded-2xl border border-white/10 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[10px] text-text-secondary uppercase tracking-wider block">Duration</span>
                  <span className="text-sm font-bold text-white">15 Minutes</span>
                </div>
                <div>
                  <span className="text-[10px] text-text-secondary uppercase tracking-wider block">Charges</span>
                  <span className="text-sm font-bold text-emerald-400">100% Free (निःशुल्क)</span>
                </div>
              </div>

              {/* Star Rating */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2 font-semibold">
                  Rate Your Experience
                </label>
                <div className="flex justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          star <= rating ? "fill-accent text-accent" : "text-white/20"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Astrologer prescribed remedy note */}
              <div className="p-3 bg-primary/10 border border-primary/30 rounded-2xl text-left text-xs space-y-1">
                <span className="text-[10px] uppercase font-bold text-primary block">Astrologer&apos;s Prescription:</span>
                <p className="text-white/90">
                  Daily Surya Arghya in copper vessel + chant Gayatri Mantra 11 times. Keep positive thoughts.
                </p>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  onClick={() => router.push("/kundli")}
                  className="flex-1 py-3 bg-surface hover:bg-surface-elevated border border-white/10 text-white rounded-xl text-xs font-semibold transition-colors"
                >
                  View My Kundli
                </button>
                <button
                  onClick={() => router.push("/bookings")}
                  className="flex-1 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-xl text-xs font-semibold shadow-md shadow-primary/20 hover:opacity-95 transition-opacity"
                >
                  My Appointments
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ConsultationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background flex items-center justify-center text-accent">Loading Consultation Room...</div>}>
      <ConsultationContent />
    </Suspense>
  );
}
