"use client";

import React, { useState } from "react";
import PageHero from "@/components/layout/PageHero";
import { ASTROLOGERS, Astrologer } from "@/data/astrologyData";
import { Star, MessageSquare, Phone, ShieldCheck, Sparkles } from "lucide-react";
import BookingModal from "@/components/booking/BookingModal";

export default function PsychicsPage() {
  const [selectedAstrologer, setSelectedAstrologer] = useState<Astrologer | null>(null);
  const [bookingMode, setBookingMode] = useState<"chat" | "audio">("chat");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenBooking = (astro: Astrologer, mode: "chat" | "audio") => {
    setSelectedAstrologer(astro);
    setBookingMode(mode);
    setIsModalOpen(true);
  };

  return (
    <main className="flex-1 min-h-[60vh]">
      <PageHero 
        title="Spiritual Psychics & Healers" 
        subtitle="Connect with certified intuitive psychics, tarot masters, and clairvoyants for relationship, twin-flame, and spiritual awakening sessions."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ASTROLOGERS.map((astro) => (
            <div
              key={astro.id}
              className="bg-surface/90 border border-primary/20 rounded-3xl p-6 backdrop-blur-xl shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary/20 border-2 border-primary/40 flex items-center justify-center text-primary shadow-md shrink-0">
                    <Sparkles className="w-7 h-7 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-white">{astro.name}</h3>
                    <p className="text-xs text-text-secondary">{astro.title}</p>
                    <div className="flex items-center gap-1.5 mt-1 text-xs text-accent">
                      <Star className="w-3.5 h-3.5 fill-accent" />
                      <span className="font-bold">{astro.rating}</span>
                      <span className="text-text-secondary">({astro.reviewsCount.toLocaleString()} reviews)</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex flex-wrap gap-1.5">
                    {astro.skills.map((s) => (
                      <span key={s} className="px-2 py-0.5 rounded-lg bg-surface-elevated text-[11px] text-white/80 border border-white/5">
                        {s}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">{astro.bio}</p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleOpenBooking(astro, "chat")}
                    className="py-2.5 px-2 bg-primary/20 hover:bg-primary/30 border border-primary/40 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-primary" />
                    <span>Chat (Free)</span>
                  </button>
                  <button
                    onClick={() => handleOpenBooking(astro, "audio")}
                    className="py-2.5 px-2 bg-gradient-to-r from-primary to-accent text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1 shadow"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call (Free)</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BookingModal
        astrologer={selectedAstrologer}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultMode={bookingMode}
      />
    </main>
  );
}
