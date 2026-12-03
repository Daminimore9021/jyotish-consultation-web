"use client";

import React from "react";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import { Sun, Compass, Heart, Briefcase, Moon, ArrowRight, ShieldCheck } from "lucide-react";

const READING_TYPES = [
  {
    title: "Free Vedic Janam Kundli",
    desc: "Complete birth chart analysis, planetary degrees, Bhavas, and Vimshottari Mahadasha timeline.",
    badge: "Most Popular",
    link: "/kundli",
    icon: Compass,
    action: "Generate Kundli Now"
  },
  {
    title: "Live Astrologer Consultation",
    desc: "1-on-1 private consultation via Live Chat or Voice Call with certified Vedic Gurus.",
    badge: "24x7 Available",
    link: "/astrologers",
    icon: Sun,
    action: "Consult Online"
  },
  {
    title: "Kundli Milan & Gun Milan",
    desc: "Ashtakoot 36-point matching for prospective brides & grooms with Manglik dosha remedies.",
    badge: "Marriage Astrology",
    link: "/kundli",
    icon: Heart,
    action: "Check Compatibility"
  },
  {
    title: "Career & Business Guidance",
    desc: "10th house analysis, business partner matching, and opportune muhurats for investments.",
    badge: "Wealth & Dharma",
    link: "/astrologers",
    icon: Briefcase,
    action: "Ask Career Guru"
  }
];

export default function ReadingsPage() {
  return (
    <main className="flex-1 min-h-[60vh]">
      <PageHero
        title="Astrological Readings & Reports"
        subtitle="Unveil the blueprint of your destiny with Vedic charts, personalized planetary transit reports, and live consultations."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {READING_TYPES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:border-amber-400 dark:hover:border-amber-400 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-center justify-center text-amber-600 dark:text-amber-400">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/60 px-3 py-1 rounded-full border border-amber-200 dark:border-amber-800">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-slate-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <Link
                  href={item.link}
                  className="inline-flex items-center justify-between w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 hover:bg-amber-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 hover:border-amber-400 text-slate-900 dark:text-white transition-all text-xs font-semibold group"
                >
                  <span>{item.action}</span>
                  <ArrowRight className="w-4 h-4 text-amber-600 dark:text-amber-400 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
