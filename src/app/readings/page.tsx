"use client";

import React from "react";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import { Sparkles, Compass, Heart, Briefcase, Moon, ArrowRight, ShieldCheck } from "lucide-react";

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
    icon: Sparkles,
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
                className="bg-surface/90 border border-primary/20 rounded-3xl p-8 backdrop-blur-xl shadow-lg hover:border-primary/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-white mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <Link
                  href={item.link}
                  className="inline-flex items-center justify-between w-full p-4 rounded-2xl bg-surface-elevated hover:bg-primary/20 border border-white/10 hover:border-primary/40 text-white transition-all text-xs font-semibold group"
                >
                  <span>{item.action}</span>
                  <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
