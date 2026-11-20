"use client";

import { motion } from "framer-motion";
import { Sparkles, BookOpenText } from "lucide-react";

export default function InfoCards() {
  return (
    <section className="py-16 sm:py-32 relative border-t border-white/5">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 relative">
          
          {/* Background circle decoration */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[300px] h-[300px] border-[0.5px] border-primary/10 rounded-full pointer-events-none" />
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[300px] h-[300px] border-[0.5px] border-primary/10 rounded-full pointer-events-none" />

          {/* Become A Member */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-6 sm:p-12 md:p-16 flex flex-col items-center text-center relative group overflow-hidden rounded-2xl"
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532968961962-8a0cb3a2d4f5?q=80&w=800')] bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity duration-700 mix-blend-luminosity" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-background opacity-100" />
            <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <Sparkles className="w-10 h-10 text-primary mb-6 relative z-10 drop-shadow-[0_0_15px_rgba(229,133,59,0.5)]" />
            <h3 className="font-serif text-3xl text-white mb-4 text-glow relative z-10">Become A Member</h3>
            <p className="text-[11px] text-text-secondary leading-loose mb-10 max-w-xs font-light relative z-10 opacity-80">
              Join our mystical community for exclusive personalized readings and cosmic insights every single month.
            </p>
            <button className="border border-primary/50 text-white px-10 py-3 rounded-full hover:bg-primary transition-all duration-300 text-[10px] uppercase tracking-[0.2em] font-medium shadow-[0_0_15px_rgba(229,133,59,0.1)] group-hover:shadow-[0_0_25px_rgba(229,133,59,0.4)] relative z-10">
              Learn More
            </button>
          </motion.div>

          {/* Learning Center */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass p-6 sm:p-12 md:p-16 flex flex-col items-center text-center relative group overflow-hidden rounded-2xl"
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=800')] bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity duration-700 mix-blend-luminosity" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-background opacity-100" />
            <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <BookOpenText className="w-10 h-10 text-primary mb-6 relative z-10 drop-shadow-[0_0_15px_rgba(229,133,59,0.5)]" />
            <h3 className="font-serif text-3xl text-white mb-4 text-glow relative z-10">Learning Center</h3>
            <p className="text-[11px] text-text-secondary leading-loose mb-10 max-w-xs font-light relative z-10 opacity-80">
              Explore the profound mysteries of astrology, tarot, and ancient wisdom through our curated guides.
            </p>
            <button className="bg-primary hover:bg-primary-dark text-white px-10 py-3 rounded-full transition-all duration-300 text-[10px] uppercase tracking-[0.2em] font-medium shadow-[0_0_15px_rgba(229,133,59,0.2)] group-hover:shadow-[0_0_30px_rgba(229,133,59,0.5)] relative z-10">
              Find Out
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
