"use client";

import { motion } from "framer-motion";
import { HelpCircle, Target, Clock, AlertTriangle, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function DecisionAssistant() {
  const [query, setQuery] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleAnalyze = () => {
    if (!query) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResult(true);
    }, 1500);
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-400/30 bg-blue-400/5 mb-6">
            <HelpCircle className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-semibold tracking-widest uppercase text-blue-400/90">
              Decision Assistant
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">Cosmic Clarity for Life's Choices</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Unsure about a move? Enter your dilemma and see what your current transits suggest.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-6 md:p-10 border border-white/10 relative overflow-hidden">
          {!showResult ? (
            <motion.div 
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-10"
            >
              <h3 className="text-2xl font-medium text-white mb-8">What decision are you considering?</h3>
              
              <div className="w-full max-w-2xl relative">
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. Should I change my job this month?" 
                  className="w-full bg-surface border border-white/20 rounded-2xl pl-6 pr-32 py-5 text-white text-lg focus:outline-none focus:border-primary transition-colors shadow-inner"
                  onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
                />
                <button 
                  onClick={handleAnalyze}
                  disabled={!query || isAnalyzing}
                  className="absolute right-2 top-2 bottom-2 bg-primary hover:bg-primary-dark disabled:bg-primary/50 text-white font-medium px-6 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  {isAnalyzing ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Analyze <ChevronRight className="w-4 h-4" /></>
                  )}
                </button>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <span className="text-sm text-text-secondary">Try:</span>
                <button onClick={() => setQuery("Should I invest in property now?")} className="text-sm text-white/70 hover:text-white underline decoration-white/20 underline-offset-4">Property Investment</button>
                <button onClick={() => setQuery("Is it a good time to get married?")} className="text-sm text-white/70 hover:text-white underline decoration-white/20 underline-offset-4">Marriage Timing</button>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-10"
            >
              <div className="flex justify-between items-start border-b border-white/10 pb-6">
                <div>
                  <h3 className="text-2xl font-medium text-white mb-2">"{query}"</h3>
                  <p className="text-text-secondary">Analysis based on your current planetary transits</p>
                </div>
                <button onClick={() => {setShowResult(false); setQuery("");}} className="text-sm text-text-secondary hover:text-white transition-colors">
                  Ask Another
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="glass p-6 rounded-2xl border border-white/5 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-400/10 flex items-center justify-center">
                      <Target className="w-5 h-5 text-emerald-400" />
                    </div>
                    <span className="text-text-secondary font-medium uppercase tracking-wider text-xs">Planetary Support</span>
                  </div>
                  <div className="text-4xl font-serif text-white">81%</div>
                  <div className="w-full h-1 bg-surface rounded-full overflow-hidden">
                    <div className="w-[81%] h-full bg-emerald-400 rounded-full" />
                  </div>
                </div>

                <div className="glass p-6 rounded-2xl border border-white/5 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-400/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-blue-400" />
                    </div>
                    <span className="text-text-secondary font-medium uppercase tracking-wider text-xs">Timing</span>
                  </div>
                  <div className="text-4xl font-serif text-white">73%</div>
                  <div className="w-full h-1 bg-surface rounded-full overflow-hidden">
                    <div className="w-[73%] h-full bg-blue-400 rounded-full" />
                  </div>
                </div>

                <div className="glass p-6 rounded-2xl border border-white/5 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-400/10 flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-amber-400" />
                    </div>
                    <span className="text-text-secondary font-medium uppercase tracking-wider text-xs">Risk</span>
                  </div>
                  <div className="text-4xl font-serif text-white">38%</div>
                  <div className="w-full h-1 bg-surface rounded-full overflow-hidden">
                    <div className="w-[38%] h-full bg-amber-400 rounded-full" />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Favorable Factors
                  </h4>
                  <ul className="space-y-3 text-text-secondary text-sm">
                    <li className="flex gap-3">
                      <span className="text-emerald-400">•</span>
                      Jupiter transiting your 10th house brings expansion in career.
                    </li>
                    <li className="flex gap-3">
                      <span className="text-emerald-400">•</span>
                      Current Mercury Dasha supports networking and interviews.
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    Things to Consider
                  </h4>
                  <ul className="space-y-3 text-text-secondary text-sm">
                    <li className="flex gap-3">
                      <span className="text-amber-400">•</span>
                      Saturn retrograde may cause slight delays in finalizing offers.
                    </li>
                    <li className="flex gap-3">
                      <span className="text-amber-400">•</span>
                      Ensure clarity on compensation before signing contracts.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl mt-6">
                <p className="text-sm text-text-secondary">
                  <strong>Better Timing:</strong> Wait until next Tuesday (Oct 12) when the Moon enters your 10th house for optimal results.
                </p>
              </div>

            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
