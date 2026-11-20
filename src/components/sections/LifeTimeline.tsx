"use client";

import { motion } from "framer-motion";
import { TrendingUp, Plane, Heart, GraduationCap, Home } from "lucide-react";

const timelineEvents = [
  {
    year: "2026",
    period: "May - Aug",
    title: "Financial Growth",
    description: "Favorable period for investments and wealth accumulation.",
    icon: TrendingUp,
    color: "from-accent/80 to-accent/20",
    intensity: "High"
  },
  {
    year: "2027",
    period: "Mar - Jun",
    title: "Career Momentum",
    description: "High planetary support for professional growth and recognition.",
    icon: TrendingUp,
    color: "from-primary/80 to-primary/20",
    intensity: "Very High"
  },
  {
    year: "2028",
    period: "Sep - Dec",
    title: "Travel & Expansion",
    description: "Strong indications for long-distance travel or relocation.",
    icon: Plane,
    color: "from-blue-500/80 to-blue-500/20",
    intensity: "Medium"
  },
  {
    year: "2029",
    period: "Feb - May",
    title: "Relationship Phase",
    description: "Venus transit brings harmony and significant connections.",
    icon: Heart,
    color: "from-rose-400/80 to-rose-400/20",
    intensity: "High"
  },
  {
    year: "2030",
    period: "Oct - Dec",
    title: "Property Opportunity",
    description: "Favorable alignment for real estate or home matters.",
    icon: Home,
    color: "from-emerald-400/80 to-emerald-400/20",
    intensity: "Medium"
  }
];

export default function LifeTimeline() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">Your Life Through Time</h2>
        <p className="text-text-secondary text-lg max-w-2xl">
          A forecast of significant themes and opportunities in the coming years based on your planetary periods.
        </p>
      </div>

      {/* Horizontal Scrollable Timeline */}
      <div className="w-full overflow-x-auto pb-12 pt-4 px-6 md:px-12 hide-scrollbar cursor-grab active:cursor-grabbing">
        <div className="flex gap-6 min-w-max">
          {timelineEvents.map((event, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="relative flex flex-col w-[300px] group"
            >
              {/* Year marker */}
              <div className="text-3xl font-serif text-white/30 group-hover:text-white transition-colors mb-4">
                {event.year}
              </div>
              
              {/* Timeline line */}
              <div className="absolute top-[48px] left-0 w-full h-[2px] bg-white/10" />
              
              {/* Node */}
              <div className="w-4 h-4 rounded-full bg-surface border-2 border-primary z-10 mb-8 mt-1 group-hover:bg-primary transition-colors shadow-[0_0_10px_rgba(255,215,0,0.5)]" />
              
              {/* Event Card */}
              <div className="glass-panel p-6 rounded-2xl border border-white/5 group-hover:border-primary/30 transition-colors h-full flex flex-col">
                <div className="text-xs text-primary font-medium tracking-wider uppercase mb-3">
                  {event.period}
                </div>
                
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${event.color} flex items-center justify-center mb-4`}>
                  <event.icon className="w-5 h-5 text-white" />
                </div>
                
                <h3 className="text-lg font-medium text-white mb-2">{event.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed flex-grow">
                  {event.description}
                </p>
                
                <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
                  <span className="text-xs text-text-secondary uppercase">Intensity</span>
                  <span className="text-xs font-medium text-white bg-white/10 px-2 py-1 rounded">
                    {event.intensity}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
          {/* End cap */}
          <div className="w-12 h-full" />
        </div>
      </div>
      
      {/* Custom CSS to hide scrollbar but allow scroll */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </section>
  );
}
