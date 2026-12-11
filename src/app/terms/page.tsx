import React from "react";
import PageHero from "@/components/layout/PageHero";

export default function TermsPage() {
  return (
    <main className="flex-1 bg-[var(--surface-alt)] pb-20">
      <PageHero
        title="Terms & Conditions"
        subtitle="Clear service terms for one-to-one Vedic astrology consultations with Vinod Kumar Joshi."
        badge="Legal Policy"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 pt-12">
        <div className="astro-card space-y-6 text-[15px] leading-[25px] text-[var(--ink-muted)]">
          <section className="space-y-2">
            <h2 className="text-[20px] font-medium text-[var(--ink)]">1. Single-Astrologer Scope</h2>
            <p>
              Consultations on this platform are provided exclusively by Vinod Kumar Joshi through one-to-one Text Chat and Audio Call sessions during published working hours.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-[20px] font-medium text-[var(--ink)]">2. No Payments or Billing</h2>
            <p>
              The application does not process payments, wallet recharges, or per-minute billing. Displayed session timers are strictly informational.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-[20px] font-medium text-[var(--ink)]">3. Spiritual Advisory Notice</h2>
            <p>
              Vedic astrological insights are intended for spiritual reflection and guidance only and do not replace licensed medical, legal, or financial advice.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
