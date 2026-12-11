"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, MessageSquare, Phone, Star, ChevronDown, HelpCircle } from "lucide-react";
import Hero from "@/components/sections/Hero";
import ZodiacFan from "@/components/sections/ZodiacFan";
import { FAQS } from "@/data/astrologyData";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { astrologer, feedbackList } = useAuth();
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const publishedReviews = feedbackList.filter((f) => f.moderated !== "Hidden");

  return (
    <main className="flex-1 bg-[var(--surface)] transition-colors">
      {/* 1. Hero & Single Astrologer Card + Direct Chat / Audio CTAs + Quick Shortcuts */}
      <Hero />

      {/* 2. About the Single Astrologer */}
      <section className="py-16 sm:py-20 bg-[var(--surface-alt)] border-b border-[var(--line)] px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl space-y-2"
          >
            <span className="font-utility text-[13px] font-medium uppercase tracking-wider text-[var(--accent-saffron)]">
              {t.aboutSectionBadge}
            </span>
            <h2 className="text-[34px] leading-[41px] font-medium text-[var(--ink)]">
              {t.aboutSectionTitle} — {astrologer.name}
            </h2>
            <p className="text-[16px] leading-[24px] text-[var(--ink-muted)]">
              Rather than browsing dozens of strangers, every session connects directly with our sole Vedic scholar for consistent chart follow-up.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Authentic Parashari Jyotish",
                desc: "Birth chart (Lagna), Navamsa, and Vimshottari Mahadasha analysis grounded in classical Vedic scriptures.",
              },
              {
                icon: MessageSquare,
                title: "One-to-One Chat & Audio",
                desc: "Choose comfortable Text Chat or direct Audio Call — strictly one active consultation at a time for complete attention.",
              },
              {
                icon: Phone,
                title: "No Wallet or Billing Clutter",
                desc: "Zero per-minute charges, zero wallet recharges, and password-based sign-in with full privacy.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="astro-card space-y-3 h-full flex flex-col"
                >
                  <div className="icon-chip">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[20px] leading-[26px] font-medium text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[20px] text-[var(--ink-muted)]">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Daily Planetary Guidance */}
      <ZodiacFan />

      {/* 4. Seeker Feedback & Essential FAQs */}
      <section className="py-16 sm:py-20 bg-[var(--surface-alt)] px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="font-utility text-[13px] font-medium uppercase tracking-wider text-[var(--accent-saffron)]">
              Recent Seeker Feedback
            </span>
            <h2 className="text-[34px] leading-[41px] font-medium text-[var(--ink)]">
              Trusted one-to-one counsel
            </h2>
            <div className="space-y-4">
              {publishedReviews.slice(0, 3).map((rev, idx) => (
                <motion.div
                  key={rev.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="astro-card !p-6 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[15px] font-semibold text-[var(--ink)]">{rev.userName}</span>
                    <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--accent-saffron)]">
                      <Star className="w-3.5 h-3.5 fill-[var(--accent-saffron)]" />
                      {rev.rating}.0
                    </span>
                  </div>
                  <p className="text-[14px] leading-[21px] text-[var(--ink-muted)]">{rev.comment}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="font-utility text-[13px] font-medium uppercase tracking-wider text-[var(--accent-saffron)]">
                  {t.faqSectionBadge}
                </span>
                <h2 className="text-[34px] leading-[41px] font-medium text-[var(--ink)]">
                  {t.faqSectionTitle}
                </h2>
              </div>
              <Link href="/faq" className="text-[14px] font-semibold text-[var(--accent-saffron)] hover:underline shrink-0">
                View all FAQs
              </Link>
            </div>

            <div className="space-y-3">
              {FAQS.slice(0, 4).map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-[var(--card)] border border-[var(--line)] rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-[16px] font-medium text-[var(--ink)] flex items-center gap-2.5">
                        <HelpCircle className="w-4 h-4 text-[var(--accent-saffron)] shrink-0" />
                        <span>{faq.q}</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[var(--ink-muted)] transition-transform duration-200 shrink-0 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-1 text-[14px] leading-[22px] text-[var(--ink-muted)] border-t border-[var(--line)]">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
