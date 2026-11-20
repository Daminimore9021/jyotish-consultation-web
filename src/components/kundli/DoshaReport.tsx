"use client";

import React from "react";
import { KundliData } from "@/lib/kundliCalculator";
import { AlertTriangle, CheckCircle, Shield, Sparkles, Flame, Moon, Compass } from "lucide-react";

interface DoshaReportProps {
  kundli: KundliData;
}

export default function DoshaReport({ kundli }: DoshaReportProps) {
  const { doshas } = kundli;

  return (
    <div className="bg-surface/90 border border-primary/20 rounded-3xl p-6 lg:p-8 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] space-y-6">
      <div className="flex items-center gap-2">
        <Shield className="w-4 h-4 text-primary" />
        <span className="text-xs font-semibold tracking-widest uppercase text-primary">
          Dosha & Planetary Affliction Analysis
        </span>
      </div>
      <h3 className="font-serif text-2xl text-white">Vedic Dosha & Remedies Report</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Manglik Card */}
        <div className={`p-5 rounded-2xl border flex flex-col justify-between ${
          doshas.isManglik 
            ? "bg-red-950/20 border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.1)]" 
            : "bg-green-950/20 border-green-500/30"
        }`}>
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Flame className={`w-5 h-5 ${doshas.isManglik ? "text-red-400" : "text-green-400"}`} />
                <h4 className="font-serif text-lg text-white">Manglik Dosha</h4>
              </div>
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                doshas.isManglik 
                  ? "bg-red-500/20 text-red-300 border-red-500/40" 
                  : "bg-green-500/20 text-green-300 border-green-500/40"
              }`}>
                {doshas.isManglik ? `${doshas.manglikSeverity} Manglik` : "No Dosha"}
              </span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed mb-4">
              {doshas.manglikDescription}
            </p>
          </div>

          {doshas.isManglik && doshas.manglikRemedies.length > 0 && (
            <div className="border-t border-red-500/20 pt-3">
              <p className="text-[10px] uppercase font-bold text-red-300 tracking-wider mb-2">
                Prescribed Remedies:
              </p>
              <ul className="space-y-1.5 text-xs text-white/80">
                {doshas.manglikRemedies.slice(0, 3).map((rem, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-primary mt-0.5">•</span>
                    <span>{rem}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Kaal Sarp Card */}
        <div className={`p-5 rounded-2xl border flex flex-col justify-between ${
          doshas.hasKaalSarp 
            ? "bg-amber-950/20 border-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.1)]" 
            : "bg-green-950/20 border-green-500/30"
        }`}>
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Compass className={`w-5 h-5 ${doshas.hasKaalSarp ? "text-amber-400" : "text-green-400"}`} />
                <h4 className="font-serif text-lg text-white">Kaal Sarp Yoga</h4>
              </div>
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                doshas.hasKaalSarp 
                  ? "bg-amber-500/20 text-amber-300 border-amber-500/40" 
                  : "bg-green-500/20 text-green-300 border-green-500/40"
              }`}>
                {doshas.hasKaalSarp ? "Active Yoga" : "No Affliction"}
              </span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed mb-4">
              {doshas.kaalSarpDescription}
            </p>
          </div>

          {doshas.hasKaalSarp && (
            <div className="border-t border-amber-500/20 pt-3">
              <p className="text-[10px] uppercase font-bold text-amber-300 tracking-wider mb-2">
                Prescribed Remedies:
              </p>
              <ul className="space-y-1.5 text-xs text-white/80">
                {doshas.kaalSarpRemedies.map((rem, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-accent mt-0.5">•</span>
                    <span>{rem}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sade Sati Card */}
        <div className={`p-5 rounded-2xl border flex flex-col justify-between ${
          doshas.sadeSatiStatus !== "Not Active" 
            ? "bg-purple-950/20 border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.1)]" 
            : "bg-green-950/20 border-green-500/30"
        }`}>
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Moon className={`w-5 h-5 ${doshas.sadeSatiStatus !== "Not Active" ? "text-purple-400" : "text-green-400"}`} />
                <h4 className="font-serif text-lg text-white">Shani Sade Sati</h4>
              </div>
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                doshas.sadeSatiStatus !== "Not Active" 
                  ? "bg-purple-500/20 text-purple-300 border-purple-500/40" 
                  : "bg-green-500/20 text-green-300 border-green-500/40"
              }`}>
                {doshas.sadeSatiStatus}
              </span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed mb-4">
              {doshas.sadeSatiDescription}
            </p>
          </div>

          {doshas.sadeSatiRemedies.length > 0 && (
            <div className="border-t border-purple-500/20 pt-3">
              <p className="text-[10px] uppercase font-bold text-purple-300 tracking-wider mb-2">
                Prescribed Remedies:
              </p>
              <ul className="space-y-1.5 text-xs text-white/80">
                {doshas.sadeSatiRemedies.map((rem, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-purple-400 mt-0.5">•</span>
                    <span>{rem}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
