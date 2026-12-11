"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  ChevronDown,
  User as UserIcon,
  LogOut,
  History,
  Bookmark,
  Menu,
  X,
  Sun,
  Moon,
  Settings,
  HelpCircle,
  Shield,
  CheckCheck,
  ArrowRight,
  MessageSquare,
  Phone,
  Check,
} from "lucide-react";
import { AstroLogo } from "@/components/ui/AstroLogo";
import { useAuth } from "@/context/AuthContext";
import { useLanguage, LANGUAGE_OPTIONS } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import BookingModal from "@/components/booking/BookingModal";

export default function Navbar() {
  const pathname = usePathname();
  const {
    user,
    isAuthenticated,
    astrologer,
    notifications,
    unreadNotificationCount,
    markNotificationRead,
    markAllNotificationsRead,
    logout,
    openAuthModal,
  } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const [openNavDropdown, setOpenNavDropdown] = useState<string | null>(null);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isQuickConsultOpen, setIsQuickConsultOpen] = useState(false);
  const [quickConsultMode, setQuickConsultMode] = useState<"chat" | "audio">("chat");

  const isOnline = astrologer.availability === "online";

  const closeAllPopovers = () => {
    setIsLangOpen(false);
    setIsNotifOpen(false);
    setIsProfileMenuOpen(false);
  };

  const openConsultModal = (mode: "chat" | "audio") => {
    setQuickConsultMode(mode);
    setIsQuickConsultOpen(true);
    setOpenNavDropdown(null);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#fefdf7]/95 dark:bg-black/95 backdrop-blur-md border-b border-[#1a120814] dark:border-white/15 transition-colors duration-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center gap-3 lg:gap-6">
          {/* Left: Brand Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0 group min-w-0">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              className="shrink-0"
            >
              <AstroLogo className="w-8 h-8 sm:w-9 sm:h-9 group-hover:scale-105 transition-transform duration-300" />
            </motion.div>
            <span className="text-[15px] sm:text-[18px] xl:text-[19px] font-semibold tracking-tight text-[#1a1208] dark:text-white whitespace-nowrap truncate max-w-[170px] sm:max-w-none">
              {t.brandName}
            </span>
          </Link>

          {/* Center: Clean Horizontal Nav Links (Screenshot Style, Single-Astrologer Scope) */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 font-utility text-[14px] xl:text-[15px] whitespace-nowrap">
            {/* Consultations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenNavDropdown("consultations")}
              onMouseLeave={() => setOpenNavDropdown(null)}
            >
              <button
                type="button"
                className="inline-flex items-center gap-1 py-2 text-[#1a1208] dark:text-white hover:text-[#c97812] dark:hover:text-[#f7ee7a] transition-colors cursor-pointer"
              >
                <span>{t.navConsultations}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              <AnimatePresence>
                {openNavDropdown === "consultations" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.14 }}
                    className="absolute left-0 top-full pt-1 w-64 z-50"
                  >
                    <div className="bg-white dark:bg-[#111114] border border-[#1a120814] dark:border-white/15 rounded-2xl p-2 shadow-xl space-y-1">
                      <button
                        type="button"
                        onClick={() => openConsultModal("chat")}
                        className="w-full text-left flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#fef9dc]/60 dark:hover:bg-white/10 cursor-pointer"
                      >
                        <div className="icon-chip !p-2">
                          <MessageSquare className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[13px] font-semibold text-[#1a1208] dark:text-white">
                            {t.btnChat}
                          </div>
                          <div className="text-[11px] text-[#6b5a45] dark:text-zinc-400">
                            {astrologer.name}
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => openConsultModal("audio")}
                        className="w-full text-left flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#fef9dc]/60 dark:hover:bg-white/10 cursor-pointer"
                      >
                        <div className="icon-chip !p-2">
                          <Phone className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[13px] font-semibold text-[#1a1208] dark:text-white">
                            {t.btnCall}
                          </div>
                          <div className="text-[11px] text-[#6b5a45] dark:text-zinc-400">
                            1-on-1 Voice Call
                          </div>
                        </div>
                      </button>

                      <Link
                        href="/astrologer"
                        onClick={() => setOpenNavDropdown(null)}
                        className="flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium text-[#1a1208] dark:text-white hover:bg-[#fef9dc]/60 dark:hover:bg-white/10"
                      >
                        <span>{t.navAstrologerProfile}</span>
                        <span
                          className={`w-2 h-2 rounded-full ${isOnline ? "bg-[#2cb459]" : "bg-[#c97812]"
                            }`}
                        />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Horoscope Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenNavDropdown("horoscope")}
              onMouseLeave={() => setOpenNavDropdown(null)}
            >
              <a
                href="/#horoscope-section"
                className="inline-flex items-center gap-1 py-2 text-[#1a1208] dark:text-white hover:text-[#c97812] dark:hover:text-[#f7ee7a] transition-colors"
              >
                <span>{t.navHoroscope}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </a>

              <AnimatePresence>
                {openNavDropdown === "horoscope" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.14 }}
                    className="absolute left-0 top-full pt-1 w-48 z-50"
                  >
                    <div className="bg-white dark:bg-[#111114] border border-[#1a120814] dark:border-white/15 rounded-2xl p-2 shadow-xl space-y-1 text-[13px]">
                      {[t.tabToday, t.tabTomorrow, t.tabWeekly, t.tabMonthly].map((label) => (
                        <a
                          key={label}
                          href="/#horoscope-section"
                          onClick={() => setOpenNavDropdown(null)}
                          className="block px-3 py-2 rounded-xl text-[#1a1208] dark:text-white hover:bg-[#fef9dc]/60 dark:hover:bg-white/10"
                        >
                          {label}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/kundli"
              className={`py-2 transition-colors ${pathname === "/kundli"
                ? "font-medium text-[#c97812] dark:text-[#f7ee7a]"
                : "text-[#1a1208] dark:text-white hover:text-[#c97812] dark:hover:text-[#f7ee7a]"
                }`}
            >
              {t.navKundli}
            </Link>

            <Link
              href="/bookings"
              className={`py-2 transition-colors ${pathname === "/bookings"
                ? "font-medium text-[#c97812] dark:text-[#f7ee7a]"
                : "text-[#1a1208] dark:text-white hover:text-[#c97812] dark:hover:text-[#f7ee7a]"
                }`}
            >
              {t.navHistory}
            </Link>

            {/* Support Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenNavDropdown("support")}
              onMouseLeave={() => setOpenNavDropdown(null)}
            >
              <button
                type="button"
                className="inline-flex items-center gap-1 py-2 text-[#1a1208] dark:text-white hover:text-[#c97812] dark:hover:text-[#f7ee7a] transition-colors cursor-pointer"
              >
                <span>{t.navSupport}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              <AnimatePresence>
                {openNavDropdown === "support" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.14 }}
                    className="absolute left-0 top-full pt-1 w-48 z-50"
                  >
                    <div className="bg-white dark:bg-[#111114] border border-[#1a120814] dark:border-white/15 rounded-2xl p-2 shadow-xl space-y-1 text-[13px]">
                      <Link
                        href="/contact-us"
                        onClick={() => setOpenNavDropdown(null)}
                        className="block px-3 py-2 rounded-xl text-[#1a1208] dark:text-white hover:bg-[#fef9dc]/60 dark:hover:bg-white/10"
                      >
                        Help &amp; Support
                      </Link>
                      <Link
                        href="/faq"
                        onClick={() => setOpenNavDropdown(null)}
                        className="block px-3 py-2 rounded-xl text-[#1a1208] dark:text-white hover:bg-[#fef9dc]/60 dark:hover:bg-white/10"
                      >
                        FAQs
                      </Link>
                      <Link
                        href="/about"
                        onClick={() => setOpenNavDropdown(null)}
                        className="block px-3 py-2 rounded-xl text-[#1a1208] dark:text-white hover:bg-[#fef9dc]/60 dark:hover:bg-white/10"
                      >
                        About Us
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/admin"
              className={`py-2 transition-colors ${pathname?.startsWith("/admin")
                ? "font-medium text-[#c97812] dark:text-[#f7ee7a]"
                : "text-[#1a1208] dark:text-white hover:text-[#c97812] dark:hover:text-[#f7ee7a]"
                }`}
            >
              {t.navAdmin}
            </Link>
          </nav>

          {/* Right Controls: Circular Sun/Moon + Circular अA Lang Picker + Bell + User + Side-Aligned Glowing Yellow Pill */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 ml-auto">
            {/* 1. Circular Theme Toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white dark:bg-[#111114] border border-[#c97812]/30 dark:border-white/15 hover:bg-[#f7ee7a] dark:hover:bg-[#f7ee7a] text-[#1a1208] dark:text-[#f7ee7a] dark:hover:text-[#1a1208] flex items-center justify-center transition-colors cursor-pointer"
              title={theme === "dark" ? "Light Theme" : "Dark Theme"}
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.button>

            {/* 2. Circular Language Switcher (English / Hindi / Gujarati) */}
            <div className="relative">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  const next = !isLangOpen;
                  closeAllPopovers();
                  setIsLangOpen(next);
                }}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white dark:bg-[#111114] border border-[#1a120814] dark:border-white/15 hover:bg-[#f7ee7a] dark:hover:bg-[#f7ee7a] text-[#1a1208] dark:text-white dark:hover:text-[#1a1208] flex items-center justify-center text-[11px] font-semibold transition-colors cursor-pointer"
                title="Select Language (English / Hindi / Gujarati)"
                aria-label="Select Language"
              >
                {language === "en" ? "अA" : language === "hi" ? "हिं" : "ગુ"}
              </motion.button>

              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-[#111114] border border-[#1a120814] dark:border-white/15 rounded-2xl p-1.5 shadow-xl z-50 space-y-1"
                  >
                    {LANGUAGE_OPTIONS.map((opt) => {
                      const active = language === opt.code;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => {
                            setLanguage(opt.code);
                            setIsLangOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] transition-colors cursor-pointer ${active
                            ? "bg-[#f7ee7a] text-[#1a1208] font-semibold"
                            : "text-[#1a1208] dark:text-white hover:bg-[#fef9dc]/60 dark:hover:bg-white/10"
                            }`}
                        >
                          <span>
                            {opt.nativeLabel}{" "}
                            <span className="text-[11px] opacity-65">({opt.label})</span>
                          </span>
                          {active && <Check className="w-3.5 h-3.5" />}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 3. Circular Notifications Bell */}
            <div className="relative">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  const next = !isNotifOpen;
                  closeAllPopovers();
                  setIsNotifOpen(next);
                }}
                className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white dark:bg-[#111114] border border-[#1a120814] dark:border-white/15 hover:bg-[#f7ee7a] dark:hover:bg-[#f7ee7a] text-[#1a1208] dark:text-white dark:hover:text-[#1a1208] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Notifications"
                title={t.navNotifications}
              >
                <Bell className="w-4 h-4" />
                {unreadNotificationCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#c97812] text-white text-[10px] font-semibold flex items-center justify-center">
                    {unreadNotificationCount}
                  </span>
                )}
              </motion.button>

              <AnimatePresence>
                {isNotifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="fixed sm:absolute left-4 right-4 sm:left-auto sm:right-0 top-16 sm:top-full mt-2 sm:w-80 bg-white dark:bg-[#111114] border border-[#1a120814] dark:border-white/15 rounded-2xl shadow-xl p-4 z-50 space-y-3"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-[#1a120814] dark:border-white/15">
                      <span className="text-[14px] font-semibold text-[#1a1208] dark:text-white">
                        {t.navNotifications}
                      </span>
                      {unreadNotificationCount > 0 && (
                        <button
                          onClick={markAllNotificationsRead}
                          className="text-[12px] font-medium text-[#c97812] dark:text-[#f7ee7a] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <CheckCheck className="w-3.5 h-3.5" />
                          Mark all read
                        </button>
                      )}
                    </div>

                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <p className="text-[13px] text-[#6b5a45] dark:text-zinc-400 py-4 text-center">
                          No notifications right now.
                        </p>
                      ) : (
                        notifications.slice(0, 4).map((n) => (
                          <Link
                            key={n.id}
                            href={n.href || "/notifications"}
                            onClick={() => {
                              markNotificationRead(n.id);
                              setIsNotifOpen(false);
                            }}
                            className={`block p-2.5 rounded-xl border transition-colors ${n.read
                              ? "bg-white dark:bg-black/40 border-transparent hover:bg-[#fffdf2] dark:hover:bg-white/5"
                              : "bg-[#fef9dc]/60 dark:bg-white/10 border-[#1a120814] dark:border-white/15"
                              }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[13px] font-semibold text-[#1a1208] dark:text-white truncate">
                                {n.title}
                              </span>
                              {!n.read && <span className="w-2 h-2 rounded-full bg-[#c97812] shrink-0" />}
                            </div>
                            <p className="text-[12px] text-[#6b5a45] dark:text-zinc-400 line-clamp-2 mt-0.5">
                              {n.body}
                            </p>
                          </Link>
                        ))
                      )}
                    </div>

                    <Link
                      href="/notifications"
                      onClick={() => setIsNotifOpen(false)}
                      className="block text-center text-[13px] font-semibold text-[#1a1208] py-2 rounded-full bg-[#f7ee7a] hover:opacity-90 transition-opacity"
                    >
                      View All Notifications
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 4. Circular Profile Icon */}
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => {
                    const next = !isProfileMenuOpen;
                    closeAllPopovers();
                    setIsProfileMenuOpen(next);
                  }}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white dark:bg-[#111114] border border-[#1a120814] dark:border-white/15 hover:border-[#c97812] p-0.5 flex items-center justify-center transition-colors cursor-pointer"
                  title={user.name}
                  aria-label="User Profile"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </button>

                <AnimatePresence>
                  {isProfileMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.16 }}
                      className="absolute right-0 top-full mt-2 w-60 bg-white dark:bg-[#111114] border border-[#1a120814] dark:border-white/15 rounded-2xl p-2 shadow-xl z-50 divide-y divide-[#1a120814] dark:divide-white/10"
                    >
                      <div className="p-3">
                        <p className="text-[14px] font-semibold text-[#1a1208] dark:text-white truncate">
                          {user.name}
                        </p>
                        <p className="text-[12px] text-[#6b5a45] dark:text-zinc-400 truncate">
                          {user.email || user.phone}
                        </p>
                      </div>

                      <div className="py-1 font-utility text-[13px]">
                        <Link
                          href="/profile"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#1a1208] dark:text-white hover:bg-[#fef9dc]/60 dark:hover:bg-white/10"
                        >
                          <Settings className="w-4 h-4 text-[#c97812] dark:text-[#f7ee7a]" />
                          <span>{t.navProfile}</span>
                        </Link>
                        <Link
                          href="/kundli"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#1a1208] dark:text-white hover:bg-[#fef9dc]/60 dark:hover:bg-white/10"
                        >
                          <Bookmark className="w-4 h-4 text-[#c97812] dark:text-[#f7ee7a]" />
                          <span>{t.navMyKundli}</span>
                        </Link>
                        <Link
                          href="/bookings"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#1a1208] dark:text-white hover:bg-[#fef9dc]/60 dark:hover:bg-white/10"
                        >
                          <History className="w-4 h-4 text-[#c97812] dark:text-[#f7ee7a]" />
                          <span>{t.navHistory}</span>
                        </Link>
                        <Link
                          href="/contact-us"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#1a1208] dark:text-white hover:bg-[#fef9dc]/60 dark:hover:bg-white/10"
                        >
                          <HelpCircle className="w-4 h-4 text-[#c97812] dark:text-[#f7ee7a]" />
                          <span>{t.navSupport}</span>
                        </Link>
                        <Link
                          href="/admin"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#1a1208] dark:text-white hover:bg-[#fef9dc]/60 dark:hover:bg-white/10"
                        >
                          <Shield className="w-4 h-4 text-[#c97812] dark:text-[#f7ee7a]" />
                          <span>Admin Panel</span>
                        </Link>
                      </div>

                      <div className="pt-1">
                        <button
                          onClick={() => {
                            setIsProfileMenuOpen(false);
                            logout();
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-[#d94b3d] hover:bg-[#d94b3d]/10 cursor-pointer"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>{t.navLogout}</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                onClick={() => openAuthModal("login")}
                className="w-9 h-9 rounded-full bg-white dark:bg-[#111114] border border-[#1a120814] dark:border-white/15 hover:bg-[#f7ee7a] text-[#1a1208] dark:text-white flex items-center justify-center transition-colors cursor-pointer"
                title={t.navLogin}
                aria-label={t.navLogin}
              >
                <UserIcon className="w-4 h-4" />
              </button>
            )}

            {/* Hairline Separator before Far-Right Talk Now CTA */}
            <span className="hidden sm:block h-6 w-px bg-[#1a120814] dark:bg-white/15 mx-1 sm:mx-2.5" aria-hidden="true" />

            {/* 5. Sunlit Glowing Yellow Pill CTA (Aligned on Far Right with Live Pulse & Shimmer) */}
            <motion.button
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => openConsultModal("chat")}
              className="hidden sm:inline-flex items-center gap-2 px-4 xl:px-5 py-2 rounded-full bg-[#f7ee7a] text-[#1a1208] text-[13px] font-semibold shadow-[0_6px_24px_rgba(247,238,122,0.85)] hover:bg-[#f4e85c] transition-all cursor-pointer whitespace-nowrap shrink-0 relative overflow-hidden group talk-now-btn"
            >
              <span className="talk-now-shimmer pointer-events-none" aria-hidden="true" />
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    isOnline ? "bg-[#2cb459]" : "bg-[#c97812]"
                  }`}
                />
                <span
                  className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                    isOnline ? "bg-[#2cb459]" : "bg-[#c97812]"
                  }`}
                />
              </span>
              <span className="relative">{t.navTalkNow}</span>
              <span className="hidden xl:inline opacity-35 relative">|</span>
              <span className="hidden xl:inline font-medium relative">{t.navChatAudioTag}</span>
              <ArrowRight className="w-3.5 h-3.5 relative transition-transform duration-200 group-hover:translate-x-0.5 shrink-0" />
            </motion.button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white dark:bg-[#111114] border border-[#1a120814] dark:border-white/15 flex items-center justify-center text-[#1a1208] dark:text-white cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden px-4 pb-5 pt-3 border-t border-[#1a120814] dark:border-white/15 space-y-2 font-utility text-[14px] overflow-hidden"
            >
              {[
                { label: t.navHome, href: "/" },
                { label: t.navAstrologerProfile, href: "/astrologer" },
                { label: t.navHistory, href: "/bookings" },
                { label: t.navKundli, href: "/kundli" },
                { label: t.navSupport, href: "/contact-us" },
                { label: t.navAdmin, href: "/admin" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3.5 py-2.5 rounded-xl text-[#1a1208] dark:text-white hover:bg-[#fef9dc]/60 dark:hover:bg-white/10"
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-2 border-t border-[#1a120814] dark:border-white/15">
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openConsultModal("chat");
                  }}
                  className="btn-primary w-full !min-h-[44px] !py-2.5"
                >
                  <span>{t.navTalkNow} · {t.navChatAudioTag}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <BookingModal
        isOpen={isQuickConsultOpen}
        onClose={() => setIsQuickConsultOpen(false)}
        defaultMode={quickConsultMode}
      />
    </>
  );
}
