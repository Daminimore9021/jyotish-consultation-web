"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MessageSquare,
  Phone,
  Star,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Filter,
} from "lucide-react";
import { ASTROLOGERS, CATEGORIES, Astrologer } from "@/data/astrologyData";
import BookingModal from "@/components/booking/BookingModal";
import { useLanguage } from "@/context/LanguageContext";

export default function AstrologerShowcase() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeAstrologer, setActiveAstrologer] = useState<Astrologer>(ASTROLOGERS[0]);
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [bookingMode, setBookingMode] = useState<"chat" | "audio">("chat");

  const filteredAstrologers =
    selectedCategory === "All"
      ? ASTROLOGERS
      : ASTROLOGERS.filter(
        (a) =>
          a.categories.includes(selectedCategory) ||
          a.skills.some((s) => s.toLowerCase().includes(selectedCategory.toLowerCase()))
      );

  const handleOpenBooking = (astro: Astrologer, mode: "chat" | "audio") => {
    setActiveAstrologer(astro);
    setBookingMode(mode);
    setIsBookingOpen(true);
  };

  return (
    <section id="astrologers-section" className="py-16 sm:py-20 relative overflow-hidden bg-slate-50/80 dark:bg-[#0B0F19] border-y border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-semibold mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span>{t.astrologersOnline}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-slate-900 dark:text-white font-bold">
              {t.showcaseTitle}
            </h2>

            <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-2 max-w-2xl leading-relaxed">
              {t.showcaseSubtitle}
            </p>
          </div>

          <Link
            href="/astrologers"
            className="h-10 px-4 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 hover:border-amber-400 inline-flex items-center justify-center gap-2 text-xs sm:text-sm text-amber-700 dark:text-amber-400 hover:text-amber-800 font-bold transition-all shrink-0 cursor-pointer shadow-sm"
          >
            <span>{t.navConsultAstrologers}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        {/* ================= BROWSE BY CATEGORY FILTER ================= */}
        <div className="mb-10 p-4 sm:p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>Find the right astrologer, for You:</span>
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 hidden sm:inline">
              Showing {filteredAstrologers.length} verified experts
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-none">
            <button
              onClick={() => setSelectedCategory("All")}
              className={`h-8 sm:h-9 px-4 rounded-full text-xs font-bold transition-all whitespace-nowrap shrink-0 inline-flex items-center justify-center cursor-pointer active:scale-95 ${
                selectedCategory === "All"
                  ? "bg-amber-400 text-slate-950 shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700"
              }`}
            >
              {t.categoryAll}
            </button>

            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`h-8 sm:h-9 px-4 rounded-full text-xs font-medium transition-all whitespace-nowrap shrink-0 inline-flex items-center justify-center cursor-pointer active:scale-95 ${
                  selectedCategory === cat
                    ? "bg-amber-400 text-slate-950 font-bold shadow-sm"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ================= ASTROLOGERS CARDS GRID (Aligned Baseline Buttons) ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {filteredAstrologers.map((astro) => (
            <div
              key={astro.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-400 rounded-3xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 h-full"
            >
              <div className="flex-1 flex flex-col">
                {/* Header: Badge & Status */}
                <div className="flex items-center justify-between mb-3.5">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                      astro.badge === "Celebrity"
                        ? "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800"
                        : astro.badge === "Top Choice"
                        ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                      }`}
                  >
                    {astro.badge || "Verified"}
                  </span>

                  <span className="flex items-center gap-1.5 text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                    Online
                  </span>
                </div>

                {/* Avatar and Profile Overview */}
                <div className="flex items-start gap-3.5 mb-3.5">
                  <div className="relative shrink-0">
                    <img
                      src={astro.avatar}
                      alt={astro.name}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-slate-100 dark:border-slate-700 group-hover:border-amber-400 transition-colors shadow-sm"
                    />
                    <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors truncate">
                      {astro.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{astro.skills.slice(0, 2).join(", ")}</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-0.5">{astro.languages.join(", ")}</p>
                    <p className="text-[10px] text-amber-700 dark:text-amber-400 font-semibold mt-0.5">{astro.experienceYears} {t.yearsExp}</p>
                  </div>
                </div>

                {/* Rating & Orders Bar */}
                <div className="flex items-center justify-between py-2 px-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 text-xs mb-3">
                  <span className="flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                    {astro.rating}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">
                    {astro.reviewsCount.toLocaleString()}+ {t.ordersDone}
                  </span>
                </div>

                {/* Pricing row */}
                <div className="flex items-center justify-between text-xs mb-4">
                  <span className="text-slate-500 dark:text-slate-400">Rate:</span>
                  <div className="text-right">
                    <span className="font-bold text-slate-900 dark:text-white text-sm">₹{astro.chatRatePerMin}/min</span>
                    <span className="block text-[9px] text-emerald-600 dark:text-emerald-400 font-bold uppercase">{t.firstChatFree}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Chat & Call aligned to exact baseline */}
              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800 mt-auto">
                <button
                  onClick={() => handleOpenBooking(astro, "chat")}
                  className="h-10 px-3 bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-slate-950 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-slate-950 shrink-0" />
                  <span>{t.btnChat}</span>
                </button>

                <button
                  onClick={() => handleOpenBooking(astro, "audio")}
                  className="h-10 px-3 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 active:scale-[0.98] border border-slate-200 dark:border-slate-700 hover:border-amber-400 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>{t.btnCall}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Astrologers Big CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/astrologers"
            className="h-12 px-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:border-amber-500 text-slate-900 dark:text-white font-bold text-xs uppercase tracking-widest transition-all hover:bg-slate-50 dark:hover:bg-slate-700 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer shadow-sm"
          >
            <span>{t.navConsultAstrologers}</span>
            <ArrowRight className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
          </Link>
        </div>

      </div>

      {/* Booking Modal */}
      <BookingModal
        astrologer={activeAstrologer}
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultMode={bookingMode}
      />
    </section>
  );
}
