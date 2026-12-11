"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MessageSquare,
  Phone,
  ShieldCheck,
  Clock,
  Globe,
  History,
  Bookmark,
  Heart,
  Briefcase,
  Sparkles,
  Sun,
  Compass,
  SlidersHorizontal,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import BookingModal from "@/components/booking/BookingModal";
import { MandalaSVG } from "@/components/ui/MandalaSVG";

const FLOATING_QUESTIONS = [
  "Will I get the promotion I'm hoping for this year?",
  "When do my planetary Dashas favor marriage?",
  "What simple remedies can calm my Saturn transit?",
];

interface ConsultationTopic {
  id: string;
  category: "Love" | "Career" | "Kundli" | "Remedies" | "Health" | "Prashana";
  title: string;
  subtitle: string;
  tags: string;
  note: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
}

const CONSULTATION_TOPICS: ConsultationTopic[] = [
  {
    id: "marriage-kundli",
    category: "Love",
    title: "Love & Marriage Timing",
    subtitle: "7th House · Kundli Milan",
    tags: "Hindi, English, Sanskrit",
    note: "One-to-one with Vinod Kumar Joshi",
    icon: Heart,
    iconColor: "text-rose-500",
  },
  {
    id: "career-dharma",
    category: "Career",
    title: "Career & Job Breakthrough",
    subtitle: "10th House · Mahadasha",
    tags: "Promotions, Role Change",
    note: "Parashari & Jaimini analysis",
    icon: Briefcase,
    iconColor: "text-amber-700 dark:text-amber-400",
  },
  {
    id: "janam-kundli",
    category: "Kundli",
    title: "Complete Janam Kundli",
    subtitle: "Lagna · Navamsa · Transits",
    tags: "Birth Chart Review",
    note: "Save birth details beforehand",
    icon: Compass,
    iconColor: "text-[#c97812]",
  },
  {
    id: "sade-sati-remedies",
    category: "Remedies",
    title: "Saturn, Rahu & Remedies",
    subtitle: "Shani Sade Sati · Manglik",
    tags: "Practical Vedic Upay",
    note: "Calm, fear-free guidance",
    icon: Sun,
    iconColor: "text-[#c97812]",
  },
  {
    id: "family-health",
    category: "Health",
    title: "Family Peace & Wellbeing",
    subtitle: "4th House · Moon Transit",
    tags: "Domestic Harmony",
    note: "Private Text Chat or Audio Call",
    icon: Sparkles,
    iconColor: "text-[#2cb459]",
  },
  {
    id: "prashana-clarity",
    category: "Prashana",
    title: "Immediate Decision Clarity",
    subtitle: "Prashana · Timing Guidance",
    tags: "No Exact Birth Time Needed",
    note: "Direct personal consultation",
    icon: Clock,
    iconColor: "text-[#c97812]",
  },
];

const TOPIC_PILLS = [
  { id: "All", label: "All" },
  { id: "Love", label: "Love & Marriage" },
  { id: "Career", label: "Career" },
  { id: "Kundli", label: "Kundli" },
  { id: "Remedies", label: "Remedies" },
  { id: "Health", label: "Family & Peace" },
  { id: "Prashana", label: "Decision Clarity" },
] as const;

