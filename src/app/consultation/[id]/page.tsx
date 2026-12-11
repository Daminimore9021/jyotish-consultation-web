"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  MessageSquare,
  Phone,
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Send,
  Clock,
  ShieldCheck,
  FileText,
  X,
  Star,
  CheckCircle2,
  RefreshCw,
  Wifi,
  WifiOff,
  AlertCircle,
} from "lucide-react";
import { useAuth, ChatMessage } from "@/context/AuthContext";
import KundliChart from "@/components/kundli/KundliChart";
import PlanetaryTable from "@/components/kundli/PlanetaryTable";

const PRESET_QUESTIONS = [
  "When will I experience a major career breakthrough?",
  "What does my chart say about marriage timing?",
  "Are there simple remedies for my ongoing Saturn phase?",
];

type AudioCallState =
  | "checking-mic"
  | "permission-denied"
  | "ringing"
  | "connecting"
  | "connected"
  | "ended";

function ConsultationContent() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const {
    user,
    astrologer,
    savedKundlis,
    bookings,
    updateBookingStatus,
    appendConsultationMessage,
    submitFeedback,
  } = useAuth();

  const bookingId = (params?.id as string) || "SES-9421";
  const typeParam = searchParams.get("type");
  const existingBooking = bookings.find((b) => b.id === bookingId);
  const consultationType: "chat" | "audio" =
    typeParam === "audio" || existingBooking?.type === "audio" ? "audio" : "chat";

  const userKundli = savedKundlis[0];

  // Display-only elapsed timer (NEVER for billing)
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(
    existingBooking?.status === "Completed" ? existingBooking.durationSeconds : 0
  );
  const [isSessionActive, setIsSessionActive] = useState<boolean>(
    existingBooking?.status !== "Completed"
  );
  const [isSummaryOpen, setIsSummaryOpen] = useState<boolean>(false);

  // Feedback form state (Optional)
  const [rating, setRating] = useState<number>(5);
  const [feedbackComment, setFeedbackComment] = useState<string>("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false);

  // Kundli drawer & network indicator
  const [isKundliDrawerOpen, setIsKundliDrawerOpen] = useState<boolean>(false);
  const [isOfflineSim, setIsOfflineSim] = useState<boolean>(false);

  // Audio call state machine
  const [audioState, setAudioState] = useState<AudioCallState>(
    consultationType === "audio"
      ? existingBooking?.status === "Completed"
        ? "ended"
        : "checking-mic"
      : "connected"
  );
  const [isMicMuted, setIsMicMuted] = useState<boolean>(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState<boolean>(true);
  const streamRef = useRef<MediaStream | null>(null);

  // Chat messages
  const [localMessages, setLocalMessages] = useState<ChatMessage[]>(
    existingBooking?.messages && existingBooking.messages.length > 0
      ? existingBooking.messages
      : [
          {
            id: "msg-init",
            sender: "astrologer",
            text: `Namaste ${user?.name || "ji"}! I am ${astrologer.name}. Your consultation is private and one-to-one. Please share your question.`,
            timestamp: "Just now",
            deliveryStatus: "sent",
          },
        ]
  );
  const [inputMessage, setInputMessage] = useState("");
  const [isAstrologerTyping, setIsAstrologerTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mic permission & call state progression for Audio Call
  const startMicAndCall = async () => {
    setAudioState("checking-mic");
    try {
      if (typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
      }
      setAudioState("ringing");
    } catch {
      setAudioState("permission-denied");
    }
  };

  useEffect(() => {
    if (consultationType === "audio" && isSessionActive) {
      startMicAndCall();
    }
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, [consultationType]);

  useEffect(() => {
    if (audioState === "ringing") {
      const t1 = setTimeout(() => setAudioState("connecting"), 1500);
      return () => clearTimeout(t1);
    }
    if (audioState === "connecting") {
      const t2 = setTimeout(() => setAudioState("connected"), 1200);
      return () => clearTimeout(t2);
    }
  }, [audioState]);

  // Display-only duration counter
  useEffect(() => {
    if (!isSessionActive) return;
    if (consultationType === "audio" && audioState !== "connected") return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isSessionActive, consultationType, audioState]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [localMessages, isAstrologerTyping]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleToggleMic = () => {
    const nextMuted = !isMicMuted;
    setIsMicMuted(nextMuted);
    streamRef.current?.getAudioTracks().forEach((t) => {
      t.enabled = !nextMuted;
    });
  };

  const generateReplyText = (text: string) => {
    const lower = text.toLowerCase();
    if (lower.includes("career") || lower.includes("job")) {
      return "Examining your 10th house of Karma, steady upward growth builds over the coming months. Stay consistent with morning Surya Arghya.";
    }
    if (lower.includes("marriage") || lower.includes("love")) {
      return "Your 7th house placement supports mutual harmony. Patience and clear communication will guide timing smoothly.";
    }
    if (lower.includes("remed") || lower.includes("saturn") || lower.includes("rahu")) {
      return "Simple practical remedy: practice 5 minutes of quiet Gayatri mantra daily and help elders sincerely on Saturdays.";
    }
    return "Thank you for sharing this clearly. Based on your Vedic chart, steady clarity is emerging. Feel free to share any specific date or concern.";
  };

  const handleSendMessage = (presetText?: string) => {
    const text = (presetText ?? inputMessage).trim();
    if (!text || !isSessionActive) return;

    const msgId = `msg-${Date.now()}`;
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const newMsg: ChatMessage = {
      id: msgId,
      sender: "user",
      text,
      timestamp,
      deliveryStatus: isOfflineSim ? "failed" : "sending",
    };

    setLocalMessages((prev) => [...prev, newMsg]);
    if (!presetText) setInputMessage("");

    if (isOfflineSim) {
      return;
    }

    setTimeout(() => {
      const sentMsg: ChatMessage = { ...newMsg, deliveryStatus: "sent" };
      setLocalMessages((prev) => prev.map((m) => (m.id === msgId ? sentMsg : m)));
      if (existingBooking) appendConsultationMessage(existingBooking.id, sentMsg);

      setIsAstrologerTyping(true);
      setTimeout(() => {
        setIsAstrologerTyping(false);
        const replyMsg: ChatMessage = {
          id: `msg-${Date.now() + 1}`,
          sender: "astrologer",
          text: generateReplyText(text),
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          deliveryStatus: "sent",
        };
        setLocalMessages((prev) => [...prev, replyMsg]);
        if (existingBooking) appendConsultationMessage(existingBooking.id, replyMsg);
      }, 1200);
    }, 350);
  };

  const handleRetryMessage = (failedMsg: ChatMessage) => {
    setIsOfflineSim(false);
    const resent: ChatMessage = { ...failedMsg, deliveryStatus: "sent" };
    setLocalMessages((prev) => prev.map((m) => (m.id === failedMsg.id ? resent : m)));
    if (existingBooking) appendConsultationMessage(existingBooking.id, resent);
  };

  const handleEndSession = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    setIsSessionActive(false);
    if (consultationType === "audio") {
      setAudioState("ended");
    }
    if (existingBooking) {
      updateBookingStatus(existingBooking.id, "Completed", elapsedSeconds);
    }
    setIsSummaryOpen(true);
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    submitFeedback(bookingId, rating, feedbackComment);
    setFeedbackSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[var(--surface-alt)] text-[var(--ink)] flex flex-col">
      {/* Top Bar */}
      <header className="bg-[var(--card)] border-b border-[var(--line)] px-4 sm:px-6 lg:px-10 py-3.5 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={astrologer.avatar}
              alt={astrologer.name}
              className="w-11 h-11 rounded-2xl object-cover border border-[var(--line)] shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="text-[16px] font-semibold text-[var(--ink)] truncate">
                  {astrologer.name}
                </h2>
                <ShieldCheck className="w-4 h-4 text-[#2cb459] shrink-0" />
              </div>
              <p className="text-[12px] text-[var(--ink-muted)]">
                {consultationType === "chat" ? "One-to-One Text Chat" : "One-to-One Audio Call"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Display-Only Session Timer (Zero Billing) */}
            <div
              className="astro-pill inline-flex items-center gap-2 !bg-[var(--surface-alt)] text-[13px] font-semibold"
              title="Session duration timer (display only; no billing)"
            >
              <Clock className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
              <span className="font-mono">{formatTime(elapsedSeconds)}</span>
            </div>

            {consultationType === "chat" && (
              <button
                type="button"
                onClick={() => setIsOfflineSim(!isOfflineSim)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--line)] bg-[var(--card)] text-[12px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                title="Toggle simulated network state"
              >
                {isOfflineSim ? (
                  <>
                    <WifiOff className="w-3.5 h-3.5 text-[#d94b3d]" />
                    <span className="text-[#d94b3d]">Reconnecting</span>
                  </>
                ) : (
                  <>
                    <Wifi className="w-3.5 h-3.5 text-[#2cb459]" />
                    <span>Connected</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsKundliDrawerOpen(true)}
              className="astro-pill inline-flex items-center gap-1.5 text-[13px] font-medium hover:bg-[#f7ee7a] transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
              <span className="hidden sm:inline">Birth Chart</span>
            </button>

            {isSessionActive ? (
              <button
                type="button"
                onClick={handleEndSession}
                className="px-4 py-2 rounded-full bg-[#d94b3d] hover:opacity-95 text-white text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <PhoneOff className="w-3.5 h-3.5" />
                <span>End</span>
              </button>
            ) : (
              <Link href="/bookings" className="btn-secondary !min-h-[38px] !py-1.5 !px-4 !text-[13px]">
                History
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 flex flex-col">
        {/* CHAT CONSULTATION MODE */}
        {consultationType === "chat" && (
          <div className="flex-1 flex flex-col bg-[var(--card)] border border-[var(--line)] rounded-2xl shadow-sm overflow-hidden h-[calc(100dvh-140px)]">
            {isOfflineSim && (
              <div className="px-4 py-2 bg-[#d94b3d]/10 border-b border-[#d94b3d]/20 text-[12px] text-[#d94b3d] font-medium flex items-center justify-between">
                <span>Network disconnected. Messages sent now will allow one-click retry.</span>
                <button
                  type="button"
                  onClick={() => setIsOfflineSim(false)}
                  className="underline font-semibold cursor-pointer"
                >
                  Reconnect
                </button>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {localMessages.map((msg) => {
                const isUser = msg.sender === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col max-w-lg ${
                      isUser ? "ml-auto items-end" : "mr-auto items-start"
                    }`}
                  >
                    <div
                      className={`px-4 py-3 rounded-2xl text-[14px] leading-[21px] border ${
                        isUser
                          ? "bg-[#f7ee7a] text-[#1a1208] border-[#c97812]/20 rounded-br-none"
                          : "bg-[var(--surface-alt)] text-[var(--ink)] border-[var(--line)] rounded-bl-none"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-[11px] text-[var(--ink-muted)]">
                      <span>{msg.timestamp}</span>
                      {isUser && msg.deliveryStatus === "sending" && <span>Sending...</span>}
                      {isUser && msg.deliveryStatus === "sent" && (
                        <span className="text-[#2cb459]">Sent</span>
                      )}
                      {isUser && msg.deliveryStatus === "failed" && (
                        <button
                          type="button"
                          onClick={() => handleRetryMessage(msg)}
                          className="text-[#d94b3d] font-semibold inline-flex items-center gap-1 underline cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3" />
                          Retry
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}

              {isAstrologerTyping && (
                <div className="text-[13px] text-[var(--ink-muted)] italic">
                  {astrologer.name} is typing...
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {isSessionActive ? (
              <div className="p-4 border-t border-[var(--line)] bg-[var(--surface-alt)]/50 space-y-3">
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {PRESET_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleSendMessage(q)}
                      className="px-3 py-1.5 rounded-full bg-[var(--card)] border border-[var(--line)] text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[#c97812] whitespace-nowrap cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-2.5"
                >
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Write your message..."
                    className="flex-1 h-12 px-4 rounded-full bg-[var(--card)] border border-[var(--line)] text-[14px] text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:border-[#c97812] focus:ring-2 focus:ring-[#f7ee7a]"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="btn-primary !min-h-[48px] !px-6"
                  >
                    <Send className="w-4 h-4" />
                    <span className="hidden sm:inline">Send</span>
                  </button>
                </form>
              </div>
            ) : (
              <div className="p-4 border-t border-[var(--line)] bg-[var(--surface-alt)] text-center text-[13px] text-[var(--ink-muted)]">
                This chat session is closed (read-only transcript).
              </div>
            )}
          </div>
        )}

        {/* AUDIO CALL CONSULTATION MODE */}
        {consultationType === "audio" && (
          <div className="flex-1 flex items-center justify-center">
            <div className="astro-card w-full max-w-lg text-center space-y-6">
              <div className="relative w-28 h-28 mx-auto">
                <img
                  src={astrologer.avatar}
                  alt={astrologer.name}
                  className="w-full h-full rounded-full object-cover border-2 border-[#f7ee7a]"
                />
                {audioState === "connected" && (
                  <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-[#2cb459] border-2 border-white" />
                )}
              </div>

              <div>
                <h3 className="text-[23px] font-medium text-[var(--ink)]">{astrologer.name}</h3>
                <p className="text-[14px] text-[var(--ink-muted)] mt-1">
                  {audioState === "checking-mic" && "Checking microphone permission..."}
                  {audioState === "permission-denied" && "Microphone access denied"}
                  {audioState === "ringing" && "Ringing Vinod Kumar Joshi..."}
                  {audioState === "connecting" && "Connecting private audio channel..."}
                  {audioState === "connected" && "Connected · HD Voice Audio (Display Timer Only)"}
                  {audioState === "ended" && "Audio Call Ended"}
                </p>
              </div>

              {/* Display-only Call Duration */}
              <div className="text-[34px] font-semibold font-mono text-[var(--ink)]">
                {formatTime(elapsedSeconds)}
              </div>

              {/* Mic permission denied guidance */}
              {audioState === "permission-denied" ? (
                <div className="p-4 rounded-2xl bg-[var(--surface-alt)] border border-[#d94b3d]/30 text-left space-y-3">
                  <div className="flex items-start gap-2.5 text-[13px] text-[#d94b3d]">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      Please allow microphone access in your browser site settings to place a voice call.
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={startMicAndCall}
                      className="btn-primary !min-h-[40px] !py-2 !px-4 !text-[13px]"
                    >
                      Retry Microphone Check
                    </button>
                    <button
                      type="button"
                      onClick={() => setAudioState("connected")}
                      className="btn-secondary !min-h-[40px] !py-2 !px-4 !text-[13px]"
                    >
                      Continue Preview Call
                    </button>
                  </div>
                </div>
              ) : (
                audioState !== "ended" && (
                  <div className="flex items-center justify-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={handleToggleMic}
                      className={`w-14 h-14 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                        isMicMuted
                          ? "bg-[var(--ink)] text-[var(--card)] border-[var(--ink)]"
                          : "bg-[var(--surface-alt)] text-[var(--ink)] border-[var(--line)]"
                      }`}
                      aria-label={isMicMuted ? "Unmute microphone" : "Mute microphone"}
                      title={isMicMuted ? "Unmute" : "Mute"}
                    >
                      {isMicMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                    </button>

                    <button
                      type="button"
                      onClick={handleEndSession}
                      className="w-16 h-16 rounded-full bg-[#d94b3d] hover:opacity-95 text-white flex items-center justify-center shadow-md cursor-pointer"
                      aria-label="End audio call"
                      title="End Call"
                    >
                      <PhoneOff className="w-6 h-6" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsSpeakerOn(!isSpeakerOn)}
                      className={`w-14 h-14 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                        !isSpeakerOn
                          ? "bg-[var(--ink)] text-[var(--card)] border-[var(--ink)]"
                          : "bg-[var(--surface-alt)] text-[var(--ink)] border-[var(--line)]"
                      }`}
                      aria-label="Toggle speaker"
                      title={isSpeakerOn ? "Speaker On" : "Speaker Off"}
                    >
                      {isSpeakerOn ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                    </button>
                  </div>
                )
              )}

              {audioState === "ended" && (
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setIsSummaryOpen(true)}
                    className="btn-primary !min-h-[44px] !py-2 !px-6 !text-[14px]"
                  >
                    Share Optional Feedback
                  </button>
                  <Link href="/" className="btn-secondary !min-h-[44px] !py-2 !px-6 !text-[14px]">
                    Return to Home
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Birth Chart Drawer */}
      {isKundliDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setIsKundliDrawerOpen(false)}
            className="fixed inset-0 bg-[#1a1208]/40 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-md bg-[var(--card)] border-l border-[var(--line)] h-full overflow-y-auto p-6 z-10 space-y-6">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
              <div>
                <h3 className="text-[20px] font-medium text-[var(--ink)]">Saved Birth Chart</h3>
                <p className="text-[12px] text-[var(--ink-muted)]">Shared privately during consultation</p>
              </div>
              <button
                type="button"
                onClick={() => setIsKundliDrawerOpen(false)}
                className="w-9 h-9 rounded-full bg-[var(--surface-alt)] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {userKundli ? (
              <div className="space-y-6">
                <KundliChart kundli={userKundli} />
                <PlanetaryTable kundli={userKundli} />
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-[var(--surface-alt)] text-center space-y-3">
                <p className="text-[14px] text-[var(--ink-muted)]">No saved birth details yet.</p>
                <Link href="/kundli" className="btn-primary !min-h-[40px] !py-2 !px-5 !text-[13px]">
                  Add Birth Details
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Optional Rating & Feedback Modal (Section 12) */}
      {isSummaryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-[#1a1208]/45 backdrop-blur-sm" />
          <div className="relative w-full max-w-md bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6 sm:p-8 shadow-xl z-10 text-center space-y-5">
            {feedbackSubmitted ? (
              <>
                <CheckCircle2 className="w-12 h-12 text-[#2cb459] mx-auto" />
                <h3 className="text-[23px] font-medium text-[var(--ink)]">Thank You for Your Feedback</h3>
                <p className="text-[14px] text-[var(--ink-muted)]">
                  Your consultation record ({formatTime(elapsedSeconds)}) is saved in History.
                </p>
                <div className="flex flex-col gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => router.push("/bookings")}
                    className="btn-primary w-full"
                  >
                    View Consultation History
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push("/")}
                    className="btn-secondary w-full"
                  >
                    Return Home
                  </button>
                </div>
              </>
            ) : (
              <form onSubmit={handleSubmitFeedback} className="space-y-4">
                <h3 className="text-[23px] font-medium text-[var(--ink)]">Consultation Completed</h3>
                <p className="text-[14px] text-[var(--ink-muted)]">
                  Session Duration (Display Only): <strong className="text-[var(--ink)]">{formatTime(elapsedSeconds)}</strong>
                </p>

                <div className="pt-2">
                  <p className="text-[13px] font-semibold text-[var(--ink)] mb-2">
                    Rate Your Experience (Optional)
                  </p>
                  <div className="flex justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setRating(s)}
                        className="p-1 cursor-pointer"
                        aria-label={`Rate ${s} stars`}
                      >
                        <Star
                          className={`w-7 h-7 ${
                            s <= rating ? "fill-[#c97812] text-[var(--accent-saffron)]" : "text-[var(--ink-muted)]/30"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  rows={3}
                  value={feedbackComment}
                  onChange={(e) => setFeedbackComment(e.target.value)}
                  placeholder="Share optional feedback about your session..."
                  className="w-full p-3.5 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px] text-[var(--ink)] focus:outline-none focus:border-[#c97812] focus:ring-2 focus:ring-[#f7ee7a]"
                />

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button type="submit" className="btn-primary flex-1 !min-h-[46px] !py-2">
                    Submit Feedback
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push("/")}
                    className="btn-secondary flex-1 !min-h-[46px] !py-2"
                  >
                    Skip &amp; Go Home
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ConsultationRoomPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--surface-alt)]" />}>
      <ConsultationContent />
    </Suspense>
  );
}
