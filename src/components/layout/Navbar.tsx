"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MessageSquare,
  Phone,
  Flame,
  ChevronDown,
  User as UserIcon,
  LogOut,
  Calendar,
  Bookmark,
  Menu,
  X,
  Wallet,
  Globe,
  Star,
  Compass,
  ShoppingBag,
  BookOpen,
  Sun,
  Moon,
} from "lucide-react";
import { AstroLogo } from "@/components/ui/AstroLogo";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";

export default function Navbar() {
  const { user, isAuthenticated, logout, openAuthModal, walletBalance, openRechargeModal } = useAuth();
  const { language, toggleLanguage, setLanguage, t } = useLanguage();
  const { theme, toggleTheme, setTheme } = useTheme();

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Notification / Trust Bar (Clean White in Light Mode, Midnight Dark in Dark Mode) */}
      <div className="bg-white dark:bg-[#0B0F19] border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 md:px-8 lg:px-10 pr-6 sm:pr-8 md:pr-10 lg:pr-12 xl:pr-16 py-1.5 text-slate-600 dark:text-slate-300 relative z-40 transition-colors duration-200">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center text-[11px] font-medium tracking-wide gap-2">
          {/* Left: Highlights & Live Counters */}
          <div className="flex items-center gap-3 sm:gap-5 flex-wrap">
            <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span>{t.astrologersOnline}</span>
            </div>
            <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>
            <div className="hidden sm:flex items-center gap-1.5 text-slate-800 dark:text-white">
              <Flame className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>{t.firstChatFree}</span>
            </div>
            <span className="hidden lg:inline text-slate-300 dark:text-slate-700">•</span>
            <div className="hidden lg:flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <span>⚡ {t.averageReply}</span>
            </div>
          </div>

          {/* Right: Language switch & Theme switch & Helpline */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* 1. Language Circular Icon Button */}
            <button
              onClick={toggleLanguage}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-amber-400 dark:hover:border-amber-400 text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 flex items-center justify-center transition-all cursor-pointer shadow-sm active:scale-90 group"
              title={language === "en" ? "हिंदी में बदलें (Switch to Hindi)" : "Switch to English"}
              aria-label="Toggle Language"
            >
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform" />
            </button>

            {/* 2. Theme Circular Icon Button */}
            <button
              onClick={toggleTheme}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-amber-400 dark:hover:border-amber-400 text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 flex items-center justify-center transition-all cursor-pointer shadow-sm active:scale-90 group"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? (
                <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 group-hover:scale-110 transition-transform" />
              ) : (
                <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700 group-hover:scale-110 transition-transform" />
              )}
            </button>

            <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
            <span className="hidden sm:inline text-slate-600 dark:text-slate-300 text-[11px]">
              {t.helpline}: <strong className="text-slate-900 dark:text-white font-semibold">+91-9876-543-210</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar (Clean Pure White with Amber Line - Sticky on Scroll) */}
      <header className="bg-white/95 dark:bg-[#0B0F19]/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 py-2.5 sm:py-3 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 pr-6 sm:pr-8 md:pr-10 lg:pr-12 xl:pr-16 sticky top-0 z-50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)] transition-colors">
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

        <div className="max-w-7xl mx-auto flex items-center justify-between relative z-10 gap-2 xl:gap-4">

          {/* Brand Logo - Jai Satyguru Jyotish */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
            <div className="relative flex items-center justify-center">
              <AstroLogo className="w-8 h-8 sm:w-9 sm:h-9 xl:w-10 xl:h-10 group-hover:scale-105 transition-transform duration-300 shrink-0" />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-serif text-base sm:text-lg xl:text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight group-hover:text-amber-600 transition-colors whitespace-nowrap">
                {t.brandName}
              </span>
              <span className="hidden 2xl:block text-[9px] xl:text-[10px] text-amber-700 dark:text-amber-400 tracking-wider uppercase font-semibold leading-tight whitespace-nowrap">
                {t.brandSubtitle}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links & Mega Dropdowns */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 shrink-0 mr-2 xl:mr-4">

            {/* 1. Consultations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("consultations")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="h-9 inline-flex items-center gap-1 px-2 xl:px-2.5 2xl:px-3 rounded-lg text-xs xl:text-[13px] 2xl:text-sm text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50/60 dark:hover:bg-slate-800 transition-all font-medium cursor-pointer whitespace-nowrap group">
                <span>{t.navConsultations}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 group-hover:text-amber-600 transition-transform duration-200 ${activeDropdown === "consultations" ? "rotate-180 text-amber-600" : ""}`} />
              </button>

              {activeDropdown === "consultations" && (
                <div className="absolute top-full left-0 pt-2 w-64 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-xl space-y-1">
                    <Link
                      href="/astrologers?type=chat"
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-amber-600">{t.chatWithAstrologer}</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">{t.chatSubtitle}</div>
                      </div>
                    </Link>

                    <Link
                      href="/astrologers?type=call"
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-amber-600">{t.callWithAstrologer}</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">{t.callSubtitle}</div>
                      </div>
                    </Link>

                    <Link
                      href="/astrologers?free=true"
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/60 hover:bg-amber-100/80 dark:hover:bg-amber-900/40 transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-amber-200 dark:bg-amber-800 text-amber-800 dark:text-amber-200 flex items-center justify-center shrink-0">
                        <Flame className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-amber-900 dark:text-amber-300">{t.freeChatTitle}</div>
                        <div className="text-[10px] text-amber-700 dark:text-amber-400">{t.freeChatSubtitle}</div>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Horoscope Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("horoscope")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="h-9 inline-flex items-center gap-1 px-2 xl:px-2.5 2xl:px-3 rounded-lg text-xs xl:text-[13px] 2xl:text-sm text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50/60 dark:hover:bg-slate-800 transition-all font-medium cursor-pointer whitespace-nowrap group">
                <span>{t.navHoroscope}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 group-hover:text-amber-600 transition-transform duration-200 ${activeDropdown === "horoscope" ? "rotate-180 text-amber-600" : ""}`} />
              </button>

              {activeDropdown === "horoscope" && (
                <div className="absolute top-full left-0 pt-2 w-60 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-xl space-y-1">
                    <a
                      href="#horoscope-section"
                      className="block px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-medium"
                    >
                      Daily Horoscope (Today)
                    </a>
                    <a
                      href="#horoscope-section"
                      className="block px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-medium"
                    >
                      Tomorrow&apos;s Horoscope
                    </a>
                    <a
                      href="#horoscope-section"
                      className="block px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-medium"
                    >
                      Weekly Horoscope
                    </a>
                    <a
                      href="#horoscope-section"
                      className="block px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-medium"
                    >
                      Monthly Horoscope
                    </a>
                    <a
                      href="#horoscope-section"
                      className="block px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-medium"
                    >
                      Yearly Horoscope 2027
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Free Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("services")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="h-9 inline-flex items-center gap-1 px-2.5 xl:px-3 rounded-lg text-xs xl:text-[13px] 2xl:text-sm text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50/60 dark:hover:bg-slate-800 transition-all font-medium cursor-pointer whitespace-nowrap group">
                <span>{t.navFreeServices}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 group-hover:text-amber-600 transition-transform duration-200 ${activeDropdown === "services" ? "rotate-180 text-amber-600" : ""}`} />
              </button>

              {activeDropdown === "services" && (
                <div className="absolute top-full left-0 pt-2 w-64 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-xl space-y-1">
                    <Link
                      href="/kundli"
                      className="block px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                    >
                      <div className="text-xs font-bold text-amber-600 dark:text-amber-400 group-hover:text-amber-700">{t.freeKundliNav}</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">{t.freeKundliDesc}</div>
                    </Link>

                    <a
                      href="#interactive-calculators"
                      className="block px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                    >
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-amber-600">{t.kundliMatchingNav}</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">36 Guna Milan & compatibility</div>
                    </a>

                    <a
                      href="#interactive-calculators"
                      className="block px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                    >
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-amber-600">{t.tarotReadingNav}</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">3-Card love, career & destiny spread</div>
                    </a>

                    <a
                      href="#interactive-calculators"
                      className="block px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                    >
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-amber-600">{t.loveCalcNav}</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">Zodiac and name compatibility</div>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Calculators Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("calculators")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="h-9 inline-flex items-center gap-1 px-2.5 xl:px-3 rounded-lg text-xs xl:text-[13px] 2xl:text-sm text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50/60 dark:hover:bg-slate-800 transition-all font-medium cursor-pointer whitespace-nowrap group">
                <span>{t.navCalculators}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 group-hover:text-amber-600 transition-transform duration-200 ${activeDropdown === "calculators" ? "rotate-180 text-amber-600" : ""}`} />
              </button>

              {activeDropdown === "calculators" && (
                <div className="absolute top-full -left-12 pt-2 w-[380px] sm:w-[420px] z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 shadow-xl grid grid-cols-2 gap-1.5">
                    <a href="#interactive-calculators" className="p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 hover:text-amber-600 transition-colors flex items-center gap-2">
                      <span>❤️</span> <span>Love Calculator</span>
                    </a>
                    <a href="#interactive-calculators" className="p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 hover:text-amber-600 transition-colors flex items-center gap-2">
                      <span>🔢</span> <span>Numerology</span>
                    </a>
                    <a href="#interactive-calculators" className="p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 hover:text-amber-600 transition-colors flex items-center gap-2">
                      <span>☀️</span> <span>Sun Sign</span>
                    </a>
                    <a href="#interactive-calculators" className="p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 hover:text-amber-600 transition-colors flex items-center gap-2">
                      <span>🌙</span> <span>Moon Sign / Rashi</span>
                    </a>
                    <a href="#interactive-calculators" className="p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 hover:text-amber-600 transition-colors flex items-center gap-2">
                      <span>🪐</span> <span>Mangal Dosha</span>
                    </a>
                    <a href="#interactive-calculators" className="p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 hover:text-amber-600 transition-colors flex items-center gap-2">
                      <span>🪐</span> <span>Shani Sade Sati</span>
                    </a>
                    <a href="#interactive-calculators" className="p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 hover:text-amber-600 transition-colors flex items-center gap-2">
                      <span>🔮</span> <span>Nakshatra Finder</span>
                    </a>
                    <a href="#interactive-calculators" className="p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 hover:text-amber-600 transition-colors flex items-center gap-2">
                      <span>🔥</span> <span>FLAMES Test</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* 5. Panchang */}
            <div
              className="relative hidden xl:block"
              onMouseEnter={() => setActiveDropdown("panchang")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="h-9 inline-flex items-center gap-1 px-2 xl:px-2.5 2xl:px-3 rounded-lg text-xs xl:text-[13px] 2xl:text-sm text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50/60 dark:hover:bg-slate-800 transition-all font-medium cursor-pointer whitespace-nowrap group">
                <span>{t.navPanchang}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 group-hover:text-amber-600 transition-transform duration-200 ${activeDropdown === "panchang" ? "rotate-180 text-amber-600" : ""}`} />
              </button>

              {activeDropdown === "panchang" && (
                <div className="absolute top-full left-0 pt-2 w-56 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-xl space-y-1">
                    <a href="#interactive-calculators" className="block px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-medium">
                      Today Panchang
                    </a>
                    <a href="#interactive-calculators" className="block px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-medium">
                      Rahu Kaal Timings
                    </a>
                    <a href="#interactive-calculators" className="block px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-medium">
                      Today Choghadiya
                    </a>
                    <a href="#interactive-calculators" className="block px-3 py-2 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-medium">
                      Shubh Muhurat
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* 6. Shop */}
            <a
              href="#astrotalk-store"
              className="h-9 hidden xl:inline-flex items-center px-2 xl:px-2.5 2xl:px-3 rounded-lg text-xs xl:text-[13px] 2xl:text-sm text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50/60 dark:hover:bg-slate-800 transition-all font-medium cursor-pointer whitespace-nowrap"
            >
              <span>{t.navShop}</span>
            </a>

            {/* 7. Blog */}
            <Link
              href="/learning-center"
              className="h-9 inline-flex items-center px-2 xl:px-2.5 2xl:px-3 rounded-lg text-xs xl:text-[13px] 2xl:text-sm text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50/60 dark:hover:bg-slate-800 transition-all font-medium cursor-pointer whitespace-nowrap"
            >
              <span>{t.navBlog}</span>
            </Link>
          </nav>

          {/* User Controls: Wallet + Login / Profile (with generous right scrollbar margin) */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0 ml-auto pl-3 sm:pl-4 xl:pl-6 border-l border-slate-200 dark:border-slate-800 mr-3 sm:mr-5 md:mr-6 lg:mr-8 xl:mr-10">

            {/* Wallet Balance Pill */}
            <button
              onClick={openRechargeModal}
              className="h-9 sm:h-10 inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 rounded-xl sm:rounded-2xl bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100/90 dark:hover:bg-amber-900/40 border border-amber-300 dark:border-amber-700/60 hover:border-amber-400 text-xs font-semibold text-slate-900 dark:text-amber-300 shadow-sm transition-all active:scale-95 cursor-pointer shrink-0"
              title="Click to recharge wallet"
            >
              <Wallet className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span className="text-amber-800 dark:text-amber-300 font-bold text-xs sm:text-[13px]">₹{walletBalance}</span>
              <span className="inline-block text-[10px] text-amber-950 bg-amber-200 hover:bg-amber-300 px-1.5 sm:px-2 py-0.5 rounded-md sm:rounded-lg uppercase font-bold tracking-wide">
                {t.navAdd}
              </span>
            </button>

            {isAuthenticated && user ? (
              <div className="relative shrink-0">
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="h-9 sm:h-10 inline-flex items-center gap-2 px-2.5 sm:px-3 rounded-xl sm:rounded-2xl bg-slate-50/80 dark:bg-slate-800/80 hover:bg-slate-100/90 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 hover:border-amber-400 shadow-sm transition-all cursor-pointer shrink-0 group"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg object-cover ring-1 ring-amber-400/50 shrink-0"
                  />
                  <span className="text-xs sm:text-[13px] text-slate-800 dark:text-slate-200 font-semibold hidden md:inline max-w-[85px] xl:max-w-[110px] 2xl:max-w-[130px] truncate leading-none">
                    {user.name}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-400 group-hover:text-amber-600 transition-transform duration-200 shrink-0 ${isProfileMenuOpen ? "rotate-180 text-amber-600" : ""}`} />
                </button>

                {isProfileMenuOpen && (
                  <div className="absolute right-0 sm:right-1 top-full mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-xl z-50 divide-y divide-slate-100 dark:divide-slate-800 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="p-3">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{user.phone || user.email}</p>
                    </div>

                    <div className="py-1">
                      <Link
                        href="/kundli"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                      >
                        <Bookmark className="w-3.5 h-3.5 text-amber-500" />
                        <span>{t.navMyKundli}</span>
                      </Link>
                      <Link
                        href="/bookings"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                      >
                        <Calendar className="w-3.5 h-3.5 text-amber-500" />
                        <span>{t.navMyBookings}</span>
                      </Link>
                      <Link
                        href="/astrologers"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-amber-500" />
                        <span>{t.navConsultAstrologers}</span>
                      </Link>
                    </div>

                    <div className="pt-1">
                      <button
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>{t.navLogout}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => openAuthModal("login")}
                className="h-9 sm:h-10 inline-flex items-center justify-center gap-1.5 px-4 bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 font-bold rounded-xl sm:rounded-2xl text-xs shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <UserIcon className="w-3.5 h-3.5 shrink-0" />
                <span>{t.navLogin}</span>
              </button>
            )}

            {/* Mobile menu trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="h-9 w-9 sm:h-10 sm:w-10 inline-flex items-center justify-center lg:hidden rounded-xl sm:rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer shrink-0"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1 animate-in fade-in slide-in-from-top-2 duration-150 bg-white dark:bg-slate-900">
            {/* Quick Language & Theme Circular Controls inside Mobile Menu */}
            <div className="flex items-center justify-between p-3 mb-2 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Language:</span>
                <button
                  onClick={toggleLanguage}
                  className="w-8 h-8 rounded-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-amber-600 dark:text-amber-400 active:scale-95 shadow-sm"
                  title={language === "en" ? "Switch to Hindi" : "Switch to English"}
                  aria-label="Toggle Language"
                >
                  <Globe className="w-4 h-4" />
                </button>
                <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                  {language === "en" ? "EN" : "हिं"}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Theme:</span>
                <button
                  onClick={toggleTheme}
                  className="w-8 h-8 rounded-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-amber-500 active:scale-95 shadow-sm"
                  title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
                  aria-label="Toggle Theme"
                >
                  {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
                </button>
              </div>
            </div>

            <Link
              href="/astrologers?type=chat"
              onClick={() => setIsMobileMenuOpen(false)}
              className="h-10 px-3 rounded-xl text-xs font-semibold text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-slate-800 flex items-center gap-2.5"
            >
              <MessageSquare className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{t.chatWithAstrologer} ({t.firstChatFree})</span>
            </Link>
            <Link
              href="/astrologers?type=call"
              onClick={() => setIsMobileMenuOpen(false)}
              className="h-10 px-3 rounded-xl text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5"
            >
              <Phone className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{t.callWithAstrologer}</span>
            </Link>
            <Link
              href="/kundli"
              onClick={() => setIsMobileMenuOpen(false)}
              className="h-10 px-3 rounded-xl text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5"
            >
              <Compass className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{t.freeKundliNav}</span>
            </Link>
            <a
              href="#horoscope-section"
              onClick={() => setIsMobileMenuOpen(false)}
              className="h-10 px-3 rounded-xl text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5"
            >
              <Star className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{t.navHoroscope} (12 {language === "en" ? "Zodiac Signs" : "राशियाँ"})</span>
            </a>
            <a
              href="#interactive-calculators"
              onClick={() => setIsMobileMenuOpen(false)}
              className="h-10 px-3 rounded-xl text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5"
            >
              <Compass className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{t.navCalculators} & {t.navPanchang}</span>
            </a>
            <a
              href="#astrotalk-store"
              onClick={() => setIsMobileMenuOpen(false)}
              className="h-10 px-3 rounded-xl text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5"
            >
              <ShoppingBag className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{t.navShop}</span>
            </a>
            <Link
              href="/learning-center"
              onClick={() => setIsMobileMenuOpen(false)}
              className="h-10 px-3 rounded-xl text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5"
            >
              <BookOpen className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{t.navBlog}</span>
            </Link>
            <Link
              href="/bookings"
              onClick={() => setIsMobileMenuOpen(false)}
              className="h-10 px-3 rounded-xl text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5"
            >
              <Calendar className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{t.navMyBookings}</span>
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
