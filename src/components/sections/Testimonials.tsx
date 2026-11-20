"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  { id: 1, name: "Rohit Malhotra", role: "Mumbai", text: "Vinod Kumar Joshi ji predicted my career breakthrough accurately. His recommended remedies brought immediate peace and direction." },
  { id: 2, name: "Ananya Sen", role: "Kolkata", text: "Very patient, calm and spiritually grounded. Cleared all my marriage and Kundli compatibility concerns without creating any fear." },
  { id: 3, name: "Dr. Vikram Joshi", role: "New Delhi", text: "The consultation with detailed Kundli analysis was phenomenal. Clear, scientific and deeply authentic Vedic insights." },
];

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-32 relative border-t border-white/5 bg-gradient-to-b from-background to-background/90">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl text-center">
        
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-4 sm:mb-6 text-glow">What Clients Say</h2>
        <div className="w-12 h-[1px] bg-primary mx-auto mb-6 sm:mb-8" />
        <p className="text-xs text-text-secondary max-w-lg mx-auto leading-relaxed mb-10 sm:mb-16 font-light opacity-80">
          Genuine feedback from seekers who received clarity and remedies from Vinod Kumar Joshi.
        </p>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.8, ease: "easeOut" }}
              className="glass-panel p-6 sm:p-10 flex flex-col items-center hover:-translate-y-2 transition-transform duration-500 rounded-2xl group relative overflow-hidden"
            >
              {/* Subtle top border glow */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <p className="text-[11px] text-text-secondary leading-loose mb-10 font-light italic relative z-10">
                "{item.text}"
              </p>
              
              <div className="w-12 h-12 rounded-full overflow-hidden mb-4 border-[0.5px] border-primary/50 p-1 shadow-[0_0_15px_rgba(229,133,59,0.2)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-surface-elevated">
                  <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${item.id}&backgroundColor=1A1208`} alt="Avatar" className="w-full h-full object-cover opacity-80" />
                </div>
              </div>
              
              <div className="flex items-center gap-1.5 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 text-[#FBBF24] fill-[#FBBF24] drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]" />
                ))}
              </div>
              
              <div className="text-[12px] text-white font-medium mb-1.5 tracking-wider">{item.name}</div>
              <div className="text-[10px] text-primary uppercase tracking-[0.2em]">{item.role}</div>
            </motion.div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center items-center gap-3 mt-16">
          <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(229,133,59,0.8)]" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/20 hover:bg-white/40 transition-colors cursor-pointer" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/20 hover:bg-white/40 transition-colors cursor-pointer" />
        </div>

      </div>
    </section>
  );
}
