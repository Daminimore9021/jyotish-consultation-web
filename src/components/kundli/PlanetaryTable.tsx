"use client";

import React from "react";
import { KundliData } from "@/lib/kundliCalculator";
import { Compass, ShieldAlert, CheckCircle2 } from "lucide-react";

interface PlanetaryTableProps {
  kundli: KundliData;
}

export default function PlanetaryTable({ kundli }: PlanetaryTableProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Exalted":
        return "bg-green-500/20 text-green-300 border-green-500/40";
      case "Own Sign":
        return "bg-amber-500/20 text-amber-300 border-amber-500/40";
      case "Debilitated":
        return "bg-red-500/20 text-red-300 border-red-500/40";
      case "Friendly":
        return "bg-blue-500/20 text-blue-300 border-blue-500/40";
      default:
        return "bg-white/10 text-white/70 border-white/10";
    }
  };

  return (
    <div className="bg-surface/90 border border-primary/20 rounded-3xl p-6 lg:p-8 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">
              Graha Sthiti
            </span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl text-white mt-1">Planetary Positions & Strengths</h3>
        </div>
        <span className="text-[11px] text-text-secondary sm:hidden italic">
          Swipe left to view full table →
        </span>
      </div>

      <div className="overflow-x-auto -mx-2 sm:mx-0">
        <table className="w-full text-left text-xs border-collapse min-w-[580px]">
          <thead>
            <tr className="border-b border-white/10 text-text-secondary uppercase tracking-wider text-[11px]">
              <th className="py-3 px-3">Planet (Graha)</th>
              <th className="py-3 px-3">Sign (Rashi)</th>
              <th className="py-3 px-3">Degree</th>
              <th className="py-3 px-3">House (Bhava)</th>
              <th className="py-3 px-3">Nakshatra</th>
              <th className="py-3 px-3">Pada</th>
              <th className="py-3 px-3">Motion</th>
              <th className="py-3 px-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {kundli.planets.map((planet) => (
              <tr key={planet.name} className="hover:bg-white/[0.02] transition-colors">
                <td className="py-3 px-3 flex items-center gap-2">
                  <span className="text-base">{planet.symbol}</span>
                  <div>
                    <span className="font-semibold text-white block">{planet.name}</span>
                    <span className="text-[10px] text-text-secondary">{planet.hindiName.split(" ")[0]}</span>
                  </div>
                </td>
                <td className="py-3 px-3 text-white font-medium">
                  {planet.sign} ({planet.signNumber})
                </td>
                <td className="py-3 px-3 text-accent font-mono">
                  {planet.degreeFormatted}
                </td>
                <td className="py-3 px-3 text-white">
                  <span className="inline-block px-2 py-0.5 rounded bg-surface-elevated border border-white/10 font-bold">
                    H-{planet.house}
                  </span>
                </td>
                <td className="py-3 px-3 text-text-secondary">
                  {planet.nakshatra}
                </td>
                <td className="py-3 px-3 text-text-secondary">
                  {planet.pada}
                </td>
                <td className="py-3 px-3">
                  {planet.isRetrograde ? (
                    <span className="text-[11px] text-red-400 font-semibold uppercase">Vakri (R)</span>
                  ) : (
                    <span className="text-[11px] text-green-400">Direct</span>
                  )}
                </td>
                <td className="py-3 px-3">
                  <span className={`inline-block px-2 py-0.5 rounded-full border text-[10px] font-medium ${getStatusBadge(planet.status)}`}>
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
