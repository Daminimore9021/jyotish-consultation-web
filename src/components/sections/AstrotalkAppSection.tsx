"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Send,
  Smartphone,
  Apple,
} from "lucide-react";

export default function AstrotalkAppSection() {
  const [messages, setMessages] = useState([
    { sender: "astrologer", text: "Namaste! I am Astro Heena from Jai Satyguru Jyotish. How may I guide your heart today?" },
    { sender: "user", text: "Heena ji, when will I get married? My family is asking." },
    { sender: "astrologer", text: "Namaste! Looking at your 7th house and upcoming Jupiter transit, strong marriage yoga is forming between October 2026 and March 2027. A supportive, kind partner is indicated." },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userText = inputVal.trim();
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setInputVal("");

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      let reply = "Your planetary positions show a positive transition coming up. Trust the cosmic timing.";
      const lower = userText.toLowerCase();
      if (lower.includes("career") || lower.includes("job")) {
        reply = "Looking at your 10th house, Sun and Mercury indicate favorable promotion opportunities by the next new moon!";
      } else if (lower.includes("love") || lower.includes("partner") || lower.includes("relationship")) {
        reply = "Venus is aspecting your lagna favorably. Open communication will dissolve any existing misunderstandings.";
      } else {
        reply = "I see great planetary alignment for this query. With daily positive affirmations and Surya Arghya, things will unfold smoothly.";
      }

      setMessages((prev) => [...prev, { sender: "astrologer", text: reply }]);
    }, 1200);
  };

  return (
    <section id="app-download-section" className="py-16 sm:py-24 relative overflow-hidden bg-gradient-to-b from-white via-amber-50/20 to-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Heading, Value proposition, Download badges */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="text-xs uppercase tracking-widest text-amber-700 font-bold block">
              Jai Satyguru Jyotish Mobile Portal
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl text-slate-900 font-bold leading-tight">
              Vedic Astrology made simpler, <br className="hidden sm:block" />
              and available to you 24×7.
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
              Connect with Vinod Kumar Joshi and India&apos;s verified astrologers anytime. Find accurate solutions to your love, marriage, career, and finance questions instantly.
            </p>

            <div className="space-y-3 pt-2 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Instant chats, voice calls, notifications, and horoscope alerts</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <Lock className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Secure payments, UPI, cards & wallet, 100% encrypted & private</span>
              </div>
            </div>

            {/* App Store / Play Store Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              {/* Google Play */}
              <a
                href="#app-download-section"
                className="w-full sm:w-auto h-14 px-6 min-w-[190px] rounded-2xl bg-white border border-slate-200 hover:border-amber-400 text-slate-900 flex items-center justify-center sm:justify-start gap-3.5 transition-all shadow-sm hover:shadow-md group"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="block text-[9px] uppercase tracking-wider text-slate-500">GET IT ON</span>
                  <span className="text-xs font-bold text-slate-900 group-hover:text-amber-600 transition-colors">Google Play</span>
                </div>
              </a>

              {/* App Store */}
              <a
                href="#app-download-section"
                className="w-full sm:w-auto h-14 px-6 min-w-[190px] rounded-2xl bg-white border border-slate-200 hover:border-amber-400 text-slate-900 flex items-center justify-center sm:justify-start gap-3.5 transition-all shadow-sm hover:shadow-md group"
              >
                <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <Apple className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="block text-[9px] uppercase tracking-wider text-slate-500">Download on the</span>
                  <span className="text-xs font-bold text-slate-900 group-hover:text-amber-600 transition-colors">App Store</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Phone Frame with Interactive Live Chat Preview */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[340px] bg-slate-900 border-4 border-slate-800 rounded-[40px] p-4 shadow-2xl flex flex-col h-[560px] relative overflow-hidden">
              
              {/* Phone top notch */}
              <div className="w-32 h-4 bg-slate-800 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-950 mr-2" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-950" />
              </div>

              {/* Astrologer Top Header inside app */}
              <div className="p-3 bg-slate-800/90 rounded-2xl border border-slate-700 flex items-center justify-between mb-3 shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=150"
                      alt="Astro Heena"
                      className="w-9 h-9 rounded-xl object-cover border border-amber-400/50"
                    />
                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-slate-900" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white leading-tight">Astro Heena</h4>
                    <span className="text-[10px] text-emerald-400 font-medium">online · ₹18/min</span>
                  </div>
                </div>

                <span className="text-[10px] text-amber-950 bg-amber-400 px-2 py-0.5 rounded-md font-bold">
                  Free Chat
                </span>
              </div>

              {/* Chat Messages viewport */}
              <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 scrollbar-none text-[11px]">
                <div className="text-center">
                  <span className="text-[9px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
                    Today · 9:38 AM
                  </span>
                </div>

                {messages.map((m, idx) => {
                  const isUser = m.sender === "user";
                  return (
                    <div
                      key={idx}
                      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`p-2.5 rounded-2xl max-w-[85%] leading-relaxed ${
                          isUser
                            ? "bg-amber-400 text-slate-950 font-medium rounded-br-none"
                            : "bg-slate-800 text-slate-100 border border-slate-700 rounded-bl-none"
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  );
                })}

                {isTyping && (
                  <div className="flex items-center gap-1.5 text-slate-400 text-[10px] italic">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" />
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce delay-100" />
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce delay-200" />
                    <span>Astro Heena is typing...</span>
                  </div>
                )}
              </div>

              {/* Interactive In-Mockup Message Input */}
              <form onSubmit={handleSend} className="pt-2 mt-2 border-t border-slate-800 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  className="flex-1 h-10 px-3 bg-slate-800 border border-slate-700 rounded-xl text-white text-[11px] focus:outline-none focus:border-amber-400 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!inputVal.trim()}
                  className="w-10 h-10 bg-amber-400 text-slate-950 rounded-xl font-bold flex items-center justify-center shrink-0 disabled:opacity-40 hover:bg-amber-300 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
