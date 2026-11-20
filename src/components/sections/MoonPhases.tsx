"use client";

import { motion } from "framer-motion";

export default function MoonPhases() {
  return (
    <section className="py-20 relative border-t border-white/5 bg-gradient-to-b from-background to-[#1A1208]">
      <div className="container mx-auto px-6 text-center">
        
        {/* Moon Phase Graphics */}
        <div className="flex justify-center items-center gap-2 sm:gap-6 mb-12 overflow-hidden px-2">
          {[0.1, 0.3, 0.5, 0.8, 1, 0.8, 0.5, 0.3, 0.1].map((opacity, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="w-4 h-4 sm:w-8 sm:h-8 rounded-full bg-white relative overflow-hidden shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            >
              {/* Simulate phase shadow */}
              <div 
                className="absolute inset-0 bg-background rounded-full" 
                style={{ 
                  transform: i < 4 ? `translateX(${opacity * 100}%)` : `translateX(-${opacity * 100}%)`,
                  opacity: 1 - opacity
                }} 
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="font-serif text-3xl text-white mb-4">Psychic Readings</h2>
          <p className="text-xs text-text-secondary max-w-lg mx-auto leading-relaxed mb-8 font-light">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh 
            euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.
          </p>
          <button className="border border-primary/50 text-white px-8 py-3 rounded-full hover:bg-primary hover:border-primary transition-all duration-300 text-xs uppercase tracking-widest bg-background/50 backdrop-blur-sm">
            Schedule A Reading Now!
          </button>
        </motion.div>

      </div>
    </section>
  );
}
