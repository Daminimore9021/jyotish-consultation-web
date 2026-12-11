"use client";

import React from "react";
import { KundliData } from "@/lib/kundliCalculator";
import { Clock, Gem } from "lucide-react";

interface DashaReportProps {
  kundli: KundliData;
}

export default function DashaReport({ kundli }: DashaReportProps) {
  const { dashas, luckyAttributes } = kundli;
  const currentDasha = dashas.find((d) => d.isCurrent) || dashas[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
      {/* Vimshottari Mahadasha Timeline */}
      <div className="lg:col-span-8 astro-card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[var(--accent-saffron)]" />
              <span className="font-utility text-[12px] font-semibold tracking-wider uppercase text-[var(--accent-saffron)]">
                Vimshottari Dasha
              </span>
            </div>
            <h3 className="text-[22px] font-medium text-[var(--ink)] mt-1">
              Planetary Mahadasha Timeline
            </h3>
          </div>
          <span className="text-[12px] bg-[#f7ee7a] text-[#1a1208] px-3 py-1 rounded-full font-semibold">
            Active: {currentDasha.planet} ({currentDasha.startYear} – {currentDasha.endYear})
          </span>
        </div>

        <div className="space-y-3">
          {dashas.map((dasha) => (
            <div
              key={dasha.planet}
              className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                dasha.isCurrent
                  ? "bg-[#fef9dc] dark:bg-[#f7ee7a]/15 border-[#c97812]"
                  : "bg-[var(--surface-alt)] border-[var(--line)]"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                    dasha.isCurrent
                      ? "bg-[#f7ee7a] text-[#1a1208]"
                      : "bg-[var(--card)] border border-[var(--line)] text-[var(--ink)]"
                  }`}
                >
                  {dasha.planet.slice(0, 2)}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h5 className="font-semibold text-[var(--ink)] text-[14px]">
                      {dasha.planet} Mahadasha ({dasha.hindiPlanet})
                    </h5>
                    {dasha.isCurrent && (
                      <span className="bg-[#f7ee7a] text-[#1a1208] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                        Running Now
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-[var(--ink-muted)] mt-0.5">{dasha.significance}</p>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[var(--line)]">
                <span className="text-[14px] font-bold text-[var(--accent-saffron)] font-mono">
                  {dasha.startYear} — {dasha.endYear}
                </span>
                <span className="block text-[11px] text-[var(--ink-muted)]">
                  ({dasha.durationYears} Years)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lucky Attributes Card */}
      <div className="lg:col-span-4 astro-card flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Gem className="w-4 h-4 text-[var(--accent-saffron)]" />
            <span className="font-utility text-[12px] font-semibold tracking-wider uppercase text-[var(--accent-saffron)]">
              Vedic Auspiciousness
            </span>
          </div>
          <h4 className="text-[20px] font-medium text-[var(--ink)] mb-5">Lucky Cosmic Elements</h4>

          <div className="space-y-3">
            <div className="p-3.5 bg-[var(--surface-alt)] rounded-2xl border border-[var(--line)]">
              <span className="text-[10px] uppercase font-semibold text-[var(--ink-muted)] tracking-wider block">
                Prescribed Gemstone (Ratna)
              </span>
              <p className="text-[14px] font-semibold text-[var(--accent-saffron)] mt-0.5">
                {luckyAttributes.gemstone}
              </p>
            </div>

            <div className="p-3.5 bg-[var(--surface-alt)] rounded-2xl border border-[var(--line)]">
              <span className="text-[10px] uppercase font-semibold text-[var(--ink-muted)] tracking-wider block">
                Favorable Metal
              </span>
              <p className="text-[14px] font-semibold text-[var(--ink)] mt-0.5">
                {luckyAttributes.metal}
              </p>
            </div>

            <div className="p-3.5 bg-[var(--surface-alt)] rounded-2xl border border-[var(--line)]">
              <span className="text-[10px] uppercase font-semibold text-[var(--ink-muted)] tracking-wider block">
                Lucky Numbers
              </span>
              <p className="text-[14px] font-semibold text-[var(--accent-saffron)] mt-0.5">
                {luckyAttributes.luckyNumbers.join(", ")}
              </p>
            </div>

            <div className="p-3.5 bg-[var(--surface-alt)] rounded-2xl border border-[var(--line)]">
              <span className="text-[10px] uppercase font-semibold text-[var(--ink-muted)] tracking-wider block">
                Favorable Colors
              </span>
              <p className="text-[14px] font-semibold text-[var(--ink)] mt-0.5">
                {luckyAttributes.luckyColors.join(", ")}
              </p>
            </div>

            <div className="p-3.5 bg-[var(--surface-alt)] rounded-2xl border border-[var(--line)]">
              <span className="text-[10px] uppercase font-semibold text-[var(--ink-muted)] tracking-wider block">
                Auspicious Days &amp; Deity
              </span>
              <p className="text-[14px] font-semibold text-[var(--ink)] mt-0.5">
                {luckyAttributes.favorableDays.join(", ")} · {luckyAttributes.rulingDeity}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[var(--line)]">
          <p className="text-[12px] text-[var(--ink-muted)] italic">
            *Always consult Vinod Kumar Joshi before wearing energised gemstones.
          </p>
        </div>
      </div>
    </div>
  );
}
