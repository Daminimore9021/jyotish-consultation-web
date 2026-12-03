import React from "react";
import Link from "next/link";
import { Sun, ShieldCheck, Heart, Award, Users, Phone, ArrowRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

export default function AboutPage() {
  return (
    <main className="flex-1 min-h-screen bg-slate-50 text-slate-900 pb-20">
      <PageHero
        title="About Jai Satyguru Jyotish"
        subtitle="Empowering millions worldwide with authentic Vedic astrology, Janam Kundli analysis, and compassionate spiritual guidance under Vinod Kumar Joshi."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        
        {/* Founder & Mission Section */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-md grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 flex justify-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=500"
                alt="Vinod Kumar Joshi"
                className="w-64 h-72 sm:w-72 sm:h-80 rounded-2xl object-cover shadow-xl border-4 border-amber-300"
              />
              <div className="absolute -bottom-3 -right-3 bg-amber-400 text-slate-950 px-3.5 py-1.5 rounded-xl font-bold text-xs shadow-md">
                20+ Years Vedic Legacy
              </div>
            </div>
          </div>

          <div className="md:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
              <Sun className="w-3.5 h-3.5 text-amber-600" />
              <span>Founded on Vedic Truth</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Guidance grounded in pure science, empathy, and cosmic precision.
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              <strong>Jai Satyguru Jyotish</strong> was established by <strong>Vinod Kumar Joshi</strong> to strip away blind superstition from traditional astrology and restore Vedic Jyotish to its noble origin: a divine lantern of cosmic clarity.
            </p>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              With classical roots in Parashari, Jaimini, and Lal Kitab traditions, our platform brings together top certified astrologers from Varanasi, Ujjain, Haridwar, and South India directly to your smartphone 24×7.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/astrologers?type=chat"
                className="h-11 px-6 inline-flex items-center justify-center bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-xs shadow transition-all gap-2"
              >
                <span>Talk with Vinod Kumar Joshi</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Pillars of Integrity */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-widest text-amber-700 font-bold block mb-1">
              Our Principles
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
              Why seekers choose Jai Satyguru Jyotish
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-md transition-all space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-base font-bold text-slate-900">4-Step Verification</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Every astrologer undergoes qualification checks, panel viva, test case audits, and a 30-day monitored probation.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-md transition-all space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-base font-bold text-slate-900">Empathetic Counsel</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Zero fear tactics. We focus on constructive, actionable remedies and mental clarity to help you overcome life blocks.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-md transition-all space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-base font-bold text-slate-900">100% Privacy</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                256-bit encrypted chat and audio calling. Your birth data and personal discussions remain strictly confidential.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-md transition-all space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-base font-bold text-slate-900">Fair Pricing</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                First chat is complimentary. Transparent per-minute billing with no hidden fees and easy wallet recharges.
              </p>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}