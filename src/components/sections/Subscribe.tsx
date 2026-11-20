"use client";

import { motion } from "framer-motion";

export default function Subscribe() {
  return (
    <section className="py-16 sm:py-24 relative border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1200')] bg-cover bg-center opacity-10 mix-blend-luminosity" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background" />
      <div className="container mx-auto px-4 sm:px-6 max-w-xl text-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-2xl sm:text-3xl text-white mb-3">Subscribe For Celestial Updates</h2>
          <p className="text-xs text-text-secondary leading-relaxed mb-8 font-light">
            Receive auspicious Panchang dates, planetary transit alerts, and Vedic wisdom directly in your inbox.
          </p>

          <form className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Your Email Address..." 
              className="w-full sm:w-auto flex-1 bg-surface-elevated border border-white/20 rounded-xl sm:rounded-full text-white text-xs px-4 py-3 focus:outline-none focus:border-primary transition-colors placeholder:text-white/40"
              required
            />
            <button 
              type="submit" 
              className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent text-white px-8 py-3 rounded-xl sm:rounded-full transition-all duration-300 text-[10px] uppercase tracking-widest font-semibold shadow-md shadow-primary/20"
            >
              Subscribe
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
