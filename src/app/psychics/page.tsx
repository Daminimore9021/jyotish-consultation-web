"use client";

import React, { useState } from "react";
import PageHero from "@/components/layout/PageHero";
import { ASTROLOGERS, Astrologer } from "@/data/astrologyData";
import { Star, MessageSquare, Phone, ShieldCheck, Sun } from "lucide-react";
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
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-400 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-amber-400/50 flex items-center justify-center text-amber-500 shadow-md shrink-0 bg-amber-50 dark:bg-amber-950/40">
                    {astro.avatar ? (
                      <img src={astro.avatar} alt={astro.name} className="w-full h-full object-cover" />
                    ) : (
                      <Sun className="w-7 h-7 text-amber-500" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">{astro.name}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{astro.title}</p>
                    <div className="flex items-center gap-1.5 mt-1 text-xs text-amber-600 dark:text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span className="font-bold">{astro.rating}</span>
                      <span className="text-slate-500 dark:text-slate-400">({astro.reviewsCount.toLocaleString()} reviews)</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex flex-wrap gap-1.5">
                    {astro.skills.map((s) => (
                      <span key={s} className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        {s}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">{astro.bio}</p>
                </div>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleOpenBooking(astro, "chat")}
                    className="py-2.5 px-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold flex items-center justify-center gap-1 shadow-sm transition-all cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Chat (Free)</span>
                  </button>
                  <button
                    onClick={() => handleOpenBooking(astro, "audio")}
                    className="py-2.5 px-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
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
