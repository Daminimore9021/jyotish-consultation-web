"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Sparkles, Info } from "lucide-react";

const planets = [
  { name: "Saturn", sign: "Pisces", house: "10th House", period: "Mar 2025 - Feb 2028", impact: "Career", description: "Saturn is demanding discipline in your professional life. Focus on long-term structural goals." },
  { name: "Jupiter", sign: "Gemini", house: "1st House", period: "May 2026 - Jun 2027", impact: "Personal Growth", description: "Jupiter brings expansion to your personal identity and worldview. A great time for learning." },
  { name: "Mars", sign: "Leo", house: "3rd House", period: "Oct 2026 - Dec 2026", impact: "Communication", description: "High energy in communication and short travels. Use this drive to pitch ideas." },
  { name: "Mercury", sign: "Virgo", house: "4th House", period: "Nov 2026 - Jan 2027", impact: "Home", description: "Analytical energy regarding home matters. Good time for organizing your living space." },
];

export default function CurrentTransits() {
  const [selectedPlanet, setSelectedPlanet] = useState(0);

  return (
    <section className="py-24 relative overflow-hidden bg-surface-elevated/10">
      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">Current Transits</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            How the planets are moving right now and affecting your personal chart.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Orbit Visualization */}
          <div className="relative h-[400px] md:h-[500px] flex items-center justify-center">
            {planets.map((planet, i) => {
              const radius = 80 + i * 50;
              const isSelected = selectedPlanet === i;
              
              return (
                <div key={planet.name} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <motion.div 
                    className={`rounded-full border border-white/10 flex items-center justify-center ${isSelected ? 'border-primary/50 bg-primary/5' : ''}`}
                    style={{ width: radius * 2, height: radius * 2 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30 + i * 15, repeat: Infinity, ease: "linear" }}
                  >
                    <button 
                      onClick={() => setSelectedPlanet(i)}
                      className={`absolute -top-3 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer transition-all ${isSelected ? 'bg-primary shadow-[0_0_15px_rgba(255,215,0,0.6)] scale-125' : 'bg-surface border border-white/20 hover:bg-white/20 hover:scale-110'}`}
                      style={{ transformOrigin: "center center" }}
                    >
                      {/* Inner dot */}
                      <div className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-text-secondary'}`} />
                    </button>
                  </motion.div>
                </div>
              );
            })}
            {/* Center Sun */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-accent shadow-[0_0_20px_rgba(212,175,55,0.6)]" />
            </div>
          </div>

          {/* Details Card */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPlanet}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-panel p-8 rounded-3xl border border-white/10"
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-3xl font-serif text-white mb-1">{planets[selectedPlanet].name}</h3>
                    <p className="text-primary font-medium">{planets[selectedPlanet].sign}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-surface-elevated flex items-center justify-center border border-white/5 text-xs text-text-secondary font-medium">
                    {planets[selectedPlanet].house.split(' ')[0]}
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="text-xs text-text-secondary uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Sparkles className="w-3 h-3" /> Impact Area
                    </div>
                    <div className="inline-block bg-white/10 text-white px-3 py-1 rounded text-sm">
                      {planets[selectedPlanet].impact}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-text-secondary uppercase tracking-wider mb-2">Transit Period</div>
                    <div className="text-white">{planets[selectedPlanet].period}</div>
                  </div>

                  <div className="pt-6 border-t border-white/5">
                    <p className="text-text-secondary leading-relaxed flex items-start gap-3">
                      <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      {planets[selectedPlanet].description}
                    </p>
                  </div>
                </div>
                
                <button className="w-full mt-8 bg-surface border border-white/10 hover:border-primary hover:bg-primary/5 text-white py-3 rounded-xl transition-colors text-sm font-medium">
                  Read Full Analysis
                </button>
              </motion.div>
            </AnimatePresence>
            
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-transparent blur-2xl -z-10 rounded-full opacity-50" />
          </div>
          
        </div>
      </div>
    </section>
  );
}
