"use client";

import { motion } from "framer-motion";
import { Bookmark, Share2, Sun, MessageCircle } from "lucide-react";

const feedItems = [
  {
    id: 1,
    category: "Cosmic Event",
    title: "Moon enters Taurus",
    time: "2 hours ago",
    content: "The Moon shifting into Taurus brings emotional grounding. It's a favorable day to focus on material security and indulge in sensory comforts. Avoid rushing decisions.",
    color: "text-blue-400"
  },
  {
    id: 2,
    category: "Career Insight",
    title: "Planning over impulse",
    time: "5 hours ago",
    content: "With Mars in your 3rd house, you might feel an urge to push a project forward aggressively. However, today's planetary alignment favors careful planning. Review your strategies.",
    color: "text-emerald-400"
  },
  {
    id: 3,
    category: "Relationship Energy",
    title: "Communication is highlighted",
    time: "Yesterday",
    content: "Venus and Mercury are in a harmonious trine. This is an excellent window to have that difficult conversation you've been putting off. Words will flow with empathy.",
    color: "text-rose-400"
  }
];

export default function DailyFeed() {
  return (
    <section className="py-24 relative overflow-hidden bg-background border-t border-white/5">
      <div className="container mx-auto px-6 max-w-4xl">
        
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-serif text-4xl text-white mb-2">Daily Cosmic Feed</h2>
            <p className="text-text-secondary">Personalized astrological insights for your day.</p>
          </div>
        </div>

        <div className="space-y-6">
          {feedItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 md:p-8 rounded-3xl border border-white/5"
            >
              <div className="flex justify-between items-start mb-4">
                <span className={`text-xs font-semibold uppercase tracking-wider ${item.color}`}>
                  {item.category}
                </span>
                <span className="text-xs text-text-secondary">{item.time}</span>
              </div>
              
              <h3 className="text-2xl font-medium text-white mb-3">{item.title}</h3>
              <p className="text-text-secondary leading-relaxed mb-6">
                {item.content}
              </p>

              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <button className="flex items-center gap-2 text-sm text-text-secondary hover:text-white transition-colors">
                  <Bookmark className="w-4 h-4" /> Save
                </button>
                <button className="flex items-center gap-2 text-sm text-text-secondary hover:text-white transition-colors">
                  <Share2 className="w-4 h-4" /> Share
                </button>
                <div className="flex-1" />
                <button className="flex items-center gap-2 text-sm text-primary hover:text-white transition-colors font-medium">
                  <MessageCircle className="w-4 h-4" /> Consult Astrologer
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
