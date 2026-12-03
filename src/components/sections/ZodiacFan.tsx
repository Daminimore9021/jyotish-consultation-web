"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Sun,
  Calendar,
  MessageSquare,
  ArrowRight,
  TrendingUp,
  Heart,
  Briefcase,
  Activity,
  Coins,
} from "lucide-react";
import { ZODIAC_SIGNS, ZodiacData, ASTROLOGERS } from "@/data/astrologyData";
import BookingModal from "@/components/booking/BookingModal";
import { useLanguage } from "@/context/LanguageContext";

export default function ZodiacFan() {
  const { t } = useLanguage();
  const [selectedPeriod, setSelectedPeriod] = useState<"today" | "tomorrow" | "week" | "month">("today");
  const [selectedZodiacId, setSelectedZodiacId] = useState<string>("taurus");
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const currentSign: ZodiacData =
    ZODIAC_SIGNS.find((z) => z.id === selectedZodiacId) || ZODIAC_SIGNS[1];

  const periodLabels = {
    today: `${t.tabToday} · 24 Nov 2026`,
    tomorrow: `${t.tabTomorrow} · 25 Nov 2026`,
    week: `${t.tabWeekly} · 23-29 Nov 2026`,
    month: `${t.tabMonthly} · Nov 2026`,
  };

  const periodNameMap = {
    today: t.tabToday,
    tomorrow: t.tabTomorrow,
    week: t.tabWeekly,
    month: t.tabMonthly,
  };

  return (
    <section id="horoscope-section" className="py-16 sm:py-24 relative overflow-hidden bg-slate-50 dark:bg-[#0B0F19] border-t border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700/60 text-amber-700 dark:text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>{t.navHoroscope}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl text-slate-900 dark:text-white font-bold">
            {t.zodiacSectionTitle}
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-3">
            {t.zodiacSectionSubtitle}
          </p>

          {/* Timeframe selector: Today, Tomorrow, Week, Month */}
          <div className="inline-flex p-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm mt-6">
            {(["today", "tomorrow", "week", "month"] as const).map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`h-9 sm:h-10 px-4 sm:px-6 inline-flex items-center justify-center rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                  selectedPeriod === period
                    ? "bg-amber-400 text-slate-950 shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {periodNameMap[period]}
              </button>
            ))}
          </div>
        </div>

        {/* 12 Raashi Signs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2 sm:gap-2.5 mb-10">
          {ZODIAC_SIGNS.map((sign) => {
            const isSelected = selectedZodiacId === sign.id;
            return (
              <button
                key={sign.id}
                onClick={() => setSelectedZodiacId(sign.id)}
                className={`h-24 sm:h-26 p-2 rounded-2xl border text-center transition-all duration-200 flex flex-col items-center justify-center group relative overflow-hidden cursor-pointer ${
                  isSelected
                    ? "bg-amber-50 dark:bg-amber-950/40 border-amber-500 shadow-md scale-105 z-10"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-300 hover:bg-amber-50/30 dark:hover:bg-slate-800"
                }`}
              >
                <span className="text-2xl sm:text-3xl mb-1 group-hover:scale-110 transition-transform">
                  {sign.symbol}
                </span>
                <span className="text-xs font-bold text-slate-900 dark:text-white block leading-tight">{sign.name}</span>
                <span className="text-[10px] text-amber-600 dark:text-amber-400 block leading-tight font-medium mt-0.5">{sign.hindiName}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Raashi Detailed Card */}
        <div
          key={selectedZodiacId + selectedPeriod}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl max-w-5xl mx-auto transition-all duration-300"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Sign Identity & Prediction Text */}
            <div className="lg:col-span-7 space-y-5">
              
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <span className="text-4xl text-amber-600 dark:text-amber-400 p-2.5 bg-amber-50 dark:bg-amber-950/40 rounded-2xl border border-amber-200 dark:border-amber-800 shadow-sm">
                    {currentSign.symbol}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                      {currentSign.name} <span className="text-amber-600 dark:text-amber-400 font-normal">({currentSign.hindiName})</span>
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{currentSign.dates} • {currentSign.element} Sign</p>
                  </div>
                </div>

                <div className="px-3 py-1 bg-amber-100 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 rounded-full text-amber-900 dark:text-amber-300 text-xs font-bold">
                  {periodLabels[selectedPeriod]}
                </div>
              </div>

              {/* Main Reading Paragraph */}
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed sm:leading-loose">
                {currentSign.readings[selectedPeriod]}
              </p>

              {/* Metrics: Mood, Lucky #, Lucky Color */}
              <div className="grid grid-cols-3 gap-2.5 pt-2">
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-800 text-center">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">Mood</span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-1 block truncate">
                    {currentSign.mood}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-800 text-center">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">Lucky #</span>
                  <span className="text-xs sm:text-sm font-bold text-amber-600 dark:text-amber-400 mt-1 block">
                    {currentSign.luckyNumber}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-800 text-center flex flex-col items-center justify-center">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">Color</span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span
                      className="w-3 h-3 rounded-full border border-slate-300 dark:border-slate-600 shrink-0"
                      style={{ backgroundColor: currentSign.colorHex }}
                    />
                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[80px]">
                      {currentSign.luckyColor}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <Link
                  href="/kundli"
                  className="h-11 px-6 inline-flex items-center justify-center bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold text-center transition-colors shadow-sm cursor-pointer"
                >
                  {t.freeKundliNav}
                </Link>

                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="h-11 px-6 inline-flex items-center justify-center bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-xs text-center shadow-md transition-all gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{t.btnChat}</span>
                </button>
              </div>

            </div>

            {/* Right: 4 Life Pillars Status & Progress */}
            <div className="lg:col-span-5 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
              <h4 className="font-serif text-lg font-bold text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span>{t.cosmicPillars}</span>
                <Sun className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              </h4>

              <div className="space-y-3.5">
                {/* Love */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5 text-rose-500" />
                      <span>{t.pillarLove}</span>
                    </span>
                    <strong className="text-rose-600 dark:text-rose-400 font-bold">{currentSign.pillars.love.status} ({currentSign.pillars.love.score}%)</strong>
                  </div>
                  <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-rose-500 rounded-full transition-all duration-500"
                      style={{ width: `${currentSign.pillars.love.score}%` }}
                    />
                  </div>
                </div>

                {/* Career */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                      <span>{t.pillarCareer}</span>
                    </span>
                    <strong className="text-sky-600 dark:text-sky-400 font-bold">{currentSign.pillars.career.status} ({currentSign.pillars.career.score}%)</strong>
                  </div>
                  <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-sky-500 rounded-full transition-all duration-500"
                      style={{ width: `${currentSign.pillars.career.score}%` }}
                    />
                  </div>
                </div>

                {/* Health */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{t.pillarHealth}</span>
                    </span>
                    <strong className="text-emerald-600 dark:text-emerald-400 font-bold">{currentSign.pillars.health.status} ({currentSign.pillars.health.score}%)</strong>
                  </div>
                  <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${currentSign.pillars.health.score}%` }}
                    />
                  </div>
                </div>

                {/* Money */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                      <Coins className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <span>{t.pillarFinance}</span>
                    </span>
                    <strong className="text-amber-600 dark:text-amber-400 font-bold">{currentSign.pillars.money.status} ({currentSign.pillars.money.score}%)</strong>
                  </div>
                  <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full transition-all duration-500"
                      style={{ width: `${currentSign.pillars.money.score}%` }}
                    />
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Booking Modal */}
      <BookingModal
        astrologer={ASTROLOGERS[0]}
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultMode="chat"
      />
    </section>
  );
}
