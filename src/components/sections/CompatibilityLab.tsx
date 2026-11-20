"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

const metrics = [
  { label: "Emotional", score: 88, color: "bg-rose-400" },
  { label: "Mental", score: 74, color: "bg-blue-400" },
  { label: "Attraction", score: 91, color: "bg-purple-400" },
  { label: "Communication", score: 78, color: "bg-emerald-400" },
  { label: "Financial", score: 69, color: "bg-amber-400" },
];

export default function CompatibilityLab() {
  return (
    <section className="py-24 relative overflow-hidden bg-surface-elevated/20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-rose-400/30 bg-rose-400/5 mb-6">
              <Heart className="w-4 h-4 text-rose-400" />
              <span className="text-xs font-semibold tracking-widest uppercase text-rose-400/90">
                Compatibility Lab
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
              Two Charts.<br />One Story.
            </h2>
            <p className="text-text-secondary text-lg mb-8 max-w-md">
              Go beyond basic zodiac matching. We analyze planetary synastry, lunar nodes, and dashas to reveal the true potential of your connection.
            </p>
            
            <button className="bg-white text-surface-elevated hover:bg-white/90 font-medium py-3.5 px-8 rounded-xl transition-all-smooth flex items-center justify-center gap-2">
              Check Compatibility
            </button>
          </motion.div>

          {/* Right - Visualization */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 rounded-3xl relative overflow-hidden"
          >
            {/* Avatars & Overall Score */}
            <div className="flex items-center justify-between mb-10 relative">
              {/* Connecting line */}
              <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-y-1/2" />
              
              <div className="flex flex-col items-center gap-3 relative z-10">
                <div className="w-16 h-16 rounded-full bg-surface border-2 border-white/10 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-indigo-500/40 to-purple-500/40 flex items-center justify-center">
                    <span className="text-xl font-medium text-white">A</span>
                  </div>
                </div>
                <span className="text-sm font-medium text-white">Akshay</span>
              </div>

              <div className="relative z-10 flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-surface-elevated border border-rose-400/30 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(251,113,133,0.2)]">
                  <span className="text-2xl font-serif text-white">82%</span>
                  <span className="text-[10px] text-text-secondary uppercase">Match</span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-3 relative z-10">
                <div className="w-16 h-16 rounded-full bg-surface border-2 border-white/10 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-rose-500/40 to-orange-500/40 flex items-center justify-center">
                    <span className="text-xl font-medium text-white">P</span>
                  </div>
                </div>
                <span className="text-sm font-medium text-white">Partner</span>
              </div>
            </div>

            {/* Metrics */}
            <div className="space-y-5">
              {metrics.map((metric, i) => (
                <div key={metric.label}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-text-secondary">{metric.label}</span>
                    <span className="text-white font-medium">{metric.score}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${metric.score}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 1, ease: "easeOut" }}
                      className={`h-full rounded-full ${metric.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center">
              <span className="text-sm text-text-secondary">Traditional Kundli Score</span>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="text-lg font-serif text-white">28 / 36</span>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
