"use client";

import React from "react";
import { KundliData } from "@/lib/kundliCalculator";
import { Compass } from "lucide-react";

interface PlanetaryTableProps {
  kundli: KundliData;
}

export default function PlanetaryTable({ kundli }: PlanetaryTableProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Exalted":
        return "bg-[#2cb459]/15 text-[#2cb459] border-[#2cb459]/30";
      case "Own Sign":
        return "bg-[#f7ee7a] text-[#1a1208] border-[#c97812]/30";
      case "Debilitated":
        return "bg-[#d94b3d]/15 text-[#d94b3d] border-[#d94b3d]/30";
      case "Friendly":
        return "bg-[var(--surface-alt)] text-[var(--accent-saffron)] border-[var(--line)]";
      default:
        return "bg-[var(--surface-alt)] text-[var(--ink-muted)] border-[var(--line)]";
    }
  };

  return (
    <div className="astro-card overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[var(--accent-saffron)]" />
            <span className="font-utility text-[12px] font-semibold tracking-wider uppercase text-[var(--accent-saffron)]">
              Graha Sthiti
            </span>
          </div>
          <h3 className="text-[22px] font-medium text-[var(--ink)] mt-1">
            Planetary Positions &amp; Strengths
          </h3>
        </div>
        <span className="text-[11px] text-[var(--ink-muted)] sm:hidden italic">
          Swipe horizontally to view full table →
        </span>
      </div>

      <div className="overflow-x-auto -mx-2 sm:mx-0">
        <table className="w-full text-left text-[13px] border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-[var(--line)] text-[var(--ink-muted)] uppercase tracking-wider text-[11px] font-utility">
              <th className="py-3 px-3">Planet (Graha)</th>
              <th className="py-3 px-3">Sign (Rashi)</th>
              <th className="py-3 px-3">Degree</th>
              <th className="py-3 px-3">House</th>
              <th className="py-3 px-3">Nakshatra</th>
              <th className="py-3 px-3">Pada</th>
              <th className="py-3 px-3">Motion</th>
              <th className="py-3 px-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--line)]">
            {kundli.planets.map((planet) => (
              <tr key={planet.name} className="hover:bg-[var(--surface-alt)] transition-colors">
                <td className="py-3 px-3 flex items-center gap-2">
                  <span className="text-base">{planet.symbol}</span>
                  <div>
                    <span className="font-semibold text-[var(--ink)] block">{planet.name}</span>
                    <span className="text-[11px] text-[var(--ink-muted)]">
                      {planet.hindiName.split(" ")[0]}
                    </span>
                  </div>
                </td>
                <td className="py-3 px-3 text-[var(--ink)] font-medium">
                  {planet.sign} ({planet.signNumber})
                </td>
                <td className="py-3 px-3 text-[var(--accent-saffron)] font-mono">
                  {planet.degreeFormatted}
                </td>
                <td className="py-3 px-3 text-[var(--ink)]">
                  <span className="inline-block px-2 py-0.5 rounded bg-[var(--surface-alt)] border border-[var(--line)] font-semibold">
                    H-{planet.house}
                  </span>
                </td>
                <td className="py-3 px-3 text-[var(--ink-muted)]">{planet.nakshatra}</td>
                <td className="py-3 px-3 text-[var(--ink-muted)]">{planet.pada}</td>
                <td className="py-3 px-3">
                  {planet.isRetrograde ? (
                    <span className="text-[11px] text-[#d94b3d] font-semibold uppercase">Vakri (R)</span>
                  ) : (
                    <span className="text-[11px] text-[#2cb459] font-semibold">Direct</span>
                  )}
                </td>
                <td className="py-3 px-3">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full border text-[11px] font-medium ${getStatusBadge(
                      planet.status
                    )}`}
                  >
                    {planet.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
