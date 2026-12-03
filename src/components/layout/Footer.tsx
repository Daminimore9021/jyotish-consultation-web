"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  Headphones,
  Mail,
  CreditCard,
} from "lucide-react";
import { AstroLogo } from "@/components/ui/AstroLogo";
import { Facebook, Twitter, Instagram, Youtube } from "@/components/ui/SocialIcons";

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-[#0B0F19] border-t border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white relative pt-16 pb-12 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Top Trust Features Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700/60 text-xs shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">Verified Astrologers</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">4-step rigorous background check</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">100% Private</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Confidential & encrypted sessions</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-300 border border-amber-500/30 flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">24x7 Live Helpline</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Available round-the-clock</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-600 dark:text-sky-400 border border-sky-500/30 flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">Secure Payments</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">UPI, Cards & NetBanking</p>
            </div>
          </div>
        </div>

        {/* Multi-column Category Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-xs">

          {/* Column 1: Horoscope */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider border-b border-amber-400/30 pb-2">
              Horoscope
            </h4>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400 font-normal">
              <li><a href="#horoscope-section" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Daily Horoscope</a></li>
              <li><a href="#horoscope-section" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Weekly Horoscope</a></li>
              <li><a href="#horoscope-section" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Monthly Horoscope</a></li>
              <li><a href="#horoscope-section" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Yearly Horoscope</a></li>
              <li><a href="#horoscope-section" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Love Horoscope</a></li>
              <li><a href="#horoscope-section" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Finance Horoscope</a></li>
              <li><a href="#horoscope-section" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Horoscope 2027</a></li>
              <li><a href="#horoscope-section" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Numerology 2027</a></li>
              <li><a href="#horoscope-section" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Chinese Horoscope</a></li>
              <li><a href="#horoscope-section" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Planetary Transit 2027</a></li>
            </ul>
          </div>

          {/* Column 2: Free Services */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider border-b border-amber-400/30 pb-2">
              Free Services
            </h4>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400 font-normal">
              <li><Link href="/kundli" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors font-medium text-amber-600 dark:text-amber-400">Free Janam Kundli</Link></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Kundli Matching</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Love Calculator</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Flames Calculator</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Moon Sign Calculator</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Sun Sign Calculator</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Mulank Calculator</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Destiny Number</a></li>
            </ul>
          </div>

          {/* Column 3: Astrology Resources */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider border-b border-amber-400/30 pb-2">
              Resources
            </h4>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400 font-normal">
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Numerology</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Astrology Yoga</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Compatibility</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Mantras</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Tarot Reading</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Nakshatras</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Shubh Muhurat</a></li>
              <li><a href="#blog-section" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Festivals 2026</a></li>
              <li><a href="#horoscope-section" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Zodiac Signs</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Vastu Shastra</a></li>
              <li><Link href="/learning-center" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Astrology Blog</Link></li>
            </ul>
          </div>

          {/* Column 4: Panchang */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider border-b border-amber-400/30 pb-2">
              Panchang
            </h4>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400 font-normal">
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Today Panchang</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Today Rahu Kaal</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Today Choghadiya</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Today Tithi</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Today Vaar</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Today Hora</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Today Karana</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Today Yoga</a></li>
              <li><a href="#interactive-calculators" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Tomorrow Panchang</a></li>
            </ul>
          </div>

          {/* Column 5: Consultations & Shop */}
          <div id="astrotalk-store" className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider border-b border-amber-400/30 pb-2">
              Shop & Consult
            </h4>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400 font-normal">
              <li><Link href="/astrologers?type=chat" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors font-medium text-emerald-600 dark:text-emerald-400">Chat with Astrologer</Link></li>
              <li><Link href="/astrologers?type=call" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Talk to Astrologer</Link></li>
              <li><Link href="/astrologers?free=true" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors text-amber-600 dark:text-amber-400">Free Astrology Chat</Link></li>
              <li className="pt-2 border-t border-slate-200 dark:border-slate-800 font-semibold text-slate-900 dark:text-white">Spiritual Remedies:</li>
              <li><a href="#astrotalk-store" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Original Rudraksha</a></li>
              <li><a href="#astrotalk-store" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Evil Eye Protection</a></li>
              <li><a href="#astrotalk-store" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Natural Pyrite Stone</a></li>
              <li><a href="#astrotalk-store" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Vastu Tortoise</a></li>
              <li><a href="#astrotalk-store" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Energized Gemstones</a></li>
              <li><a href="#astrotalk-store" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Money Magnet Bracelet</a></li>
            </ul>
          </div>

          {/* Column 6: Corporate Info & Astrologer Portal */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider border-b border-amber-400/30 pb-2">
              Corporate & Join
            </h4>
            <ul className="space-y-2 text-slate-600 dark:text-slate-400 font-normal">
              <li><Link href="/about" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">About Us</Link></li>
              <li><a href="#faq-section" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Client Reviews</a></li>
              <li><a href="#" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Refund & Cancellation</a></li>
              <li><a href="#" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Disclaimer</a></li>
              <li className="pt-2 border-t border-slate-200 dark:border-slate-800 font-semibold text-amber-700 dark:text-amber-400">For Astrologers:</li>
              <li><Link href="/admin" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors text-slate-900 dark:text-white">Astrologer Login</Link></li>
              <li><Link href="/admin" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors text-amber-600 dark:text-amber-400">Astrologer Registration</Link></li>
            </ul>
          </div>

        </div>

        {/* Brand identity & Contact Bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <AstroLogo className="w-10 h-10 shrink-0" />
            <div>
              <span className="font-serif text-lg font-bold text-slate-900 dark:text-white block">Jai Satyguru Jyotish</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400">
                Authentic Vedic Astrology & Janam Kundli Guidance by Vinod Kumar Joshi
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <Mail className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>24x7 Support: </span>
            <a href="mailto:support@jaisatygurujyotish.com" className="text-amber-600 dark:text-amber-400 font-semibold hover:underline">
              support@jaisatygurujyotish.com
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-amber-400 transition-colors cursor-pointer">
              <Facebook className="w-4 h-4" />
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-amber-400 transition-colors cursor-pointer">
              <Instagram className="w-4 h-4" />
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-amber-400 transition-colors cursor-pointer">
              <Twitter className="w-4 h-4" />
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-amber-400 transition-colors cursor-pointer">
              <Youtube className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 dark:text-slate-500 gap-2 text-center sm:text-left">
          <p>© 2026 Jai Satyguru Jyotish. All Rights Reserved.</p>
          <p className="text-[10px]">Secure 256-bit SSL Encrypted Spiritual Consultation Platform</p>
        </div>

      </div>
    </footer>
  );
}
