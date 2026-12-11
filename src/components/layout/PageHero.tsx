import React from "react";
import { Sun } from "lucide-react";

interface PageHeroProps {
  title: string;
  subtitle: string;
  badge?: string;
}

export default function PageHero({ title, subtitle, badge = "Jai Satyguru Jyotish · Vedic Guidance" }: PageHeroProps) {
  return (
    <section className="bg-[var(--surface-alt)] border-b border-[var(--line)] py-12 sm:py-16 px-4 sm:px-6 lg:px-10 transition-colors">
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <div className="astro-pill inline-flex items-center gap-2 text-[13px] font-utility font-medium">
          <Sun className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
          <span>{badge}</span>
        </div>
        <h1 className="text-[34px] sm:text-[49px] leading-[41px] sm:leading-[58px] tracking-[-1.2px] font-medium text-[var(--ink)]">
          {title}
        </h1>
        <p className="text-[16px] sm:text-[18px] leading-[26px] sm:leading-[28px] text-[var(--ink-muted)] max-w-2xl mx-auto">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
