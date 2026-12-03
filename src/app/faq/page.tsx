"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, MessageSquare, ShieldCheck } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import Link from "next/link";

interface FaqItem {
  q: string;
  a: string;
  category: "General" | "Consultations" | "Payments & Wallet" | "Kundli & Accuracy";
}

const FAQ_LIST: FaqItem[] = [
  {
    category: "General",
    q: "What is Jai Satyguru Jyotish?",
    a: "Jai Satyguru Jyotish is India's authentic Vedic astrology platform founded by renowned astrologer Vinod Kumar Joshi. We connect seekers with rigorously verified, experienced astrologers for 24×7 live chat, voice calls, Janam Kundli analysis, and practical karmic remedies."
  },
  {
    category: "General",
    q: "How do I start my first free chat consultation?",
    a: "Simply click on any astrologer displaying the 'Free Chat' tag or use the 'Start Free Chat' button on the homepage. You will get instant access to an introductory session without any upfront fee."
  },
  {
    category: "Consultations",
    q: "How does the Live Chat consultation work?",
    a: "Once you connect with an astrologer, a private 1-on-1 chat room opens. You can share your birth details (date, time, and birthplace) and ask questions regarding career, love, marriage, health, or finance. The astrologer analyzes your chart in real-time and responds within seconds."
  },
  {
    category: "Consultations",
    q: "Can I do a voice phone call instead of text chat?",
    a: "Yes! Every verified astrologer offers high-definition 1-on-1 audio voice calling. You can either connect instantly or schedule a slot for later."
  },
  {
    category: "Consultations",
    q: "Are my chats and consultations private?",
    a: "Absolutely 100%. All communications on Jai Satyguru Jyotish are protected with 256-bit SSL encryption. Neither your personal information nor chat transcripts are ever shared with third parties."
  },
  {
    category: "Payments & Wallet",
    q: "How does the wallet recharge system work?",
    a: "You can add money to your in-app wallet using UPI (GPay, PhonePe, Paytm), Credit/Debit cards, or NetBanking. When you recharge, you also receive bonus credits (up to +40% extra). Your wallet balance is deducted on a clear per-minute basis only during active sessions."
  },
  {
    category: "Payments & Wallet",
    q: "What happens if a call or chat gets disconnected?",
    a: "If a session is unexpectedly interrupted due to network issues, your wallet balance is protected. You are only charged for the exact duration of the conversation, and you can reconnect immediately with the same astrologer."
  },
  {
    category: "Kundli & Accuracy",
    q: "How accurate is the Free Janam Kundli generated on the website?",
    a: "Our Janam Kundli calculator uses Swiss Ephemeris astronomical calculations based on exact latitude, longitude, and timezone. It maps authentic Lagna, Moon sign, planetary degrees, Nakshatras, and Vimshottari Mahadashas with 99.9% celestial precision."
  },
  {
    category: "Kundli & Accuracy",
    q: "What if I don't know my exact birth time?",
    a: "If you don't know your exact birth time, our astrologers can perform 'Prashana Kundli' (Horary Astrology based on the moment of the question) or 'Birth Time Rectification' (using major past life milestones) to determine your true astrological coordinates."
  }
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "General", "Consultations", "Payments & Wallet", "Kundli & Accuracy"];

  const filteredFaqs = FAQ_LIST.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  return (
    <main className="flex-1 min-h-screen bg-slate-50 text-slate-900 pb-20">
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Have questions about how Vedic consultations, Kundli matchmaking, or wallet recharges work? Find clear answers below."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8">
        
        {/* Category Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-amber-400 text-slate-950 shadow-sm"
                  : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:border-amber-400 transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-serif text-sm sm:text-base font-bold text-slate-900 flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-amber-600 transition-transform duration-200 shrink-0 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA Card */}
        <div className="p-8 bg-amber-50 border border-amber-200 rounded-3xl text-center space-y-3 mt-12">
          <h4 className="font-serif text-xl font-bold text-slate-900">Still have a question?</h4>
          <p className="text-xs text-slate-600 max-w-md mx-auto">
            Our astrologers and 24x7 support executives are ready to assist you right now.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <Link
              href="/astrologers?type=chat"
              className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-xs shadow transition-all"
            >
              Talk to Astrologer
            </Link>
            <Link
              href="/contact-us"
              className="px-6 py-2.5 bg-white border border-slate-200 hover:border-amber-400 text-slate-800 font-bold rounded-xl text-xs shadow-sm transition-all"
            >
              Contact Support
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
}