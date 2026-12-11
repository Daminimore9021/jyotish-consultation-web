import React from "react";
import Link from "next/link";
import { ShieldCheck, Heart, Lock, MessageSquare, ArrowRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import { MAIN_ASTROLOGER } from "@/data/astrologyData";

export default function AboutPage() {
  return (
    <main className="flex-1 bg-[var(--surface-alt)] pb-20">
      <PageHero
        title="About Jai Satyguru Jyotish"
        subtitle="A dedicated one-to-one Vedic astrology consultation platform centered around Chief Jyotish Vinod Kumar Joshi."
        badge="Our Mission"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-12 space-y-14">
        {/* Main Astrologer & Mission */}
        <div className="astro-card grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 flex justify-center">
            <img
              src={MAIN_ASTROLOGER.avatar}
              alt={MAIN_ASTROLOGER.name}
              className="w-64 h-72 rounded-2xl object-cover border border-[var(--line)]"
            />
          </div>

          <div className="md:col-span-8 space-y-4">
            <span className="astro-pill inline-block text-[12px] font-utility font-medium bg-[var(--surface-alt)]">
              {MAIN_ASTROLOGER.experienceYears}+ Years of Classical Vedic Guidance
            </span>
            <h2 className="text-[30px] sm:text-[34px] leading-[41px] font-medium text-[var(--ink)]">
              Personal astrology grounded in trust, clarity, and calm counsel.
            </h2>
            <p className="text-[15px] leading-[24px] text-[var(--ink-muted)]">
              <strong>Jai Satyguru Jyotish</strong> is purposefully built around a single dedicated Vedic scholar — <strong>{MAIN_ASTROLOGER.name}</strong> — so seekers never have to navigate crowded marketplaces or confusing pricing tiers.
            </p>
            <p className="text-[15px] leading-[24px] text-[var(--ink-muted)]">
              All consultations take place one-to-one via private Text Chat or direct Audio Call, with zero per-minute charges, zero wallet recharges, and strict respect for your birth data privacy.
            </p>
            <div className="pt-2">
              <Link href="/astrologer" className="btn-primary !min-h-[46px] !py-2.5">
                <span>View Astrologer Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Principles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: "Single Verified Scholar",
              desc: "Consistent Vedic interpretation from one experienced Jyotish across every follow-up.",
            },
            {
              icon: Heart,
              title: "No Fear Tactics",
              desc: "Grounded, constructive remedies focused on clarity and peace of mind.",
            },
            {
              icon: Lock,
              title: "100% Private",
              desc: "Your birth chart details, chat transcripts, and call records stay strictly confidential.",
            },
            {
              icon: MessageSquare,
              title: "Zero Billing Model",
              desc: "No wallets, recharge offers, or per-minute deductions — just focused guidance.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="astro-card space-y-3">
                <div className="icon-chip">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-[18px] font-medium text-[var(--ink)]">{item.title}</h3>
                <p className="text-[14px] text-[var(--ink-muted)] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
