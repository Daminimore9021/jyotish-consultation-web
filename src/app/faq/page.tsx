"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import { FAQS } from "@/data/astrologyData";

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="flex-1 bg-[var(--surface-alt)] pb-20">
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Clear answers about one-to-one consultations with Vinod Kumar Joshi, password sign-in, and your birth chart privacy."
        badge="FAQs"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 pt-12 space-y-6">
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q}
                className="bg-[var(--card)] border border-[var(--line)] rounded-2xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-[16px] sm:text-[18px] font-medium text-[var(--ink)] flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-[var(--accent-saffron)] shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--ink-muted)] transition-transform shrink-0 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-[14px] sm:text-[15px] leading-[24px] text-[var(--ink-muted)] border-t border-[var(--line)]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="astro-card text-center space-y-4 mt-8">
          <h3 className="text-[23px] font-medium text-[var(--ink)]">Still have a question?</h3>
          <p className="text-[14px] text-[var(--ink-muted)] max-w-md mx-auto">
            Reach out through our Support form or start a consultation directly with Vinod Kumar Joshi.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/astrologer" className="btn-primary !min-h-[44px] !py-2">
              Consult Vinod Kumar Joshi
            </Link>
            <Link href="/contact-us" className="btn-secondary !min-h-[44px] !py-2">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
