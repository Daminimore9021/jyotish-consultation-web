"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";

export default function DashaTimeline() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h2 className="font-serif text-4xl text-white mb-3">Planetary Periods</h2>
            <p className="text-text-secondary text-lg">Your current Mahadasha and Antardasha.</p>
          </div>
          <button className="text-sm font-medium text-primary hover:text-white transition-colors">
            View Full Timeline →
          </button>
        </div>

        <div className="glass-panel p-8 md:p-10 rounded-3xl relative overflow-hidden">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex justify-between text-sm text-text-secondary mb-3">
              <span>Venus Mahadasha (2022)</span>
              <span>2042</span>
            </div>
            <div className="w-full h-3 bg-surface rounded-full overflow-hidden flex relative">
              {/* Progress */}
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: "20%" }} /* 4 years into 20 year dasha */
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-accent to-primary relative z-10"
              />
              <div className="absolute top-0 bottom-0 left-[20%] w-px bg-white/20 z-20" />
            </div>
            <div className="flex justify-between text-xs mt-3">
              <span className="text-primary font-medium">Current: Venus → Saturn</span>
              <span className="text-white">20% Completed</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6 border-r border-transparent md:border-white/10 md:pr-8">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-5 h-5 text-accent" />
                <h3 className="text-xl font-medium text-white">Current Focus</h3>
              </div>
              
              <div className="space-y-4">
                <div className="glass p-4 rounded-xl border border-white/5">
                  <div className="text-xs text-text-secondary uppercase tracking-wider mb-1">Career</div>
                  <div className="text-white text-sm">Discipline and structured growth. Hard work now pays off long-term.</div>
                </div>
                <div className="glass p-4 rounded-xl border border-white/5">
                  <div className="text-xs text-text-secondary uppercase tracking-wider mb-1">Finance</div>
                  <div className="text-white text-sm">Focus on building secure, lasting assets over speculative investments.</div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                </div>
                <h3 className="text-xl font-medium text-white">Upcoming Shift</h3>
              </div>

              <div className="glass p-6 rounded-2xl border border-white/5 bg-primary/5">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-white font-medium">Venus → Mercury</span>
                  <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded">Starts Jun 2027</span>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">
                  A shift towards faster communication, intellectual pursuits, and business networking. Expect increased momentum in learning and negotiations.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
