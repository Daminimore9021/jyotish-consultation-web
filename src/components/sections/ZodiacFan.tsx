"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Heart, Briefcase, Activity, Coins, MessageSquare } from "lucide-react";
import { ZODIAC_SIGNS, ZodiacData } from "@/data/astrologyData";
import BookingModal from "@/components/booking/BookingModal";
import { useLanguage } from "@/context/LanguageContext";

export default function ZodiacFan() {
  const { t } = useLanguage();
  const [selectedPeriod, setSelectedPeriod] = useState<"today" | "tomorrow" | "week" | "month">("today");
  const [selectedZodiacId, setSelectedZodiacId] = useState<string>("taurus");
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const currentSign: ZodiacData =
    ZODIAC_SIGNS.find((z) => z.id === selectedZodiacId) || ZODIAC_SIGNS[1];

  const periodNameMap = {
    today: t.tabToday,
    tomorrow: t.tabTomorrow,
    week: t.tabWeekly,
    month: t.tabMonthly,
  };

  return (
    <section
      id="horoscope-section"
      className="py-16 sm:py-20 bg-[var(--surface)] border-b border-[var(--line)] px-4 sm:px-6 lg:px-10 transition-colors"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <div className="astro-pill inline-flex items-center gap-2 text-[13px] font-utility font-medium">
            <Compass className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
            <span>Rashi Insights</span>
          </div>
          <h2 className="text-[28px] sm:text-[42px] leading-[1.2] tracking-[-0.8px] font-medium text-[var(--ink)]">
            {t.zodiacSectionTitle}
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[var(--ink-muted)]">{t.zodiacSectionSubtitle}</p>

          <div className="inline-flex flex-wrap justify-center p-1 bg-[var(--surface-alt)] rounded-2xl sm:rounded-full border border-[var(--line)] mt-2 gap-1">
            {(["today", "tomorrow", "week", "month"] as const).map((period) => (
              <button
                key={period}
                type="button"
                onClick={() => setSelectedPeriod(period)}
                className={`relative px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[12px] sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                  selectedPeriod === period
                    ? "text-[#1a1208]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {selectedPeriod === period && (
                  <motion.span
                    layoutId="zodiacPeriodTab"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#f7ee7a] shadow-sm"
                  />
                )}
                <span className="relative z-10">{periodNameMap[period]}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* 12 Signs */}
        <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2.5">
          {ZODIAC_SIGNS.map((sign) => {
            const active = selectedZodiacId === sign.id;
            return (
              <motion.button
                key={sign.id}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => setSelectedZodiacId(sign.id)}
                className={`p-3 rounded-2xl border text-center transition-colors cursor-pointer flex flex-col items-center justify-center ${
                  active
                    ? "bg-[#f7ee7a] border-[#c97812] text-[#1a1208] shadow-sm"
                    : "bg-[var(--card)] border-[var(--line)] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
                }`}
              >
                <span className="text-2xl mb-1">{sign.symbol}</span>
                <span className="text-[13px] font-semibold leading-tight">{sign.name}</span>
                <span
                  className={`text-[11px] mt-0.5 ${
                    active ? "text-[#1a1208]/75" : "text-[var(--ink-muted)]"
                  }`}
                >
                  {sign.hindiName}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Active Sign Details Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedZodiacId}-${selectedPeriod}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="astro-card !bg-[var(--surface-alt)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--line)]">
                <div className="flex items-center gap-3">
                  <div className="icon-chip text-2xl w-12 h-12">{currentSign.symbol}</div>
                  <div>
                    <h3 className="text-[23px] leading-[28px] font-medium text-[var(--ink)]">
                      {currentSign.name} ({currentSign.hindiName})
                    </h3>
                    <p className="text-[13px] text-[var(--ink-muted)]">
                      {currentSign.dates} · {currentSign.element}
                    </p>
                  </div>
                </div>
                <span className="astro-pill text-[13px] font-medium">{periodNameMap[selectedPeriod]}</span>
              </div>

              <p className="text-[16px] leading-[26px] text-[var(--ink)]">
                {currentSign.readings[selectedPeriod]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                <div className="bg-[var(--card)] border border-[var(--line)] rounded-xl p-3 text-center">
                  <span className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] block">Mood</span>
                  <span className="text-[14px] font-semibold text-[var(--ink)]">{currentSign.mood}</span>
                </div>
                <div className="bg-[var(--card)] border border-[var(--line)] rounded-xl p-3 text-center">
                  <span className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] block">Lucky Number</span>
                  <span className="text-[14px] font-semibold text-[var(--accent-saffron)]">
                    {currentSign.luckyNumber}
                  </span>
                </div>
                <div className="bg-[var(--card)] border border-[var(--line)] rounded-xl p-3 text-center">
                  <span className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] block">Lucky Color</span>
                  <span className="text-[14px] font-semibold text-[var(--ink)]">{currentSign.luckyColor}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsBookingOpen(true)}
                  className="btn-primary !min-h-[46px] !py-2.5 !px-6 !text-[14px]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Discuss with Vinod Kumar Joshi</span>
                </button>
                <Link
                  href="/kundli"
                  className="btn-secondary !min-h-[46px] !py-2.5 !px-6 !text-[14px]"
                >
                  View Birth Chart
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6 space-y-4">
              <h4 className="text-[18px] font-medium text-[var(--ink)] pb-2 border-b border-[var(--line)]">
                {t.cosmicPillars}
              </h4>

              {[
                { label: t.pillarLove, icon: Heart, score: currentSign.pillars.love.score, status: currentSign.pillars.love.status },
                { label: t.pillarCareer, icon: Briefcase, score: currentSign.pillars.career.score, status: currentSign.pillars.career.status },
                { label: t.pillarHealth, icon: Activity, score: currentSign.pillars.health.score, status: currentSign.pillars.health.status },
                { label: t.pillarFinance, icon: Coins, score: currentSign.pillars.money.score, status: currentSign.pillars.money.status },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="space-y-1.5">
                    <div className="flex justify-between text-[13px]">
                      <span className="text-[var(--ink-muted)] flex items-center gap-1.5">
                        <Icon className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
                        {item.label}
                      </span>
                      <span className="font-semibold text-[var(--ink)]">
                        {item.status} ({item.score}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-[var(--surface-alt)] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.score}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="h-full bg-[var(--accent-saffron)] rounded-full"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultMode="chat"
      />
    </section>
  );
}
