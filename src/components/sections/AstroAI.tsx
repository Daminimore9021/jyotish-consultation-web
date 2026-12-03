"use client";

import { motion } from "framer-motion";
import { Sun, Send, Compass, User } from "lucide-react";

const prompts = [
  "When should I change my job?",
  "What does my chart say about marriage?",
  "Is this a good year to start a business?"
];

export default function AstroAI() {
  return (
    <section className="py-24 relative overflow-hidden bg-surface">
      <div className="absolute top-0 right-1/4 w-[30vw] h-[30vw] bg-primary/10 rounded-full blur-[100px]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-6">
            <Sun className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold tracking-widest uppercase text-primary/90">
              Vedic Jyotish Q&A
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
            Ask the Stars. <br className="md:hidden" /> Get a Personal Answer.
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Guidance based on your unique birth chart, current Dasha, and real-time transits.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Chat Preview */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-3xl p-6 md:p-8 flex flex-col gap-6 border border-primary/20 shadow-[0_0_40px_rgba(255,215,0,0.1)] mb-8"
          >
            {/* User Message */}
            <div className="flex gap-4 items-start justify-end">
              <div className="bg-surface-elevated text-white px-5 py-3 rounded-2xl rounded-tr-sm text-sm border border-white/5">
                When is a good time to ask for a promotion?
              </div>
              <div className="w-8 h-8 rounded-full bg-primary/20 flex-shrink-0 flex items-center justify-center border border-primary/30">
                <User className="w-4 h-4 text-primary" />
              </div>
            </div>

            {/* AI Response */}
            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent to-primary flex-shrink-0 flex items-center justify-center">
                <Sun className="w-4 h-4 text-white" />
              </div>
              <div className="glass text-white px-5 py-4 rounded-2xl rounded-tl-sm text-sm border border-primary/20 space-y-3">
                <p>
                  Based on your current <strong>Mercury Antardasha</strong> and Jupiter transiting your 10th house of career, you are entering a highly favorable period for professional growth.
                </p>
                <div className="bg-primary/10 border border-primary/20 rounded-xl p-3 flex gap-3 mt-2">
                  <div className="w-1 bg-primary rounded-full shrink-0" />
                  <p className="text-text-secondary">
                    Astrology suggests the optimal window for this conversation is between <strong>October 15th and November 4th</strong>.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-2" />

            {/* Input Area */}
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {prompts.map((prompt) => (
                  <button key={prompt} className="text-xs px-4 py-2 rounded-full border border-white/10 bg-surface text-text-secondary hover:text-white hover:border-primary/50 transition-colors">
                    {prompt}
                  </button>
                ))}
              </div>
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  placeholder="What's on your mind?" 
                  className="w-full bg-surface-elevated border border-white/10 rounded-2xl pl-6 pr-14 py-4 text-white focus:outline-none focus:border-primary/50 transition-colors shadow-inner"
                  readOnly
                />
                <button className="absolute right-2 w-10 h-10 bg-primary hover:bg-primary-dark rounded-xl flex items-center justify-center transition-colors">
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </motion.div>

          <div className="text-center">
            <p className="text-xs text-text-secondary mb-6">
              * Consider this as interpretive guidance, not guaranteed financial or life advice.
            </p>
            <button className="bg-transparent hover:bg-white/5 border border-primary text-primary hover:text-white font-medium py-3 px-8 rounded-full transition-all-smooth">
              Start a Conversation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
