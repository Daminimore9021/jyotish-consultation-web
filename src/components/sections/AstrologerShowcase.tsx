"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  Phone,
  ShieldCheck,
  Calendar,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { MAIN_ASTROLOGER } from "@/data/astrologyData";
import BookingModal from "@/components/booking/BookingModal";

export default function AstrologerShowcase() {
  const astro = MAIN_ASTROLOGER;
  const [bookingMode, setBookingMode] = useState<"chat" | "audio">("chat");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenBooking = (mode: "chat" | "audio") => {
    setBookingMode(mode);
    setIsModalOpen(true);
  };

  return (
    <section className="py-20 relative overflow-hidden bg-surface/40 border-y border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-[11px] font-semibold tracking-widest uppercase text-primary">
              1-on-1 Vedic Consultation
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl text-white">
            Consult Vinod Kumar Joshi
          </h2>

          <p className="text-text-secondary text-sm sm:text-base mt-3 leading-relaxed">
            100% Private & Confidential sessions for Janam Kundli analysis, career direction,
            marriage timing, and personalized Vedic remedies.
          </p>
        </div>

        {/* 2 Consultation Modes (Chat & Audio Call) */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6 sm:gap-8">
          
          {/* Card 1: Live Chat */}
          <div className="bg-surface/90 border border-white/10 hover:border-primary/40 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-lg transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-7 h-7" />
                </div>
                <span className="text-xs bg-surface-elevated text-text-secondary px-3 py-1 rounded-full border border-white/10 font-medium">
                  Instant Connect
                </span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-white mb-2">Live Chat</h3>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-6">
                Real-time text messaging with Vinod Kumar Joshi. Share birth details and get instant answers with live Kundli review.
              </p>

              <div className="space-y-2 mb-6 text-xs text-text-secondary">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Instant Q&A for career & marriage</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Interactive Janam Kundli drawer</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Personalized Graha Upay & guidance</span>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 text-xs text-accent font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Free Consultation</span>
              </div>

              <button
                onClick={() => handleOpenBooking("chat")}
                className="px-5 py-2.5 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-xl text-xs shadow-md shadow-primary/20 hover:opacity-95 transition-all flex items-center gap-1.5"
              >
                <span>Chat Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 2: Voice Call (Audio) */}
          <div className="bg-surface/90 border border-white/10 hover:border-primary/40 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-lg transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                  <Phone className="w-7 h-7" />
                </div>
                <span className="text-xs bg-surface-elevated text-text-secondary px-3 py-1 rounded-full border border-white/10 font-medium">
                  HD Voice Line
                </span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-white mb-2">Voice Call</h3>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-6">
                Direct private audio phone call with Vinod Kumar Joshi. Discuss detailed life issues, Dasha transitions, and remedies.
              </p>

              <div className="space-y-2 mb-6 text-xs text-text-secondary">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>256-bit encrypted clear voice line</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Personalized Graha Shanti Upay</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>In-depth Dasha & Kundli reading</span>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 text-xs text-accent font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Free Consultation</span>
              </div>

              <button
                onClick={() => handleOpenBooking("audio")}
                className="px-5 py-2.5 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-xl text-xs shadow-md shadow-primary/20 hover:opacity-95 transition-all flex items-center gap-1.5"
              >
                <span>Call Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Schedule for later slot option */}
        <div className="mt-8 text-center">
          <button
            onClick={() => handleOpenBooking("chat")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface border border-white/10 hover:border-primary/40 text-xs text-text-secondary hover:text-white transition-colors"
          >
            <Calendar className="w-4 h-4 text-accent" />
            <span>Prefer to choose an advance slot? <strong>Schedule an Appointment for Later Date & Time</strong></span>
          </button>
        </div>

      </div>

      {/* Booking Modal */}
      <BookingModal
        astrologer={astro}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultMode={bookingMode}
      />
    </section>
  );
}