export default function Hero({ initialMode = "chat" }: { initialMode?: "chat" | "audio" }) {
  const { user, astrologer } = useAuth();
  const { t } = useLanguage();

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingMode, setBookingMode] = useState<"chat" | "audio">(initialMode);
  const [selectedTopicNote, setSelectedTopicNote] = useState("");
  const [questionIndex, setQuestionIndex] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("All");
  const [modeFilter, setModeFilter] = useState<"all" | "chat" | "audio">("all");

  useEffect(() => {
    const timer = setInterval(() => {
      setQuestionIndex((prev) => (prev + 1) % FLOATING_QUESTIONS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const openConsultation = (mode: "chat" | "audio", topicTitle = "") => {
    setBookingMode(mode);
    setSelectedTopicNote(topicTitle);
    setIsBookingOpen(true);
  };

  const isOnline = astrologer.availability === "online";
  const isOffline = astrologer.availability === "offline";

  const statusBadge = {
    online: { label: "Online", dot: "bg-[#2cb459]" },
    busy: { label: "Busy", dot: "bg-[#c97812]" },
    "on-chat": { label: "On Chat", dot: "bg-[#c97812]" },
    "on-audio": { label: "On Audio", dot: "bg-[#c97812]" },
    offline: { label: "Offline", dot: "bg-[#8b7358]" },
  }[astrologer.availability];

  const filteredTopics = CONSULTATION_TOPICS.filter((topic) => {
    const matchesCat = selectedTopic === "All" || topic.category === selectedTopic;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      topic.title.toLowerCase().includes(q) ||
      topic.subtitle.toLowerCase().includes(q) ||
      topic.tags.toLowerCase().includes(q) ||
      astrologer.name.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-[var(--surface)] transition-colors">
      {/* ================= 1. ASTROTALK SUNLIT HERO BANNER (REPLICA LAYOUT) ================= */}
      <section className="relative overflow-hidden hero-sunlit-bg border-b border-[var(--line)] py-10 sm:py-14 px-4 sm:px-6 lg:px-10">
        {/* Rotating Sacred Zodiac Wheel + Sunlit Aura + Counter Orbit (Astrotalk Signature) */}
        <motion.div
          animate={{ scale: [1, 1.07, 1], opacity: [0.45, 0.75, 0.45] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute right-2 -top-10 sm:right-8 sm:-top-8 w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] rounded-full bg-[#f7ee7a]/40 dark:bg-[#f7ee7a]/15 blur-3xl"
        />

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 72, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -right-24 -top-24 sm:-right-10 sm:-top-16 w-[340px] h-[340px] sm:w-[470px] sm:h-[470px] text-[#c97812]/40 dark:text-[#f7ee7a]/28"
        >
          <MandalaSVG className="w-full h-full" />
        </motion.div>

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none hidden sm:block absolute right-14 top-6 w-[250px] h-[250px] rounded-full border border-dashed border-[#c97812]/30 dark:border-[#f7ee7a]/25"
        />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-3"
          >
            <div className="flex flex-wrap items-center gap-2 font-utility text-[12px] tracking-wider uppercase text-[var(--accent-saffron)] font-semibold">
              <Link href="/" className="hover:underline">
                {t.navHome}
              </Link>
              <span>›</span>
              <span>{t.breadcrumbConsult}</span>
              {user && (
                <span className="ml-1 px-2.5 py-0.5 rounded-full bg-[var(--card)] border border-[var(--line)] text-[var(--ink)] normal-case tracking-normal">
                  Namaste, {user.name}
                </span>
              )}
            </div>

            <h1 className="text-[34px] sm:text-[48px] xl:text-[56px] leading-[1.14] tracking-[-1.2px] font-semibold text-[var(--ink)]">
              {t.heroHeadingLine1}{" "}
              <span className="text-[var(--accent-saffron)]">{t.heroHeadingLine2}</span>
            </h1>

            <p className="text-[15px] sm:text-[16px] leading-[24px] sm:leading-[26px] text-[var(--ink-muted)] max-w-2xl">
              {t.heroSubtitle}
            </p>
          </motion.div>

          {/* Right Floating Speech Bubble (Astrotalk Levitation + Live Question Switch) */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: [0, -7, 0] }}
              transition={{
                opacity: { duration: 0.45 },
                scale: { duration: 0.45 },
                y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
              }}
              className="relative bg-[var(--card)]/95 backdrop-blur-sm border border-[var(--line)] rounded-2xl px-5 py-4 shadow-[0_12px_32px_rgba(201,120,18,0.12)] max-w-xs w-full sm:w-auto"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2cb459] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2cb459]" />
                </span>
                <span className="font-utility text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-saffron)]">
                  Ask {astrologer.name}
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={questionIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.32 }}
                  className="text-[14px] font-medium text-[var(--ink)] leading-snug"
                >
                  &ldquo;{FLOATING_QUESTIONS[questionIndex]}&rdquo;
                </motion.p>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= 2. TWO-COLUMN ASTROTALK WORKSPACE (SCREENSHOT REPLICA) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 -mt-4 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT MAIN COLUMN (8 cols): Search Bar + Filter Chips + Single Astrologer & Topic Cards */}
          <div className="lg:col-span-8 space-y-6">
            {/* Search & Topic Filter Toolbar (Screenshot Style) */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-[var(--ink-muted)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full h-11 pl-10 pr-4 rounded-2xl bg-[var(--card)] border border-[var(--line)] text-[14px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] shadow-xs focus:outline-none focus:border-[#c97812] focus:ring-2 focus:ring-[#f7ee7a]"
                />
              </div>

              {/* Mode Switcher Pill (Matches Screenshot "Filter" button) */}
              <div className="inline-flex items-center p-1 rounded-2xl bg-[var(--card)] border border-[var(--line)] shadow-xs shrink-0 w-full sm:w-auto justify-between sm:justify-start">
                <span className="px-2.5 text-[12px] font-semibold text-[var(--ink-muted)] inline-flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
                  <span className="sm:hidden">Mode</span>
                </span>
                <div className="flex items-center gap-1">
                  {(
                    [
                      { id: "all", label: "All" },
                      { id: "chat", label: "Chat" },
                      { id: "audio", label: "Audio" },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setModeFilter(m.id)}
                      className={`relative px-3.5 py-1.5 rounded-xl text-[12px] font-semibold transition-colors cursor-pointer ${
                        modeFilter === m.id
                          ? "text-[#1a1208]"
                          : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {modeFilter === m.id && (
                        <motion.span
                          layoutId="heroModeActive"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-[#f7ee7a] -z-0"
                        />
                      )}
                      <span className="relative z-10">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Horizontal Topic Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {TOPIC_PILLS.map((pill) => {
                const active = selectedTopic === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setSelectedTopic(pill.id)}
                    className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium border whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                      active
                        ? "bg-[#fef9dc] dark:bg-[#f7ee7a] border-[#c97812] text-[#1a1208] font-semibold shadow-xs"
                        : "bg-[var(--card)] border-[var(--line)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            {/* Featured Single Astrologer Card (Top Hero Card matching Screenshot Avatar Ring + Buttons) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.35 }}
              className="astro-card !p-5 sm:!p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="relative shrink-0">
                  {isOnline && (
                    <span className="absolute -inset-1 rounded-full border border-[#2cb459]/45 animate-pulse pointer-events-none" />
                  )}
                  <div
                    className={`p-0.5 rounded-full border-2 ${
                      isOnline ? "border-[#2cb459]" : "border-[var(--line)]"
                    }`}
                  >
                    <img
                      src={astrologer.avatar}
                      alt={astrologer.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover"
                    />
                  </div>
                  <span
                    className={`absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full ring-2 ring-[var(--card)] ${statusBadge.dot}`}
                  />
                </div>

                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h2 className="text-[20px] sm:text-[22px] font-semibold text-[var(--ink)]">
                      {astrologer.name}
                    </h2>
                    <CheckCircle2 className="w-4 h-4 text-[#2cb459] shrink-0" />
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#fef9dc] dark:bg-[#f7ee7a]/20 text-[#1a1208] dark:text-[#f7ee7a] border border-[var(--line)]">
                      {astrologer.badge}
                    </span>
                  </div>
                  <p className="text-[13px] text-[var(--ink-muted)]">{astrologer.title}</p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[var(--ink-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
                      {astrologer.languages.join(", ")}
                    </span>
                    <span>·</span>
                    <span>
                      Exp: <strong className="text-[var(--ink)]">{astrologer.experienceYears} Yrs</strong>
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
                      {astrologer.workingHours}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-col gap-2.5 shrink-0 w-full sm:w-44">
                {modeFilter !== "audio" && (
                  <button
                    type="button"
                    onClick={() => openConsultation("chat")}
                    className="btn-primary !min-h-[42px] !py-2 !px-4 !text-[13px] w-full justify-center whitespace-nowrap"
                  >
                    <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.heroCtaChat}</span>
                  </button>
                )}
                {modeFilter !== "chat" && (
                  <button
                    type="button"
                    onClick={() => openConsultation("audio")}
                    className="btn-secondary !min-h-[42px] !py-2 !px-4 !text-[13px] w-full justify-center whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 text-[var(--accent-saffron)] shrink-0" />
                    <span>{t.heroCtaCall}</span>
                  </button>
                )}
              </div>
            </motion.div>

            {/* 3-Column Consultation Topic Cards Grid (Matches Screenshot Card Proportions) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
              {filteredTopics.map((topic, i) => {
                const Icon = topic.icon;
                return (
                  <motion.div
                    key={topic.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.05 }}
                    whileHover={{ y: -5 }}
                    className="group astro-card !p-5 flex flex-col items-center text-center justify-between gap-4 h-full"
                  >
                    <div className="space-y-3 flex flex-col items-center">
                      {/* Green-Ring Circular Tile (Matches Screenshot Avatar Ring) */}
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full border-2 border-[#2cb459] p-1 bg-[var(--surface-alt)] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                          <div className="w-full h-full rounded-full bg-[#fef9dc] dark:bg-white/10 flex items-center justify-center">
                            <Icon className={`w-6 h-6 ${topic.iconColor} transition-transform duration-300 group-hover:scale-110`} />
                          </div>
                        </div>
                        <span className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-[#2cb459] ring-2 ring-[var(--card)] animate-pulse" />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-center gap-1">
                          <h3 className="text-[16px] font-semibold text-[var(--ink)] leading-snug">
                            {topic.title}
                          </h3>
                          <ShieldCheck className="w-3.5 h-3.5 text-[#2cb459] shrink-0" />
                        </div>
                        <p className="text-[12px] text-[var(--ink-muted)]">{topic.subtitle}</p>
                        <p className="text-[11px] text-[var(--ink-muted)]/80">{topic.tags}</p>
                      </div>
                    </div>

                    <div className="w-full pt-3 border-t border-[var(--line)] space-y-2.5">
                      <p className="text-[11px] text-[var(--ink-muted)]">{topic.note}</p>
                      <div className="grid grid-cols-2 gap-2">
                        {modeFilter !== "audio" && (
                          <button
                            type="button"
                            onClick={() => openConsultation("chat", topic.title)}
                            className={`h-9 rounded-full bg-[#f7ee7a] hover:bg-[#f4e85c] text-[#1a1208] text-[12px] font-semibold inline-flex items-center justify-center gap-1 cursor-pointer ${
                              modeFilter === "chat" ? "col-span-2" : ""
                            }`}
                          >
                            <MessageSquare className="w-3 h-3" />
                            <span>{t.btnChat}</span>
                          </button>
                        )}
                        {modeFilter !== "chat" && (
                          <button
                            type="button"
                            onClick={() => openConsultation("audio", topic.title)}
                            className={`h-9 rounded-full border border-[var(--line)] hover:border-[#2cb459] text-[var(--ink)] text-[12px] font-semibold inline-flex items-center justify-center gap-1 cursor-pointer ${
                              modeFilter === "audio" ? "col-span-2" : ""
                            }`}
                          >
                            <Phone className="w-3 h-3 text-[#2cb459]" />
                            <span>{t.btnCall}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDEBAR CARD (4 cols — Exact Replica of Screenshot "TRENDING NOW" Floating Card) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="astro-card !p-6 space-y-5 shadow-md">
              <div className="space-y-1">
                <span className="font-utility text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-saffron)]">
                  {t.sidebarEyebrow}
                </span>
                <h2 className="text-[22px] leading-[28px] font-semibold text-[var(--ink)]">
                  {t.sidebarTitle}
                </h2>
                <p className="text-[13px] text-[var(--ink-muted)]">{t.sidebarSubtitle}</p>
              </div>

              <div className="space-y-3">
                {/* Row 1: Single Astrologer Chat */}
                <div className="p-3.5 rounded-2xl bg-[var(--surface-alt)] border border-[var(--line)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative shrink-0">
                      <img
                        src={astrologer.avatar}
                        alt={astrologer.name}
                        className="w-11 h-11 rounded-full object-cover border border-[var(--line)]"
                      />
                      <span
                        className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-[var(--card)] ${statusBadge.dot}`}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="text-[14px] font-semibold text-[var(--ink)] truncate">
                          {astrologer.name}
                        </span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2cb459] shrink-0" />
                      </div>
                      <p className="text-[12px] text-[var(--ink-muted)] truncate">
                        {statusBadge.label} · {astrologer.experienceYears} Yrs Exp
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openConsultation("chat")}
                    className="w-[78px] h-8 inline-flex items-center justify-center rounded-full border border-[#2cb459] text-[#2cb459] hover:bg-[#2cb459] hover:text-white text-[12px] font-semibold transition-colors cursor-pointer shrink-0"
                  >
                    {t.btnChat}
                  </button>
                </div>

                {/* Row 2: Direct Audio Call */}
                <div className="p-3.5 rounded-2xl bg-[var(--surface-alt)] border border-[var(--line)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="icon-chip !p-2.5 !rounded-full shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold text-[var(--ink)] truncate">
                        1-on-1 Audio Call
                      </div>
                      <p className="text-[12px] text-[var(--ink-muted)] truncate">
                        {astrologer.audioEnabled ? "Voice Call Available" : "Currently Paused"}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openConsultation("audio")}
                    className="w-[78px] h-8 inline-flex items-center justify-center rounded-full border border-[#c97812] text-[#c97812] hover:bg-[#f7ee7a] hover:text-[#1a1208] text-[12px] font-semibold transition-colors cursor-pointer shrink-0"
                  >
                    {t.btnCall}
                  </button>
                </div>

                {/* Row 3: Birth Details Shortcut */}
                <div className="p-3.5 rounded-2xl bg-[var(--surface-alt)] border border-[var(--line)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="icon-chip !p-2.5 !rounded-full shrink-0">
                      <Bookmark className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold text-[var(--ink)] truncate">
                        {t.heroQuickKundliTitle}
                      </div>
                      <p className="text-[12px] text-[var(--ink-muted)] truncate">
                        Attach to Chat / Call
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/kundli"
                    className="w-[78px] h-8 inline-flex items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] hover:bg-[#f7ee7a] hover:text-[#1a1208] text-[12px] font-semibold transition-colors shrink-0"
                  >
                    Open
                  </Link>
                </div>

                {/* Row 4: Consultation History */}
                <div className="p-3.5 rounded-2xl bg-[var(--surface-alt)] border border-[var(--line)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="icon-chip !p-2.5 !rounded-full shrink-0">
                      <History className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold text-[var(--ink)] truncate">
                        {t.heroQuickHistoryTitle}
                      </div>
                      <p className="text-[12px] text-[var(--ink-muted)] truncate">
                        Chat &amp; Audio Logs
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/bookings"
                    className="w-[78px] h-8 inline-flex items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] hover:bg-[#f7ee7a] hover:text-[#1a1208] text-[12px] font-semibold transition-colors shrink-0"
                  >
                    View
                  </Link>
                </div>
              </div>

              {!isOnline && (
                <div className="p-3 rounded-xl bg-[#fef9dc]/70 dark:bg-white/10 border border-[var(--line)] text-[12px] text-[var(--ink-muted)]">
                  {isOffline ? astrologer.nextAvailableTime : "Currently in a 1-on-1 session."}
                </div>
              )}

              <Link
                href="/astrologer"
                className="btn-primary w-full !min-h-[44px] !py-2 !text-[13px]"
              >
                <span>View Full Astrologer Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultMode={bookingMode}
        initialTopic={selectedTopicNote}
      />
    </div>
  );
}
