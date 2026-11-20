"use client";

import { motion } from "framer-motion";
import { Briefcase, Heart, Coins, Zap, Moon, Star, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const metrics = [
  { label: "Career", value: "Strong", icon: Briefcase, color: "text-green-400", bg: "bg-green-400/10" },
  { label: "Love", value: "Positive", icon: Heart, color: "text-rose-400", bg: "bg-rose-400/10" },
  { label: "Money", value: "Neutral", icon: Coins, color: "text-accent", bg: "bg-accent/10" },
  { label: "Energy", value: "Low", icon: Zap, color: "text-orange-400", bg: "bg-orange-400/10" },
];

const highlights = [
  { label: "Moon Phase", value: "Waxing Gibbous", icon: Moon },
  { label: "Nakshatra", value: "Rohini", icon: Star },
  { label: "Best Time", value: "14:00 - 16:30", icon: Clock },
];

export default function DashboardPreview() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">Your Cosmos, Today</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            A real-time snapshot of your personal astrological weather.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          
          {/* Cosmic Score Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 glass-panel p-8 rounded-3xl flex flex-col items-center justify-center text-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-48 h-48 rounded-full border border-primary/20 flex items-center justify-center relative mb-6">
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle cx="96" cy="96" r="90" fill="none" stroke="currentColor" strokeWidth="2" className="text-surface-elevated" />
                <circle cx="96" cy="96" r="90" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="565" strokeDashoffset="124" className="text-primary transition-all duration-1000" />
              </svg>
              <div className="flex flex-col items-center">
                <span className="text-5xl font-serif text-white mb-1">78</span>
                <span className="text-xs text-text-secondary uppercase tracking-widest font-medium">Out of 100</span>
              </div>
            </div>
            <h3 className="text-xl font-medium text-white mb-2">Cosmic Score</h3>
            <p className="text-sm text-text-secondary">High alignment today. Great for starting new projects.</p>
          </motion.div>

          <div className="lg:col-span-8 flex flex-col gap-8">
            
            {/* 4 Pillars */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {metrics.map((metric, i) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-5 rounded-2xl flex flex-col items-start gap-4 hover:bg-surface-elevated/80 transition-colors"
                >
                  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", metric.bg, metric.color)}>
                    <metric.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-text-secondary mb-1">{metric.label}</div>
                    <div className="text-lg font-medium text-white">{metric.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Highlights Row */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="glass-panel p-6 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10"
            >
              {highlights.map((item) => (
                <div key={item.label} className="flex items-center gap-4 pt-4 md:pt-0 md:px-6 first:pt-0 first:px-0">
                  <div className="w-12 h-12 rounded-full bg-surface flex items-center justify-center border border-white/5">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-text-secondary uppercase tracking-wider mb-1">{item.label}</div>
                    <div className="text-white font-medium">{item.value}</div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Lucky elements */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-4 text-sm"
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-white/5">
                <span className="text-text-secondary">Lucky Color:</span>
                <div className="w-3 h-3 rounded-full bg-indigo-500" />
                <span className="text-white">Indigo</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-white/5">
                <span className="text-text-secondary">Lucky Number:</span>
                <span className="text-white font-medium">8</span>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
