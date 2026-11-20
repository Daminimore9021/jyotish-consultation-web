"use client";

import React from "react";
import { KundliData } from "@/lib/kundliCalculator";
import { Clock, Gem, Sun, Star, CheckCircle2 } from "lucide-react";

interface DashaReportProps {
  kundli: KundliData;
}

export default function DashaReport({ kundli }: DashaReportProps) {
  const { dashas, luckyAttributes } = kundli;
  const currentDasha = dashas.find((d) => d.isCurrent) || dashas[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Vimshottari Mahadasha Timeline */}
      <div className="lg:col-span-8 bg-surface/90 border border-primary/20 rounded-3xl p-6 lg:p-8 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">
                Vimshottari Dasha
              </span>
            </div>
            <h3 className="font-serif text-2xl text-white mt-1">Planetary Mahadasha Timeline</h3>
          </div>
          <span className="text-xs bg-primary/20 text-accent border border-primary/30 px-3 py-1 rounded-full font-semibold">
            Active: {currentDasha.planet} ({currentDasha.startYear} - {currentDasha.endYear})
          </span>
        </div>

        <div className="space-y-3">
          {dashas.map((dasha) => (
            <div
              key={dasha.planet}
              className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                dasha.isCurrent
                  ? "bg-primary/15 border-primary shadow-[0_0_20px_rgba(229,133,59,0.2)]"
                  : "bg-surface-elevated/60 border-white/5"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                  dasha.isCurrent ? "bg-primary text-white" : "bg-surface border border-white/10 text-white/70"
                }`}>
                  {dasha.planet.slice(0, 2)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h5 className="font-semibold text-white text-sm">
                      {dasha.planet} Mahadasha ({dasha.hindiPlanet})
                    </h5>
                    {dasha.isCurrent && (
                      <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        Running Now
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-text-secondary mt-0.5">{dasha.significance}</p>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/5">
                <span className="text-sm font-bold text-accent font-mono">
                  {dasha.startYear} — {dasha.endYear}
                </span>
                <span className="block text-[11px] text-text-secondary">({dasha.durationYears} Years)</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lucky Attributes Card */}
      <div className="lg:col-span-4 bg-surface/90 border border-primary/20 rounded-3xl p-6 lg:p-8 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Gem className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">
              Vedic Auspiciousness
            </span>
          </div>
          <h4 className="font-serif text-xl text-white mb-6">Lucky Cosmic Elements</h4>

          <div className="space-y-4">
            <div className="p-3.5 bg-surface-elevated rounded-2xl border border-white/10">
              <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">
                Prescribed Gemstone (Ratna)
              </span>
              <p className="text-sm font-bold text-accent mt-0.5">{luckyAttributes.gemstone}</p>
            </div>

            <div className="p-3.5 bg-surface-elevated rounded-2xl border border-white/10">
              <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">
                Favorable Metal
              </span>
              <p className="text-sm font-bold text-white mt-0.5">{luckyAttributes.metal}</p>
            </div>

            <div className="p-3.5 bg-surface-elevated rounded-2xl border border-white/10">
              <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">
                Lucky Numbers
              </span>
              <p className="text-sm font-bold text-accent mt-0.5">{luckyAttributes.luckyNumbers.join(", ")}</p>
            </div>

            <div className="p-3.5 bg-surface-elevated rounded-2xl border border-white/10">
              <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">
                Favorable Colors
              </span>
              <p className="text-sm font-bold text-white mt-0.5">{luckyAttributes.luckyColors.join(", ")}</p>
            </div>

            <div className="p-3.5 bg-surface-elevated rounded-2xl border border-white/10">
              <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">
                Auspicious Days & Deity
              </span>
              <p className="text-sm font-bold text-white mt-0.5">
                {luckyAttributes.favorableDays.join(", ")} • {luckyAttributes.rulingDeity}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10">
          <p className="text-xs text-text-secondary italic">
            *Always consult Vinod Kumar Joshi before wearing energised gemstones.
          </p>
        </div>
      </div>
    </div>
  );
}
