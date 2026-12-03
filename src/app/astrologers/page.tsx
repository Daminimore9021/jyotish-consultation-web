"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  MessageSquare,
  Phone,
  Star,
  ShieldCheck,
  Search,
  Filter,
  Award,
  CheckCircle2,
} from "lucide-react";
import { ASTROLOGERS, CATEGORIES, Astrologer } from "@/data/astrologyData";
import BookingModal from "@/components/booking/BookingModal";

function AstrologersDirectoryContent() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type") as "chat" | "audio" | null;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"rating" | "experience" | "price-asc" | "price-desc">("rating");
  const [activeAstrologer, setActiveAstrologer] = useState<Astrologer>(ASTROLOGERS[0]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingMode, setBookingMode] = useState<"chat" | "audio">(initialType === "audio" ? "audio" : "chat");

  const handleOpenBooking = (astro: Astrologer, mode: "chat" | "audio") => {
    setActiveAstrologer(astro);
    setBookingMode(mode);
    setIsBookingOpen(true);
  };

  const filteredAstrologers = useMemo(() => {
    return ASTROLOGERS.filter((astro) => {
      const matchesSearch =
        astro.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        astro.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
        astro.languages.some((l) => l.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCat =
        selectedCategory === "All" ||
        astro.categories.includes(selectedCategory) ||
        astro.skills.some((s) => s.toLowerCase().includes(selectedCategory.toLowerCase()));

      return matchesSearch && matchesCat;
    }).sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "experience") return b.experienceYears - a.experienceYears;
      if (sortBy === "price-asc") return a.chatRatePerMin - b.chatRatePerMin;
      if (sortBy === "price-desc") return b.chatRatePerMin - a.chatRatePerMin;
      return 0;
    });
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-semibold mb-3">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span>1,240 Astrologers Online Now</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl text-slate-900 dark:text-white font-bold">
          Consult India&apos;s Top Astrologers
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
          100% Private & Confidential sessions via Live Text Chat and HD Voice Call. First consultation free!
        </p>
      </div>

      {/* Search and Filters Bar with High-Standard Layout */}
      <div className="p-4 sm:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 shrink-0 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by astrologer name, language (Hindi, English), or skill (Vedic, Tarot)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-10 pr-4 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-xs sm:text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all shadow-inner"
            />
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-600 dark:text-slate-400 font-medium whitespace-nowrap">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="h-11 px-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-2xl text-slate-800 dark:text-white text-xs focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all cursor-pointer font-medium"
            >
              <option value="rating" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">Highest Rated</option>
              <option value="experience" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">Most Experienced</option>
              <option value="price-asc" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">Price: Low to High</option>
              <option value="price-desc" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Scrollable Badges */}
        <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-none">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`h-8 sm:h-9 px-4 rounded-full text-xs font-bold whitespace-nowrap transition-all inline-flex items-center justify-center cursor-pointer active:scale-95 shrink-0 ${
              selectedCategory === "All"
                ? "bg-amber-400 text-slate-950 shadow-sm"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700"
            }`}
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`h-8 sm:h-9 px-4 rounded-full text-xs font-semibold whitespace-nowrap transition-all inline-flex items-center justify-center cursor-pointer active:scale-95 shrink-0 ${
                selectedCategory === cat
                  ? "bg-amber-400 text-slate-950 shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Astrologers Cards Grid with Baseline Aligned Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredAstrologers.map((astro) => (
          <div
            key={astro.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-400 rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 h-full"
          >
            <div className="flex-1 flex flex-col">
              {/* Badge & Status */}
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

              {/* Avatar and Info */}
              <div className="flex items-start gap-3.5 mb-3.5">
                <div className="relative shrink-0">
                  <img
                    src={astro.avatar}
                    alt={astro.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400/50 group-hover:border-amber-400 transition-colors shadow-md"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-white dark:bg-slate-900 border border-amber-400/50 rounded-full p-0.5 shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white group-hover:text-amber-600 transition-colors truncate">
                    {astro.name}
                  </h3>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 truncate mt-0.5">{astro.skills.slice(0, 2).join(", ")}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{astro.languages.join(", ")}</p>
                  <p className="text-[10px] text-amber-700 dark:text-amber-400 font-semibold mt-0.5">{astro.experienceYears} yrs exp</p>
                </div>
              </div>

              {/* Rating & Orders */}
              <div className="flex items-center justify-between py-2 px-3 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-100 dark:border-slate-700/60 text-xs mb-3">
                <span className="flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  {astro.rating}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">
                  {astro.reviewsCount.toLocaleString()}+ orders
                </span>
              </div>

              {/* Rate */}
              <div className="flex items-center justify-between text-xs mb-4">
                <span className="text-slate-600 dark:text-slate-400">Rate:</span>
                <div className="text-right">
                  <span className="font-bold text-slate-900 dark:text-white text-sm">₹{astro.chatRatePerMin}/min</span>
                  <span className="block text-[9px] text-emerald-600 dark:text-emerald-400 font-bold uppercase">First Chat Free</span>
                </div>
              </div>
            </div>

            {/* Actions: Baseline Aligned */}
            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800 mt-auto">
              <button
                onClick={() => handleOpenBooking(astro, "chat")}
                className="h-10 px-3 bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-slate-950 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 text-slate-950 shrink-0" />
                <span>Chat</span>
              </button>

              <button
                onClick={() => handleOpenBooking(astro, "audio")}
                className="h-10 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-[0.98] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>Call</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      <BookingModal
        astrologer={activeAstrologer}
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultMode={bookingMode}
      />
    </div>
  );
}

export default function AstrologersDirectoryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-accent">Loading Astrologers...</div>}>
      <AstrologersDirectoryContent />
    </Suspense>
  );
}
