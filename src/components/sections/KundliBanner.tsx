"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Compass, Shield, ArrowRight, Star } from "lucide-react";

export default function KundliBanner() {
  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-b from-background via-surface/40 to-background border-y border-white/5">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-r from-surface-elevated/90 via-surface/90 to-surface-elevated/90 border border-primary/30 rounded-3xl p-8 sm:p-12 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span className="text-[11px] font-semibold tracking-widest uppercase text-primary">
                  100% Free Vedic Janam Kundli
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl text-white">
                Decode Your Planetary Blueprint & Life Destiny
              </h2>

              <p className="text-text-secondary text-sm leading-relaxed max-w-2xl">
                Get an instant, in-depth Vedic birth chart report with Lagna Chakra, planetary placements, 
                Manglik & Kaal Sarp Dosha remedies, and personalized Vimshottari Mahadasha predictions.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                <div className="p-3 bg-surface/80 rounded-xl border border-white/5">
                  <span className="text-primary font-bold text-sm block">12 Houses</span>
                  <span className="text-[10px] text-text-secondary">North Indian Lagna Chart</span>
                </div>
                <div className="p-3 bg-surface/80 rounded-xl border border-white/5">
                  <span className="text-accent font-bold text-sm block">Dosha Analysis</span>
                  <span className="text-[10px] text-text-secondary">Manglik & Kaal Sarp</span>
                </div>
                <div className="p-3 bg-surface/80 rounded-xl border border-white/5">
                  <span className="text-white font-bold text-sm block">Dasha Timeline</span>
                  <span className="text-[10px] text-text-secondary">Vimshottari Mahadasha</span>
                </div>
                <div className="p-3 bg-surface/80 rounded-xl border border-white/5">
                  <span className="text-green-400 font-bold text-sm block">Lucky Ratna</span>
                  <span className="text-[10px] text-text-secondary">Gemstones & Colors</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center gap-3">
              <Link
                href="/kundli"
                className="w-full text-center py-4 px-6 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-2xl text-sm shadow-[0_0_25px_rgba(229,133,59,0.35)] hover:opacity-95 transition-all flex items-center justify-center gap-2 group"
              >
                <Compass className="w-4 h-4 text-white" />
                <span>Create Your Kundli Free</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/astrologers"
                className="w-full text-center py-3.5 px-6 bg-surface hover:bg-surface-elevated text-text-secondary hover:text-white border border-white/10 rounded-2xl text-xs font-medium transition-colors"
              >
                Or Consult Vinod Kumar Joshi
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
