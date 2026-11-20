"use client";

import { motion } from "framer-motion";
import { MandalaSVG } from "@/components/ui/MandalaSVG";

export default function Hero() {
  return (
    <section className="relative min-h-[95vh] flex flex-col items-center justify-center pt-10 pb-20 overflow-hidden text-center">
      
      {/* Animated ambient background stars */}
      <div className="absolute inset-0 z-0">
        {[...Array(15)].map((_, i) => {
          const r1 = Math.abs(Math.sin(i * 1.23));
          const r2 = Math.abs(Math.cos(i * 2.34));
          const r3 = Math.abs(Math.sin(i * 3.45));
          const r4 = Math.abs(Math.cos(i * 4.56));
          const r5 = Math.abs(Math.sin(i * 5.67));
          return (
            <motion.div
              key={i}
              className="absolute bg-white rounded-full"
              style={{
                width: `${(r1 * 2 + 1).toFixed(3)}px`,
                height: `${(r2 * 2 + 1).toFixed(3)}px`,
                top: `${(r3 * 100).toFixed(3)}%`,
                left: `${(r4 * 100).toFixed(3)}%`,
                opacity: Number((r5 * 0.5 + 0.3).toFixed(3)),
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: r1 * 3 + 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </div>
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center mt-8">
        
        {/* Background SVG Mandala Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[700px] h-[90vw] max-h-[700px] md:w-[900px] md:h-[900px] -z-10 opacity-[0.15] pointer-events-none mix-blend-screen">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 200, repeat: Infinity, ease: "linear" }}
            className="w-full h-full text-primary"
          >
            <MandalaSVG />
          </motion.div>
        </div>

        {/* Top Text Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-3xl mx-auto mb-14 sm:mb-24"
        >
          <div className="text-[10px] md:text-xs font-semibold tracking-[0.3em] text-primary uppercase mb-4 sm:mb-6 drop-shadow-[0_0_10px_rgba(229,133,59,0.6)]">
            Welcome To
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-7xl text-white mb-6 sm:mb-8 tracking-wider text-glow bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
            Jai Satyguru Jyotish
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-text-secondary leading-relaxed sm:leading-loose max-w-2xl mx-auto mb-8 sm:mb-10 font-light opacity-90 px-2">
            Authentic Vedic astrology & Janam Kundli guidance by Vinod Kumar Joshi.
            Explore your planetary dashas, dosha remedies, and connect directly via Chat & Voice consultation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto px-4">
            <a
              href="/kundli"
              className="w-full sm:w-auto border border-primary/50 text-white px-8 py-3.5 rounded-full hover:bg-primary hover:border-primary transition-all duration-500 text-[11px] uppercase tracking-[0.2em] bg-background/30 backdrop-blur-md shadow-[0_0_20px_rgba(229,133,59,0.2)] hover:shadow-[0_0_30px_rgba(229,133,59,0.5)] hover:-translate-y-0.5 font-medium text-center"
            >
              Generate Free Kundli
            </a>
            <a
              href="/astrologers"
              className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent text-white px-8 py-3.5 rounded-full transition-all duration-300 text-[11px] uppercase tracking-[0.2em] font-medium shadow-[0_0_20px_rgba(229,133,59,0.4)] hover:shadow-[0_0_30px_rgba(229,133,59,0.7)] hover:-translate-y-0.5 text-center"
            >
              Chat & Call Astrologers
            </a>
          </div>
        </motion.div>

        {/* Sacred Geometry Graphic + Side Text */}
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative flex justify-center items-center h-[340px] sm:h-[450px]"
          >
            {/* Geometric Mandala / Star */}
            <div className="absolute w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] border-[0.5px] border-white/10 rounded-full animate-spin-slow" style={{ animationDuration: '60s' }} />
            <div className="absolute w-[210px] h-[210px] sm:w-[300px] sm:h-[300px] border-[0.5px] border-primary/20 rounded-full flex items-center justify-center">
              <div className="w-[150px] h-[150px] sm:w-[210px] sm:h-[210px] border-[0.5px] border-white/15 rotate-45 transition-transform duration-1000" />
              <div className="absolute w-[150px] h-[150px] sm:w-[210px] sm:h-[210px] border-[0.5px] border-white/15 -rotate-45" />
            </div>
            
            {/* Inner mystical core */}
            <div className="absolute w-20 h-20 bg-primary/30 rounded-full blur-2xl animate-pulse" style={{ animationDuration: '4s' }} />
            <div className="absolute w-[100px] h-[100px] border border-primary/40 rounded-full flex items-center justify-center animate-spin-slow" style={{ animationDirection: 'reverse' }}>
              <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_20px_#fff]" />
            </div>
            
            {/* Moon phases on outer ring */}
            <div className="absolute top-0 w-3.5 h-3.5 rounded-full bg-white/90 shadow-[0_0_15px_rgba(255,255,255,0.6)]" />
            <div className="absolute bottom-0 w-3.5 h-3.5 rounded-full border border-white/40 bg-background" />
            <div className="absolute left-0 w-3.5 h-3.5 rounded-full bg-white/30 backdrop-blur-sm" />
            <div className="absolute right-0 w-3.5 h-3.5 rounded-full bg-white/30 backdrop-blur-sm" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="text-left"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6 leading-tight text-glow">
              We Can Help Find <br/> Your Future
            </h2>
            <div className="w-12 h-[1px] bg-primary mb-8" />
            <p className="text-xs md:text-sm text-text-secondary leading-[2] mb-10 max-w-lg font-light opacity-80 text-justify">
              LOREM IPSUM DOLOR SIT AMET, CONSECTETUER ADIPISCING ELIT, sed diam nonummy nibh 
              euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi 
              enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit 
              lobortis nisl ut aliquip ex ea commodo consequat.
            </p>
            <button className="bg-primary hover:bg-primary-dark text-white px-9 py-3.5 rounded-full transition-all duration-300 text-[10px] uppercase tracking-[0.15em] font-medium shadow-[0_0_20px_rgba(229,133,59,0.3)] hover:shadow-[0_0_30px_rgba(229,133,59,0.6)] hover:-translate-y-0.5">
              Learn More
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
