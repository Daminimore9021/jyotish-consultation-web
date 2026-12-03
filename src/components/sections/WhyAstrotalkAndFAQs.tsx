"use client";

import React, { useState } from "react";
import { ChevronDown, Compass, HelpCircle, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function WhyAstrotalkAndFAQs() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const FAQS = [
    {
      q: "Why Is Vedic Astrology So Accurate?",
      a: "Vedic astrology (Jyotish) accuracy comes from thousands of years of observational science linking planetary movements (Grahas) to human experiences. Experienced astrologers study your birth chart that maps the cosmic sky at your exact birth moment, providing personalized predictive timelines rather than generic horoscopes."
    },
    {
      q: "Why Choose Jai Satyguru Jyotish?",
      a: "Jai Satyguru Jyotish, led by Vinod Kumar Joshi, provides authentic Parashari and Jaimini Vedic guidance. We connect seekers with rigorously verified, experienced astrologers who deliver transparent, empathetic counsel with genuine karmic and planetary remedies."
    },
    {
      q: "Is Astrology Prediction True?",
      a: "Astrology predictions map the cosmic blueprint and energetic currents of your Karma, but your free will (Purushartha) and daily decisions shape your destiny. Our astrologers help you understand favorable planetary timing so you make well-aligned life choices."
    },
    {
      q: "How Can Online Consultation Help in Predicting Career & Marriage?",
      a: "By examining your 7th house (partnerships) and 10th house (career) alongside ongoing Vimshottari Mahadashas and planetary transits, our astrologers pinpoint favorable transition windows, matching compatibility, and specific Graha Shanti remedies."
    },
    {
      q: "How reliable and private are online sessions?",
      a: "All consultations on Jai Satyguru Jyotish are 100% confidential and 256-bit SSL encrypted. No personal birth details or chat logs are shared with third parties."
    },
    {
      q: "How much does a consultation cost?",
      a: "We offer free introductory tools (Free Janam Kundli, Love Calculator, Panchang) and your first chat consultation is complimentary. Subsequent sessions follow transparent per-minute rates with zero hidden charges."
    }
  ];

  const HOW_IT_WORKS_STEPS = [
    { num: 1, title: "Ancient Wisdom on Your Phone", desc: "Jai Satyguru Jyotish brings thousands of years of Vedic knowledge directly onto your mobile or computer, accessible anywhere." },
    { num: 2, title: "Custom Janam Kundli Preparation", desc: "Using your exact date, time, and birthplace, astrologers map authentic planetary houses and dashas." },
    { num: 3, title: "Flexible Consultation Channels", desc: "Choose between instant Live Chat or direct 1-on-1 HD voice calling according to your comfort." },
    { num: 4, title: "Free Introductory Offerings", desc: "Start your spiritual journey risk-free with free horoscope readings and complimentary first chat." },
    { num: 5, title: "Real-time Planetary Transits", desc: "Astrologers analyze both your birth chart and current celestial transits (Gochar) to predict milestones." },
    { num: 6, title: "Sync with Cosmic Energy", desc: "Daily horoscope guidance and Panchang timings keep your actions aligned with auspicious universal rhythms." },
    { num: 7, title: "100% Confidential & Convenient", desc: "Consult from your home with guaranteed end-to-end privacy and permanent record of remedies." }
  ];

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden bg-slate-50 dark:bg-[#0B0F19] border-t border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-20">

        {/* ================= 1. WHY ASTROLOGY & HOW IT WORKS ================= */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest text-amber-700 dark:text-amber-400 font-bold block mb-2">
              Understand Vedic Astrology
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-slate-900 dark:text-white font-bold">
              Why do You need astrology?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
              Have you ever felt that things in life sometimes happen at just the right time, like someone is silently guiding you? Astrology helps us understand this divine order. Nothing is random; the stars hold clues to your true purpose, health, love, and career.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-lg">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <Compass className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <span>How does Online Astrology Consultation & Services Work?</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div key={step.num} className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1.5 hover:border-amber-300 transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold text-xs flex items-center justify-center shrink-0">
                      {step.num}
                    </span>
                    <h4 className="font-serif text-sm font-bold text-slate-900 dark:text-white">{step.title}</h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-8">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================= 2. WHY CHOOSE ONLINE ASTROLOGER ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
              Why Choose Jai Satyguru Jyotish?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Under the guidance of Vinod Kumar Joshi, we provide the highest echelon of verified Vedic scholarship with the comfort of immediate 24x7 access from your home. Connect with masters from Varanasi, Ujjain, and across India, even if none reside nearby.
            </p>
            <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Transparent per-minute pricing with first session completely free</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>100% private, anonymous, and encrypted consultations</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>4-step rigorous background check on all panel astrologers</span>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg space-y-4">
            <h4 className="font-serif text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <span>Authentic Vedic Remedies & Integrity</span>
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Our certified astrology experts blend the ancient wisdom of Vedic astrology with empathetic counseling. Each practitioner is selected through qualification assessments, panel interviews, live audits, and a 30-day probation period.
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              All prescribed gemstones, yantras, and puja remedies are 100% natural, lab-certified, and energized by authentic Vedic rituals.
            </p>
          </div>
        </div>

        {/* ================= 3. FIRST TIME? READ THESE FIRST (FAQ ACCORDIONS) ================= */}
        <div id="faq-section">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-widest text-amber-700 dark:text-amber-400 font-bold block mb-2">
              Questions, answered
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-slate-900 dark:text-white font-bold">
              First time? Read these first.
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Everything you need to know about Vedic accuracy, predictions, and consultations.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-400 rounded-2xl overflow-hidden transition-all shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-serif text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                      <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                      <span>{faq.q}</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-amber-600 dark:text-amber-400 transition-transform duration-300 shrink-0 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
