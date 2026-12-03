"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MessageSquare,
  Phone,
  Radio,
  Compass,
  CheckCircle2,
  Clock,
  ArrowRight,
  Smartphone,
  Star,
} from "lucide-react";
import { LIVE_ACTIVITY_TICKER, ASTROLOGERS } from "@/data/astrologyData";
import BookingModal from "@/components/booking/BookingModal";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingMode, setBookingMode] = useState<"chat" | "audio">("chat");

  const openInstantBooking = (mode: "chat" | "audio") => {
    setBookingMode(mode);
    setIsBookingOpen(true);
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-14 bg-gradient-to-b from-[#FFFDF9] via-[#FAF9F6] to-[#F1F5F9] dark:from-[#0B0F19] dark:via-[#0F172A] dark:to-[#0B0F19] border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Left Column: Heading, bullet points, CTA, Trust stats */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

            {/* Live Astrologers Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-700/60 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span className="text-xs font-semibold text-amber-900 dark:text-amber-300 tracking-wide">
                {t.astrologersOnline}
              </span>
              <span className="text-[10px] text-amber-700 dark:text-amber-400">| {t.firstChatFree}</span>
            </div>

            {/* Main Headline */}
            <div>
              <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-amber-600 dark:text-amber-400 uppercase block mb-2">
                {t.heroBadge}
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-slate-900 dark:text-white font-bold leading-tight tracking-tight">
                {t.heroHeadingLine1} <br />
                <span className="text-amber-600 dark:text-amber-400">
                  {t.heroHeadingLine2}
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-3 max-w-xl leading-relaxed mx-auto lg:mx-0">
                {t.heroSubtitle}
              </p>
            </div>

            {/* Bullets */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{t.freeKundliNav} (Free)</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>{t.averageReply}</span>
              </div>
            </div>

            {/* CTAs - Properly Aligned with Equal Heights */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-1">
              <button
                onClick={() => openInstantBooking("chat")}
                className="h-12 sm:h-13 px-8 bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-slate-950 font-bold rounded-2xl text-sm shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-slate-950 shrink-0" />
                <span>{t.heroCtaChat}</span>
              </button>

              <button
                onClick={() => openInstantBooking("audio")}
                className="h-12 sm:h-13 px-7 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 active:scale-[0.98] border border-slate-200 dark:border-slate-700 hover:border-amber-400 text-slate-800 dark:text-slate-200 font-semibold rounded-2xl text-sm transition-all inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Phone className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>{t.heroCtaCall}</span>
              </button>
            </div>

            {/* 4 Trust Metrics Counters with Uniform Sizing */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="p-3.5 sm:p-4 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm text-center lg:text-left flex flex-col justify-center">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">5Cr+</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Users guided</p>
              </div>

              <div className="p-3.5 sm:p-4 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm text-center lg:text-left flex flex-col justify-center">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-amber-600 dark:text-amber-400">50,000+</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Verified astrologers</p>
              </div>

              <div className="p-3.5 sm:p-4 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm text-center lg:text-left flex flex-col justify-center">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">13+</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Languages</p>
              </div>

              <div className="p-3.5 sm:p-4 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm text-center lg:text-left flex flex-col justify-center">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">60+</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Countries</p>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Astrologer Live Showcase Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between">

              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Live Consultations</span>
                </div>
                <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                  Instant Connect
                </span>
              </div>

              {/* Sample Astrologer Preview Card */}
              <div className="py-4 space-y-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={ASTROLOGERS[0].avatar}
                    alt={ASTROLOGERS[0].name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400 shadow-sm shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h4 className="font-serif text-base font-bold text-slate-900 dark:text-white truncate">{ASTROLOGERS[0].name}</h4>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                        {ASTROLOGERS[0].badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{ASTROLOGERS[0].title}</p>
                    <div className="flex items-center gap-2 text-xs mt-1">
                      <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                        5.0
                      </span>
                      <span className="text-slate-400">(10k+ consultations)</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between">
                  <span>Consultation Rate:</span>
                  <div className="text-right">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      <span className="line-through text-slate-400 mr-1 text-[11px]">₹51/min</span> Free
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    onClick={() => openInstantBooking("chat")}
                    className="h-11 bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-slate-950 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 text-slate-950 shrink-0" />
                    <span>{t.btnChat}</span>
                  </button>
                  <button
                    onClick={() => openInstantBooking("audio")}
                    className="h-11 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 active:scale-[0.98] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Phone className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    <span>{t.btnCall}</span>
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* ================= 2. LIVE ACTIVITY TICKER ================= */}
        <div className="mt-12 py-3 px-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden relative">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 shrink-0 uppercase tracking-wider">
              <Radio className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              <span>{t.heroLiveUpdates}</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
            </div>

            <div className="overflow-hidden whitespace-nowrap flex-1">
              <motion.div
                className="inline-flex gap-8 text-xs text-slate-600 dark:text-slate-300"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              >
                {[...LIVE_ACTIVITY_TICKER, ...LIVE_ACTIVITY_TICKER].map((item, idx) => (
                  <div key={idx} className="inline-flex items-center gap-2">
                    <span className="text-slate-900 dark:text-white font-medium">{item.text}</span>
                    <span className="text-amber-600 dark:text-amber-400 font-bold">· {item.time}</span>
                    <span className="text-amber-400">✦</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* ================= 3. FOUR QUICK ACTION CARDS (Pixel-Perfect Alignment) ================= */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {/* Card 1: Chat with Astrologer */}
          <Link
            href="/astrologers?type=chat"
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-400 transition-all duration-300 group hover:-translate-y-1 shadow-sm hover:shadow-md h-full flex flex-col justify-between"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-700/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-tight">
                  {t.heroQuickChatTitle}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {t.heroQuickChatDesc}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-amber-600 dark:text-amber-400 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
              <span>{t.btnChat}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 2: Call Astrologer */}
          <Link
            href="/astrologers?type=call"
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-400 transition-all duration-300 group hover:-translate-y-1 shadow-sm hover:shadow-md h-full flex flex-col justify-between"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-700/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Phone className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-tight">
                  {t.heroQuickCallTitle}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {t.heroQuickCallDesc}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-amber-600 dark:text-amber-400 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
              <span>{t.btnCall}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 3: Daily Horoscope */}
          <a
            href="#horoscope-section"
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-400 transition-all duration-300 group hover:-translate-y-1 shadow-sm hover:shadow-md h-full flex flex-col justify-between"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-700/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Star className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-tight">
                  {t.heroQuickHoroscopeTitle}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {t.heroQuickHoroscopeDesc}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-amber-600 dark:text-amber-400 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
              <span>{t.navHoroscope}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>

          {/* Card 4: Get Free Kundli */}
          <Link
            href="/kundli"
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-400 transition-all duration-300 group hover:-translate-y-1 shadow-sm hover:shadow-md h-full flex flex-col justify-between"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-700/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Compass className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-tight">
                  {t.heroQuickKundliTitle}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {t.heroQuickKundliDesc}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
              <span>{t.freeKundliNav}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

        </div>

      </div>

      {/* Booking Modal */}
      <BookingModal
        astrologer={ASTROLOGERS[0]}
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultMode={bookingMode}
      />
    </section>
  );
}
