"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock, Headphones, MessageSquare, Phone } from "lucide-react";
import { AstroLogo } from "@/components/ui/AstroLogo";

export default function Footer() {
  return (
    <footer className="bg-[var(--surface)] border-t border-[var(--line)] text-[var(--ink)] pt-14 pb-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        {/* Trust Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-5 flex items-center gap-3.5 h-full">
            <div className="icon-chip shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-[15px] text-[var(--ink)]">Single Verified Jyotish</h4>
              <p className="text-[13px] text-[var(--ink-muted)]">20+ yrs Vedic guidance by Vinod Kumar Joshi</p>
            </div>
          </div>

          <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-5 flex items-center gap-3.5 h-full">
            <div className="icon-chip shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-[15px] text-[var(--ink)]">Private 1-on-1 Sessions</h4>
              <p className="text-[13px] text-[var(--ink-muted)]">Confidential chat &amp; voice consultations</p>
            </div>
          </div>

          <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-5 flex items-center gap-3.5 h-full">
            <div className="icon-chip shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-[15px] text-[var(--ink)]">Text Chat &amp; Audio Call</h4>
              <p className="text-[13px] text-[var(--ink-muted)]">Zero per-minute billing or wallet charges</p>
            </div>
          </div>

          <div className="bg-[var(--card)] border border-[var(--line)] rounded-2xl p-5 flex items-center gap-3.5 h-full">
            <div className="icon-chip shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-[15px] text-[var(--ink)]">Dedicated Support</h4>
              <p className="text-[13px] text-[var(--ink-muted)]">Direct help &amp; clear FAQ answers</p>
            </div>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4 border-t border-[var(--line)]">
          <div className="md:col-span-5 space-y-3">
            <Link href="/" className="inline-flex items-center gap-3">
              <AstroLogo className="w-9 h-9" />
              <div>
                <span className="text-[20px] font-semibold text-[var(--ink)] block leading-tight">
                  Jai Satyguru Jyotish
                </span>
                <span className="font-utility text-[12px] text-[var(--ink-muted)]">
                  Vedic Guidance · Vinod Kumar Joshi
                </span>
              </div>
            </Link>
            <p className="text-[14px] text-[var(--ink-muted)] max-w-md leading-relaxed">
              A calm, direct Vedic astrology consultation platform built around one trusted Jyotish, clear birth-chart analysis, and simple Chat &amp; Audio guidance.
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5">
            <h5 className="text-[14px] font-semibold text-[var(--ink)]">Consultation</h5>
            <ul className="space-y-2 text-[14px] text-[var(--ink-muted)]">
              <li>
                <Link href="/astrologer" className="hover:text-[var(--ink)] transition-colors">
                  Astrologer Profile
                </Link>
              </li>
              <li>
                <Link href="/bookings" className="hover:text-[var(--ink)] transition-colors">
                  Consultation History
                </Link>
              </li>
              <li>
                <Link href="/kundli" className="hover:text-[var(--ink)] transition-colors">
                  Birth Details &amp; Kundli
                </Link>
              </li>
              <li>
                <Link href="/notifications" className="hover:text-[var(--ink)] transition-colors">
                  Notifications
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2.5">
            <h5 className="text-[14px] font-semibold text-[var(--ink)]">Account</h5>
            <ul className="space-y-2 text-[14px] text-[var(--ink-muted)]">
              <li>
                <Link href="/profile" className="hover:text-[var(--ink)] transition-colors">
                  Profile &amp; Settings
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--ink)] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[var(--ink)] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-[var(--ink)] transition-colors">
                  Help &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h5 className="text-[14px] font-semibold text-[var(--ink)]">Policies &amp; Admin</h5>
            <ul className="space-y-2 text-[14px] text-[var(--ink-muted)]">
              <li>
                <Link href="/terms" className="hover:text-[var(--ink)] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[var(--ink)] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[var(--ink)] transition-colors">
                  Admin Console
                </Link>
              </li>
              <li className="pt-1 flex items-center gap-2 text-[var(--ink)] font-medium">
                <Phone className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
                <span>support@jaisatygurujyotish.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--line)] flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] text-[var(--ink-muted)]">
          <span>© 2026 Jai Satyguru Jyotish. All rights reserved.</span>
          <span>One-to-One Vedic Guidance · Chat &amp; Audio Only</span>
        </div>
      </div>
    </footer>
  );
}
