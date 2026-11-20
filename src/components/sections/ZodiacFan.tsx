"use client";

import { motion } from "framer-motion";

const signs = [
  { name: "Aries", symbol: "♈", rotation: -15, delay: 0.1 },
  { name: "Taurus", symbol: "♉", rotation: -5, delay: 0.2 },
  { name: "Gemini", symbol: "♊", rotation: 5, delay: 0.3 },
  { name: "Cancer", symbol: "♋", rotation: 15, delay: 0.4 },
];

export default function ZodiacFan() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-[100%] blur-[80px] pointer-events-none" />
      
      <div className="container mx-auto px-6 text-center relative z-10">
        
        {/* Fan of Cards */}
        <div className="relative h-[260px] sm:h-[320px] flex justify-center items-end mb-16 sm:mb-24 scale-75 sm:scale-100 origin-bottom">
          
          {/* Arrow Left */}
          <div className="absolute left-10 lg:left-1/4 bottom-16 hidden md:block">
            <div className="w-24 h-[1px] bg-white/20 relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 border-l border-b border-white/40 rotate-45" />
            </div>
          </div>

          {signs.map((sign) => (
            <motion.div
              key={sign.name}
              initial={{ opacity: 0, y: 100, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: sign.rotation }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: sign.delay, duration: 1, type: "spring", stiffness: 50 }}
              className="absolute bottom-0 w-[150px] h-[220px] glass-panel rounded-lg flex flex-col items-center justify-center p-4 transition-all duration-500 hover:-translate-y-8 cursor-pointer hover:shadow-[0_0_40px_rgba(229,133,59,0.3)] hover:border-primary/50 group overflow-hidden"
              style={{
                transformOrigin: 'bottom center',
                marginLeft: `${(signs.indexOf(sign) - 1.5) * 110}px`
              }}
            >
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=400')] bg-cover bg-center opacity-20 mix-blend-luminosity group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              
              <div className="text-5xl text-primary mb-6 drop-shadow-[0_0_12px_rgba(229,133,59,0.6)] group-hover:scale-110 transition-transform duration-500 relative z-10">
                {sign.symbol}
              </div>
              <div className="text-[10px] font-sans tracking-[0.2em] uppercase text-white/70 group-hover:text-white transition-colors relative z-10">
                {sign.name}
              </div>
            </motion.div>
          ))}

          {/* Arrow Right */}
          <div className="absolute right-10 lg:right-1/4 bottom-16 hidden md:block">
            <div className="w-24 h-[1px] bg-white/20 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-r border-t border-white/40 rotate-45" />
            </div>
          </div>

        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-3 text-glow">Know Yourself Through</h2>
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-8 text-glow">Your Sign</h2>
        </motion.div>

      </div>
    </section>
  );
}
