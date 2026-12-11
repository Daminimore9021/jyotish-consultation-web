import React from "react";
import PageHero from "@/components/layout/PageHero";

export default function PrivacyPage() {
  return (
    <main className="flex-1 bg-[var(--surface-alt)] pb-20">
      <PageHero
        title="Privacy Policy"
        subtitle="How we safeguard your account credentials, birth details, and consultation history."
        badge="Privacy"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 pt-12">
        <div className="astro-card space-y-6 text-[15px] leading-[25px] text-[var(--ink-muted)]">
          <section className="space-y-2">
            <h2 className="text-[20px] font-medium text-[var(--ink)]">1. Personal &amp; Birth Information</h2>
            <p>
              Your name, contact email/mobile, and optional birth details (date, time, and birthplace) are collected solely to prepare accurate Vedic charts for your sessions with Vinod Kumar Joshi.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-[20px] font-medium text-[var(--ink)]">2. Chat &amp; Audio Confidentiality</h2>
            <p>
              Audio calls are not recorded by default. Chat messages are retained solely in your personal Consultation History so you can revisit remedies and guidance.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-[20px] font-medium text-[var(--ink)]">3. Account Controls</h2>
            <p>
              You may edit your personal or birth details, change your password, adjust notification settings, or request account deletion anytime from your Profile &amp; Settings page.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
