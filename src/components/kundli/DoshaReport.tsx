"use client";

import React from "react";
import { KundliData } from "@/lib/kundliCalculator";
import { Shield, Flame, Moon, Compass } from "lucide-react";

interface DoshaReportProps {
  kundli: KundliData;
}

export default function DoshaReport({ kundli }: DoshaReportProps) {
  const { doshas } = kundli;

  return (
    <div className="astro-card space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-[var(--accent-saffron)]" />
          <span className="font-utility text-[12px] font-semibold tracking-wider uppercase text-[var(--accent-saffron)]">
            Dosha &amp; Planetary Analysis
          </span>
        </div>
        <h3 className="text-[22px] font-medium text-[var(--ink)] mt-1">
          Vedic Dosha &amp; Practical Remedies
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Manglik Card */}
        <div className="p-5 rounded-2xl border border-[var(--line)] bg-[var(--surface-alt)] flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Flame
                  className={`w-5 h-5 ${
                    doshas.isManglik ? "text-[#d94b3d]" : "text-[#2cb459]"
                  }`}
                />
                <h4 className="text-[18px] font-medium text-[var(--ink)]">Manglik Dosha</h4>
              </div>
              <span
                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                  doshas.isManglik
                    ? "bg-[#d94b3d]/15 text-[#d94b3d] border-[#d94b3d]/30"
                    : "bg-[#2cb459]/15 text-[#2cb459] border-[#2cb459]/30"
                }`}
              >
                {doshas.isManglik ? `${doshas.manglikSeverity} Manglik` : "No Dosha"}
              </span>
            </div>
            <p className="text-[13px] text-[var(--ink-muted)] leading-relaxed">
              {doshas.manglikDescription}
            </p>
          </div>

          {doshas.isManglik && doshas.manglikRemedies.length > 0 && (
            <div className="border-t border-[var(--line)] pt-3">
              <p className="text-[11px] uppercase font-semibold text-[var(--accent-saffron)] tracking-wider mb-2">
                Suggested Remedies:
              </p>
              <ul className="space-y-1.5 text-[12px] text-[var(--ink)]">
                {doshas.manglikRemedies.slice(0, 3).map((rem, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-[var(--accent-saffron)] mt-0.5">•</span>
                    <span>{rem}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Kaal Sarp Card */}
        <div className="p-5 rounded-2xl border border-[var(--line)] bg-[var(--surface-alt)] flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Compass
                  className={`w-5 h-5 ${
                    doshas.hasKaalSarp ? "text-[#c97812]" : "text-[#2cb459]"
                  }`}
                />
                <h4 className="text-[18px] font-medium text-[var(--ink)]">Kaal Sarp Yoga</h4>
              </div>
              <span
                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                  doshas.hasKaalSarp
                    ? "bg-[#f7ee7a] text-[#1a1208] border-[#c97812]/30"
                    : "bg-[#2cb459]/15 text-[#2cb459] border-[#2cb459]/30"
                }`}
              >
                {doshas.hasKaalSarp ? "Active Yoga" : "No Affliction"}
              </span>
            </div>
            <p className="text-[13px] text-[var(--ink-muted)] leading-relaxed">
              {doshas.kaalSarpDescription}
            </p>
          </div>

          {doshas.hasKaalSarp && (
            <div className="border-t border-[var(--line)] pt-3">
              <p className="text-[11px] uppercase font-semibold text-[var(--accent-saffron)] tracking-wider mb-2">
                Suggested Remedies:
              </p>
              <ul className="space-y-1.5 text-[12px] text-[var(--ink)]">
                {doshas.kaalSarpRemedies.map((rem, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-[var(--accent-saffron)] mt-0.5">•</span>
                    <span>{rem}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sade Sati Card */}
        <div className="p-5 rounded-2xl border border-[var(--line)] bg-[var(--surface-alt)] flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Moon
                  className={`w-5 h-5 ${
                    doshas.sadeSatiStatus !== "Not Active" ? "text-[#c97812]" : "text-[#2cb459]"
                  }`}
                />
                <h4 className="text-[18px] font-medium text-[var(--ink)]">Shani Sade Sati</h4>
              </div>
              <span
                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                  doshas.sadeSatiStatus !== "Not Active"
                    ? "bg-[#f7ee7a] text-[#1a1208] border-[#c97812]/30"
                    : "bg-[#2cb459]/15 text-[#2cb459] border-[#2cb459]/30"
                }`}
              >
                {doshas.sadeSatiStatus}
              </span>
            </div>
            <p className="text-[13px] text-[var(--ink-muted)] leading-relaxed">
              {doshas.sadeSatiDescription}
            </p>
          </div>

          {doshas.sadeSatiRemedies.length > 0 && (
            <div className="border-t border-[var(--line)] pt-3">
              <p className="text-[11px] uppercase font-semibold text-[var(--accent-saffron)] tracking-wider mb-2">
                Suggested Remedies:
              </p>
              <ul className="space-y-1.5 text-[12px] text-[var(--ink)]">
                {doshas.sadeSatiRemedies.map((rem, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-[var(--accent-saffron)] mt-0.5">•</span>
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
