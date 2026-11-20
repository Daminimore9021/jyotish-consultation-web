"use client";

import { motion } from "framer-motion";
import { Heart, Briefcase, Coins, Home, Users, Plane, Link2, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const areas = [
  { title: "Career & Ambition", desc: "Your path to professional success.", icon: Briefcase, span: "col-span-1 md:col-span-2 row-span-2", bg: "bg-surface-elevated" },
  { title: "Love & Romance", desc: "Emotional connections.", icon: Heart, span: "col-span-1", bg: "bg-rose-950/20 border-rose-500/20" },
  { title: "Wealth", desc: "Financial flow.", icon: Coins, span: "col-span-1", bg: "bg-amber-950/20 border-amber-500/20" },
  { title: "Marriage", desc: "Long-term partnerships.", icon: Link2, span: "col-span-1 md:col-span-2", bg: "bg-surface" },
  { title: "Property", desc: "Real estate & roots.", icon: Home, span: "col-span-1", bg: "bg-emerald-950/20 border-emerald-500/20" },
  { title: "Travel", desc: "Journeys abroad.", icon: Plane, span: "col-span-1 md:col-span-2 row-span-2", bg: "bg-blue-950/20 border-blue-500/20" },
  { title: "Family", desc: "Ancestral karma.", icon: Users, span: "col-span-1 md:col-span-2", bg: "bg-surface" },
  { title: "Business", desc: "Entrepreneurial pursuits.", icon: TrendingUp, span: "col-span-1", bg: "bg-primary/10 border-primary/20" }
];

export default function ExploreLife() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">Explore Your Life</h2>
            <p className="text-text-secondary text-lg max-w-xl">
              Deep dive into specific areas of your destiny. Uncover what the stars have mapped for your journey.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] gap-4 md:gap-6">
          {areas.map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                "group rounded-3xl p-6 border border-white/5 hover:border-primary/50 transition-all-smooth cursor-pointer overflow-hidden relative flex flex-col justify-between",
                area.span,
                area.bg
              )}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-0" />
              
              <div className="relative z-10 w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <area.icon className="w-5 h-5 text-white/70 group-hover:text-white" />
              </div>
              
              <div className="relative z-10">
                <h3 className="text-xl font-medium text-white mb-1">{area.title}</h3>
                <p className="text-sm text-text-secondary group-hover:text-white/80 transition-colors">
                  {area.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
