"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, User as UserIcon, LogOut, Calendar, Bookmark, Menu, X, Sparkles } from "lucide-react";
import { Facebook, Twitter, Instagram, Youtube } from "@/components/ui/SocialIcons";
import { AstroLogo } from "@/components/ui/AstroLogo";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, isAuthenticated, logout, openAuthModal } = useAuth();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="w-full relative z-50">
      {/* Top Contact Bar */}
      <div className="border-b border-white/10 bg-background/95 backdrop-blur-sm px-4 sm:px-6 py-2">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-[11px] text-text-secondary font-medium tracking-wide gap-2 sm:gap-0">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-primary" />
              <span>support@jaisatygurujyotish.com</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-primary" />
              <span>24x7 Helpline: +91-9876-543-210</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="uppercase tracking-widest text-[10px] text-accent">Vedic Astrology & Guidance</span>
            <div className="flex items-center gap-3">
              <Facebook className="w-3.5 h-3.5 hover:text-primary transition-colors cursor-pointer" />
              <Twitter className="w-3.5 h-3.5 hover:text-primary transition-colors cursor-pointer" />
              <Instagram className="w-3.5 h-3.5 hover:text-primary transition-colors cursor-pointer" />
              <Youtube className="w-3.5 h-3.5 hover:text-primary transition-colors cursor-pointer" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="bg-background/85 backdrop-blur-xl border-b border-white/5 py-4 px-4 sm:px-6 sticky top-0 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="max-w-7xl mx-auto flex items-center justify-between relative z-10">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <AstroLogo className="w-9 h-9 group-hover:scale-105 transition-transform duration-500 shrink-0" />
            <div className="flex flex-col">
              <span className="font-serif text-base sm:text-xl tracking-wider text-white leading-tight font-bold whitespace-nowrap">
                Jai Satyguru Jyotish
              </span>
              <span className="text-[9px] text-primary tracking-widest uppercase">
                Vedic Guidance by Vinod Kumar Joshi
              </span>
            </div>
          </Link>

          {/* Links - Desktop */}
          <nav className="hidden lg:flex items-center gap-7">
            <Link
              href="/"
              className="text-xs uppercase tracking-[0.12em] text-white/80 hover:text-primary transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              href="/kundli"
              className="text-xs uppercase tracking-[0.12em] text-accent hover:text-primary transition-colors font-semibold flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3 text-accent" />
              <span>Kundli (Free)</span>
            </Link>
            <Link
              href="/astrologers"
              className="text-xs uppercase tracking-[0.12em] text-white/80 hover:text-primary transition-colors font-medium"
            >
              Consultation (Chat & Call)
            </Link>
            <Link
              href="/bookings"
              className="text-xs uppercase tracking-[0.12em] text-white/80 hover:text-primary transition-colors font-medium"
            >
              My Bookings
            </Link>
            <Link
              href="/about"
              className="text-xs uppercase tracking-[0.12em] text-white/80 hover:text-primary transition-colors font-medium"
            >
              About
            </Link>
            <Link
              href="/faq"
              className="text-xs uppercase tracking-[0.12em] text-white/80 hover:text-primary transition-colors font-medium"
            >
              FAQ
            </Link>
          </nav>

          {/* User Controls */}
          <div className="flex items-center gap-3">
            {isAuthenticated && user ? (
              <>
                {/* Profile dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    className="flex items-center gap-2 p-1 rounded-xl bg-surface border border-white/10 hover:border-primary/40 transition-colors"
                  >
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-8 h-8 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-lg bg-primary/20 text-accent flex items-center justify-center font-bold text-xs">
                        {user.name ? user.name.charAt(0) : "U"}
                      </div>
                    )}
                    <span className="text-xs text-white font-medium hidden sm:inline max-w-[100px] truncate">
                      {user.name}
                    </span>
                  </button>

                  {isProfileMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-56 bg-surface-elevated border border-primary/30 rounded-2xl p-2 shadow-2xl z-50 divide-y divide-white/5">
                      <div className="p-3">
                        <p className="text-xs font-bold text-white truncate">{user.name}</p>
                        <p className="text-[10px] text-text-secondary truncate">{user.phone || user.email}</p>
                      </div>

                      <div className="py-1">
                        <Link
                          href="/kundli"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-xs text-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                        >
                          <Bookmark className="w-3.5 h-3.5 text-primary" />
                          <span>My Janam Kundli</span>
                        </Link>
                        <Link
                          href="/bookings"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-xs text-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                        >
                          <Calendar className="w-3.5 h-3.5 text-primary" />
                          <span>My Appointments</span>
                        </Link>
                        <Link
                          href="/astrologers"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-xs text-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-accent" />
                          <span>Consult Vinod Kumar Joshi</span>
                        </Link>
                      </div>

                      <div className="pt-1">
                        <button
                          onClick={() => {
                            setIsProfileMenuOpen(false);
                            logout();
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Log Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <button
                onClick={() => openAuthModal("login")}
                className="px-5 py-2.5 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-xl text-xs shadow-md shadow-primary/20 hover:opacity-95 transition-all flex items-center gap-1.5"
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>Login / Register</span>
              </button>
            )}

            {/* Mobile menu trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-surface border border-white/10 text-white/80 hover:text-white"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-white/10 space-y-2">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-xs font-medium text-white hover:bg-white/5"
            >
              Home
            </Link>
            <Link
              href="/kundli"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-xs font-semibold text-accent hover:bg-white/5 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>Kundli (Free Generator)</span>
            </Link>
            <Link
              href="/astrologers"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-xs font-medium text-white hover:bg-white/5"
            >
              Consultation (Chat & Call)
            </Link>
            <Link
              href="/bookings"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-xs font-medium text-white hover:bg-white/5"
            >
              My Appointments
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-xs font-medium text-white hover:bg-white/5"
            >
              About Jai Satyguru Jyotish
            </Link>
            <Link
              href="/faq"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-xs font-medium text-white hover:bg-white/5"
            >
              FAQ
            </Link>

            {/* Mobile Auth & Wallet Bar */}
            <div className="pt-3 border-t border-white/10 space-y-2">
              {isAuthenticated && user ? (
                <>
                  <div className="px-3 py-2 text-xs text-white">
                    Logged in as <strong className="text-accent">{user.name}</strong>
                  </div>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      logout();
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-red-400 hover:bg-red-500/10 rounded-lg transition-colors flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Log Out</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openAuthModal("login");
                  }}
                  className="w-full py-2.5 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-xl text-xs text-center flex items-center justify-center gap-1.5 shadow"
                >
                  <UserIcon className="w-3.5 h-3.5" />
                  <span>Login / Register</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
