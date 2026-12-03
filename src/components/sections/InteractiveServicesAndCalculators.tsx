"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Calendar,
  Compass,
  FileText,
  Clock,
  Layers,
  Flame,
  CheckCircle2,
  ArrowRight,
  Sun,
  Moon,
  RotateCcw,
} from "lucide-react";

export default function InteractiveServicesAndCalculators() {
  const [activeTab, setActiveTab] = useState<"services" | "love" | "panchang" | "tarot" | "numerology">("services");

  // ================= 1. LOVE CALCULATOR STATE =================
  const [person1, setPerson1] = useState("");
  const [person2, setPerson2] = useState("");
  const [loveResult, setLoveResult] = useState<{
    score: number;
    relationshipStatus: string;
    gunaScore: number;
    advice: string;
  } | null>(null);

  const calculateLove = (e: React.FormEvent) => {
    e.preventDefault();
    if (!person1.trim() || !person2.trim()) return;

    const combined = (person1 + person2).toLowerCase().replace(/\s/g, "");
    let sum = 0;
    for (let i = 0; i < combined.length; i++) {
      sum += combined.charCodeAt(i);
    }
    const score = 70 + (sum % 29); // 70% to 98%
    const guna = Math.min(36, Math.max(22, Math.floor(score * 0.38)));

    let status = "Cosmic Soulmates";
    let advice = "Planetary harmony between Venus and Jupiter creates an unbreakable emotional and spiritual bond.";
    if (score < 80) {
      status = "Harmonious Partnership";
      advice = "Communication and patient listening will turn your natural spark into a lifelong sanctuary of love.";
    } else if (score < 90) {
      status = "Deeply Compatible Couple";
      advice = "Your elemental energies complement each other. Respect each other's independence to flourish.";
    }

    setLoveResult({
      score,
      relationshipStatus: status,
      gunaScore: guna,
      advice,
    });
  };

  // ================= 2. TAROT READING STATE =================
  const TAROT_DECK = [
    { name: "The Sun", arcana: "Major Arcana", meaning: "Joy, celebration, success, and vitality illuminating your path.", icon: "☀️", color: "from-amber-500/20 to-orange-500/20" },
    { name: "The Star", arcana: "Major Arcana", meaning: "Hope, inspiration, renewed faith, and divine protection.", icon: "⭐", color: "from-blue-500/20 to-cyan-500/20" },
    { name: "The Lovers", arcana: "Major Arcana", meaning: "Profound romantic union, soul contracts, and aligned choices.", icon: "💑", color: "from-rose-500/20 to-pink-500/20" },
    { name: "Wheel of Fortune", arcana: "Major Arcana", meaning: "A sudden turn of good luck, karmic cycles, and life breakthroughs.", icon: "🎡", color: "from-purple-500/20 to-indigo-500/20" },
    { name: "The Empress", arcana: "Major Arcana", meaning: "Abundance, fertility, nurturing energy, and material wealth.", icon: "👑", color: "from-emerald-500/20 to-teal-500/20" },
    { name: "Ace of Cups", arcana: "Minor Arcana", meaning: "Overflowing love, new spiritual awakening, and emotional joy.", icon: "🏆", color: "from-sky-500/20 to-blue-500/20" }
  ];

  const [drawnCards, setDrawnCards] = useState<typeof TAROT_DECK | null>(null);

  const drawTarotCards = () => {
    const shuffled = [...TAROT_DECK].sort(() => 0.5 - Math.random());
    setDrawnCards(shuffled.slice(0, 3));
  };

  // ================= 3. NUMEROLOGY CALCULATOR STATE =================
  const [dob, setDob] = useState("1996-08-15");
  const [numResult, setNumResult] = useState<{
    mulank: number;
    bhagyank: number;
    rulingPlanet: string;
    favorableColors: string;
    luckyStone: string;
    personality: string;
  } | null>(null);

  const calculateNumerology = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dob) return;
    const [year, month, day] = dob.split("-").map(Number);
    if (!year || !month || !day) return;

    const reduceNum = (n: number): number => {
      let current = n;
      while (current > 9) {
        current = current.toString().split("").reduce((acc, digit) => acc + Number(digit), 0);
      }
      return current;
    };

    const mulank = reduceNum(day);
    const totalDigits = (day.toString() + month.toString() + year.toString())
      .split("")
      .reduce((acc, digit) => acc + Number(digit), 0);
    const bhagyank = reduceNum(totalDigits);

    const planetMap: Record<number, { planet: string; color: string; stone: string; desc: string }> = {
      1: { planet: "Sun (Surya)", color: "Orange, Gold", stone: "Ruby", desc: "Natural-born leader, commanding, ambitious, and honorable." },
      2: { planet: "Moon (Chandra)", color: "White, Cream", stone: "Pearl", desc: "Intuitive, artistic, compassionate, and family-oriented." },
      3: { planet: "Jupiter (Brihaspati)", color: "Yellow, Saffron", stone: "Yellow Sapphire", desc: "Wise, optimistic, philosophical, and a great mentor." },
      4: { planet: "Rahu", color: "Grey, Electric Blue", stone: "Hessonite (Gomed)", desc: "Revolutionary thinker, practical, unpredictable, and determined." },
      5: { planet: "Mercury (Budh)", color: "Green, Emerald", stone: "Emerald (Panna)", desc: "Quick-witted, versatile communicator, and business savvy." },
      6: { planet: "Venus (Shukra)", color: "Pastel Pink, Silver", stone: "Diamond / Opal", desc: "Charming, luxury lover, artistic, and magnetic personality." },
      7: { planet: "Ketu", color: "Smoky Brown, Light Green", stone: "Cat's Eye (Lehsunia)", desc: "Spiritual seeker, analytical researcher, and mystical." },
      8: { planet: "Saturn (Shani)", color: "Dark Blue, Black", stone: "Blue Sapphire (Neelam)", desc: "Perseverant, disciplined, justice-minded, and structured." },
      9: { planet: "Mars (Mangal)", color: "Red, Maroon", stone: "Red Coral (Moonga)", desc: "Courageous warrior, fiery protector, and energetic achiever." }
    };

    const details = planetMap[mulank] || planetMap[1];

    setNumResult({
      mulank,
      bhagyank,
      rulingPlanet: details.planet,
      favorableColors: details.color,
      luckyStone: details.stone,
      personality: details.desc,
    });
  };

  // 12 SERVICES LIST
  const SERVICES_LIST = [
    { title: "Free Kundli", desc: "Detailed birth chart in 60 sec", href: "/kundli", tag: "Most Popular", icon: FileText },
    { title: "Kundali Matching", desc: "Guna milan score", href: "#interactive-calculators", action: () => setActiveTab("love"), icon: Heart },
    { title: "Daily Horoscope", desc: "For all 12 raashis", href: "#horoscope-section", icon: Sun },
    { title: "Panchang", desc: "Daily tithi & nakshatra", href: "#interactive-calculators", action: () => setActiveTab("panchang"), icon: Calendar },
    { title: "Subh Muhurat", desc: "Auspicious timings", href: "#interactive-calculators", action: () => setActiveTab("panchang"), icon: Clock },
    { title: "Festivals 2026", desc: "2026 Hindu calendar", href: "#blog-section", icon: Calendar },
    { title: "Tarot Reading", desc: "3-card love, career & finance", href: "#interactive-calculators", action: () => setActiveTab("tarot"), icon: Layers },
    { title: "Book a Pooja", desc: "Live pooja, verified pandits", href: "/astrologers", icon: Flame },
    { title: "Numerology", desc: "Name & life-path numbers", href: "#interactive-calculators", action: () => setActiveTab("numerology"), icon: Compass },
    { title: "Vastu Consultation", desc: "For home, office, plot", href: "/astrologers", icon: Compass },
    { title: "Planet Transit", desc: "Live planetary positions", href: "/kundli", icon: Moon },
    { title: "Love Calculator", desc: "Compatibility score", href: "#interactive-calculators", action: () => setActiveTab("love"), icon: Heart }
  ];

  return (
    <section id="interactive-calculators" className="py-16 sm:py-24 relative overflow-hidden bg-white dark:bg-[#0B0F19] border-y border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-700/60 text-amber-800 dark:text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sun className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>Interactive Astrology Suite</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl text-slate-900 dark:text-white font-bold">
            Our Services & Real Calculators
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
            Instant Vedic calculations, live Panchang timings, automated love compatibility, and sacred Tarot readings at your fingertips.
          </p>

          {/* Quick Tool Selector Tabs - Uniform Standard Buttons */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {[
              { id: "services", label: "✨ All Services (12)" },
              { id: "love", label: "❤️ Love Calculator" },
              { id: "panchang", label: "📅 Today Panchang & Muhurat" },
              { id: "tarot", label: "🃏 Free 3-Card Tarot" },
              { id: "numerology", label: "🔢 Mulank / Numerology" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`h-10 px-4 rounded-xl text-xs font-bold transition-all inline-flex items-center justify-center cursor-pointer active:scale-95 ${
                  activeTab === tab.id
                    ? "bg-amber-400 text-slate-950 shadow-sm"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ================= TAB 1: ALL SERVICES GRID (12 Exact items - Aligned Baseline) ================= */}
        {activeTab === "services" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {SERVICES_LIST.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <div
                  key={idx}
                  onClick={srv.action}
                  className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 transition-all duration-300 group hover:-translate-y-1 shadow-sm hover:shadow-md flex flex-col justify-between cursor-pointer h-full"
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      {srv.tag && (
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-100 border border-amber-200 px-2 py-0.5 rounded-full">
                          {srv.tag}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors leading-tight">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{srv.desc}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-amber-700 text-xs font-semibold group-hover:text-amber-800 transition-colors">
                    <span>Explore tool</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1.5 transition-transform shrink-0" />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ================= TAB 2: LOVE & COMPATIBILITY CALCULATOR ================= */}
        {activeTab === "love" && (
          <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="text-center mb-6">
              <span className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-2.5 border border-rose-200">
                <Heart className="w-6 h-6 fill-rose-500" />
              </span>
              <h3 className="font-serif text-2xl font-bold text-slate-900">Vedic Love & Marriage Compatibility</h3>
              <p className="text-xs text-slate-500 mt-1">
                Enter both names to compute cosmic element synergy and 36 Guna Milan preview.
              </p>
            </div>

            <form onSubmit={calculateLove} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-700 mb-1.5 font-semibold">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Akshay"
                    value={person1}
                    onChange={(e) => setPerson1(e.target.value)}
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:bg-white focus:border-amber-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-700 mb-1.5 font-semibold">
                    Partner&apos;s Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priya"
                    value={person2}
                    onChange={(e) => setPerson2(e.target.value)}
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:bg-white focus:border-amber-400 transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-12 bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-slate-950 font-bold rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Heart className="w-4 h-4 shrink-0" />
                <span>Calculate Compatibility Score</span>
              </button>
            </form>

            {loveResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 p-5 bg-amber-50/60 rounded-2xl border border-amber-200 space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-amber-200/60">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Result</span>
                    <h4 className="font-serif text-lg font-bold text-slate-900">{person1} & {person2}</h4>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-3xl font-bold text-amber-700">{loveResult.score}%</span>
                    <span className="block text-[10px] text-emerald-700 font-bold uppercase">{loveResult.relationshipStatus}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-white rounded-xl border border-amber-100 shadow-sm">
                    <span className="text-slate-500 block">Guna Milan Score</span>
                    <strong className="text-slate-900 text-base">{loveResult.gunaScore} / 36 Gunas</strong>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-amber-100 shadow-sm">
                    <span className="text-slate-500 block">Venus Affinity</span>
                    <strong className="text-rose-600 text-base">Exceptional High</strong>
                  </div>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed p-3.5 bg-white rounded-xl border border-amber-200/60">
                  <strong className="text-amber-800 block mb-0.5">Astrological Guidance:</strong>
                  {loveResult.advice}
                </p>

                <div className="pt-2 text-center">
                  <Link
                    href="/astrologers?type=chat"
                    className="inline-flex items-center gap-2 text-xs text-amber-700 hover:text-amber-800 font-bold"
                  >
                    <span>Talk to a Love Astrologer for Detailed Matchmaking</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* ================= TAB 3: TODAY PANCHANG & SHUBH MUHURAT ================= */}
        {activeTab === "panchang" && (
          <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs text-amber-700 font-bold uppercase tracking-wider">Hindu Vedic Calendar</span>
                <h3 className="font-serif text-2xl font-bold text-slate-900">Today&apos;s Panchang & Shubh Muhurat</h3>
                <p className="text-xs text-slate-500">New Delhi, India (IST) · 27 November 2026</p>
              </div>
              <div className="h-8 px-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-xs font-bold inline-flex items-center justify-center shrink-0">
                Vikram Samvat 2083
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Tithi</span>
                  <strong className="text-slate-900 text-sm">Shukla Chaturdashi</strong>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Upto 04:12 PM</p>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Nakshatra</span>
                  <strong className="text-slate-900 text-sm">Rohini Nakshatra</strong>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Ruled by Moon</p>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Yoga</span>
                  <strong className="text-amber-700 text-sm">Siddhi Yoga (Auspicious)</strong>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Excellent for ventures</p>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Karana</span>
                  <strong className="text-slate-900 text-sm">Taitila</strong>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Upto 03:20 PM</p>
              </div>

              <div className="p-3.5 bg-emerald-50/60 rounded-2xl border border-emerald-200 flex flex-col justify-between">
                <div>
                  <span className="text-emerald-700 block text-[10px] uppercase font-bold">Abhijit Muhurat</span>
                  <strong className="text-slate-900 text-sm">11:46 AM – 12:28 PM</strong>
                </div>
                <p className="text-[10px] text-emerald-600 mt-1">Most auspicious hour</p>
              </div>

              <div className="p-3.5 bg-red-50/60 rounded-2xl border border-red-200 flex flex-col justify-between">
                <div>
                  <span className="text-red-700 block text-[10px] uppercase font-bold">Rahu Kaal (Inauspicious)</span>
                  <strong className="text-slate-900 text-sm">02:50 PM – 04:10 PM</strong>
                </div>
                <p className="text-[10px] text-red-600 mt-1">Avoid starting new work</p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <Sun className="w-5 h-5 text-amber-500 shrink-0" />
                <span className="text-slate-700">Sunrise: <strong>06:51 AM</strong> | Sunset: <strong>05:24 PM</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Moon className="w-5 h-5 text-sky-600 shrink-0" />
                <span className="text-slate-700">Moonrise: <strong>04:48 PM</strong> | Moon Sign: <strong>Vrishabh (Taurus)</strong></span>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 4: FREE 3-CARD TAROT SPREAD ================= */}
        {activeTab === "tarot" && (
          <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl text-center space-y-6">
            <div>
              <span className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-2 border border-amber-200">
                <Layers className="w-6 h-6" />
              </span>
              <h3 className="font-serif text-2xl font-bold text-slate-900">Daily 3-Card Tarot Oracle</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
                Take a deep breath, focus on your pressing question, and draw 3 sacred cards representing your Past, Present, and Future.
              </p>
            </div>

            {!drawnCards ? (
              <div className="py-10">
                <button
                  onClick={drawTarotCards}
                  className="h-12 px-8 bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-slate-950 font-bold rounded-2xl text-sm shadow-md transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>🔮 Draw My 3 Tarot Cards Now</span>
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {drawnCards.map((card, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20, rotateY: 90 }}
                      animate={{ opacity: 1, y: 0, rotateY: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.2 }}
                      className="p-5 rounded-2xl border border-slate-200 bg-slate-50 text-left flex flex-col justify-between min-h-[220px] shadow-sm"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs mb-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                            {idx === 0 ? "1. Past Foundation" : idx === 1 ? "2. Present Energy" : "3. Future Outcome"}
                          </span>
                          <span className="text-2xl">{card.icon}</span>
                        </div>

                        <h4 className="font-serif text-lg font-bold text-slate-900">{card.name}</h4>
                        <span className="text-[10px] text-slate-500 block mb-2">{card.arcana}</span>
                        <p className="text-xs text-slate-600 leading-relaxed">{card.meaning}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={drawTarotCards}
                    className="h-11 px-5 bg-white hover:bg-slate-50 active:scale-95 border border-slate-200 text-slate-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all shadow-sm"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>Shuffle & Draw Again</span>
                  </button>

                  <Link
                    href="/astrologers?type=chat"
                    className="h-11 px-6 bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 font-bold rounded-xl text-xs shadow-sm inline-flex items-center justify-center cursor-pointer transition-all"
                  >
                    Consult a Tarot Reader
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 5: NUMEROLOGY & MULANK CALCULATOR ================= */}
        {activeTab === "numerology" && (
          <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="text-center mb-6">
              <span className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-2 border border-amber-200">
                <Compass className="w-6 h-6" />
              </span>
              <h3 className="font-serif text-2xl font-bold text-slate-900">Mulank & Destiny Number Calculator</h3>
              <p className="text-xs text-slate-500 mt-1">
                Discover your Vedic Mulank (Root Number), Bhagyank (Life Path), and ruling cosmic planet.
              </p>
            </div>

            <form onSubmit={calculateNumerology} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-700 mb-1.5 font-semibold">
                  Select Your Date of Birth
                </label>
                <input
                  type="date"
                  required
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:bg-white focus:border-amber-400 transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-slate-950 font-bold rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>Calculate My Numbers</span>
              </button>
            </form>

            {numResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 p-5 bg-amber-50/60 rounded-2xl border border-amber-200 space-y-4"
              >
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="p-4 bg-white rounded-2xl border border-amber-100 shadow-sm">
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">Mulank (Root Number)</span>
                    <strong className="text-3xl font-serif text-amber-700 block mt-1">{numResult.mulank}</strong>
                    <span className="text-[10px] text-emerald-700 font-medium">Core Character</span>
                  </div>

                  <div className="p-4 bg-white rounded-2xl border border-amber-100 shadow-sm">
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">Bhagyank (Destiny Number)</span>
                    <strong className="text-3xl font-serif text-amber-800 block mt-1">{numResult.bhagyank}</strong>
                    <span className="text-[10px] text-amber-700 font-medium">Life Purpose</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2.5 bg-white rounded-xl border border-amber-100">
                    <span className="text-slate-600">Ruling Celestial Body:</span>
                    <strong className="text-slate-900">{numResult.rulingPlanet}</strong>
                  </div>
                  <div className="flex justify-between p-2.5 bg-white rounded-xl border border-amber-100">
                    <span className="text-slate-600">Favorable Colors:</span>
                    <strong className="text-amber-700">{numResult.favorableColors}</strong>
                  </div>
                  <div className="flex justify-between p-2.5 bg-white rounded-xl border border-amber-100">
                    <span className="text-slate-600">Auspicious Gemstone:</span>
                    <strong className="text-emerald-700">{numResult.luckyStone}</strong>
                  </div>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed p-3.5 bg-white rounded-xl border border-amber-200/60">
                  <strong className="text-amber-800 block mb-0.5">Vedic Numerology Insight:</strong>
                  {numResult.personality}
                </p>
              </motion.div>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
