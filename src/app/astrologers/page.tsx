"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Star,
  MessageSquare,
  Phone,
  ShieldCheck,
  Calendar,
  Sparkles,
  Award,
  GraduationCap,
  Clock,
  CheckCircle2,
  Bookmark,
  Heart,
} from "lucide-react";
import { MAIN_ASTROLOGER, Astrologer } from "@/data/astrologyData";
import BookingModal from "@/components/booking/BookingModal";

export default function AstrologerProfilePage() {
  const astro = MAIN_ASTROLOGER;
  const [bookingMode, setBookingMode] = useState<"chat" | "audio">("chat");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenBooking = (mode: "chat" | "audio") => {
    setBookingMode(mode);
    setIsModalOpen(true);
  };

  const clientReviews = [
    {
      name: "Rohit Malhotra",
      city: "Mumbai",
      rating: 5,
      date: "2 days ago",
      comment:
        "Vinod Kumar Joshi ji predicted my job switch timeline accurately to the exact month. His recommended gemstone and Surya Arghya gave me immense peace.",
    },
    {
      name: "Ananya Sen",
      city: "Kolkata",
      rating: 5,
      date: "1 week ago",
      comment:
        "Very patient and wise. Cleared all my marriage compatibility concerns and explained the Manglik dosha remedies clearly without scaring me.",
    },
    {
      name: "Dr. Vikram Joshi",
      city: "New Delhi",
      rating: 5,
      date: "2 weeks ago",
      comment:
        "The voice consultation with detailed Kundli analysis was phenomenal. He explained the exact house transitions and dasha periods with deep clarity.",
    },
  ];

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
      {/* Header Banner */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-3">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">
            Official Vedic Consultation Portal
          </span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl text-white mb-2">
          Consult Vinod Kumar Joshi
        </h1>
        <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
          Vedic Jyotish & Kundli Specialist. 20+ Years of authentic Parashari & Jaimini astrology guidance.
        </p>
      </div>

      {/* Main Astrologer Profile Box */}
      <div className="bg-surface/90 border border-primary/30 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Profile Overview */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-primary/20 border-2 border-primary/50 flex items-center justify-center text-primary shadow-xl">
                  <Sparkles className="w-10 h-10 text-accent" />
                </div>
                <span className="absolute -bottom-1 -right-1 flex items-center gap-1 bg-background border border-green-500/50 text-green-400 text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Available Now
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">{astro.name}</h2>
                  <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                </div>
                <p className="text-sm text-accent font-medium mt-0.5">{astro.title}</p>
                <div className="flex items-center gap-2 mt-2 text-xs">
                  <span className="flex items-center gap-1 text-accent font-bold">
                    <Star className="w-4 h-4 fill-accent" />
                    {astro.rating}
                  </span>
                  <span className="text-text-secondary">
                    ({astro.reviewsCount.toLocaleString()} Verified Clients)
                  </span>
                </div>
              </div>
            </div>

            {/* Credential Cards */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <div className="p-2.5 sm:p-3 bg-surface-elevated rounded-2xl border border-white/5 text-center">
                <span className="text-[9px] sm:text-[10px] text-text-secondary uppercase tracking-wider block">Experience</span>
                <span className="text-xs sm:text-sm font-bold text-white mt-0.5 block">{astro.experienceYears}+ Years</span>
              </div>
              <div className="p-2.5 sm:p-3 bg-surface-elevated rounded-2xl border border-white/5 text-center">
                <span className="text-[9px] sm:text-[10px] text-text-secondary uppercase tracking-wider block">Orders</span>
                <span className="text-xs sm:text-sm font-bold text-accent mt-0.5 block">{astro.ordersCompleted.toLocaleString()}+</span>
              </div>
              <div className="p-2.5 sm:p-3 bg-surface-elevated rounded-2xl border border-white/5 text-center">
                <span className="text-[9px] sm:text-[10px] text-text-secondary uppercase tracking-wider block">Honor</span>
                <span className="text-xs sm:text-sm font-bold text-white mt-0.5 block truncate">Gold Medalist</span>
              </div>
            </div>

            {/* About & Philosophy */}
            <div className="space-y-2">
              <h3 className="font-serif text-lg text-white">About & Spiritual Lineage</h3>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                {astro.bio}
              </p>
            </div>

            {/* Specialities */}
            <div className="space-y-2">
              <h3 className="font-serif text-lg text-white">Core Consultations Offered</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {astro.specialities.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs text-white/90 p-2.5 bg-surface-elevated rounded-xl border border-white/5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Action Panel */}
          <div className="lg:col-span-5 bg-surface-elevated/90 border border-primary/20 rounded-3xl p-6 sm:p-7 space-y-4">
            <h3 className="font-serif text-xl text-white">Book Your Session</h3>
            <p className="text-xs text-text-secondary">
              Connect instantly or schedule a confirmed appointment slot.
            </p>

            <div className="space-y-3">
              {/* Chat Button */}
              <button
                onClick={() => handleOpenBooking("chat")}
                className="w-full p-4 rounded-2xl bg-surface border border-white/10 hover:border-primary/50 transition-all flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-primary transition-colors">
                      Live Chat Session
                    </h4>
                    <span className="text-[11px] text-text-secondary">Real-time messaging & Kundli analysis</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">Free</span>
                  <span className="block text-[10px] text-primary mt-1">Chat Now →</span>
                </div>
              </button>

              {/* Call Button */}
              <button
                onClick={() => handleOpenBooking("audio")}
                className="w-full p-4 rounded-2xl bg-surface border border-white/10 hover:border-primary/50 transition-all flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-primary transition-colors">
                      Audio Voice Call
                    </h4>
                    <span className="text-[11px] text-text-secondary">Direct 1-on-1 private voice line</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">Free</span>
                  <span className="block text-[10px] text-primary mt-1">Call Now →</span>
                </div>
              </button>
            </div>

            <div className="pt-2 border-t border-white/10">
              <button
                onClick={() => handleOpenBooking("chat")}
                className="w-full py-3 bg-surface hover:bg-surface-elevated border border-white/10 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-accent" />
                <span>Schedule for Later Date & Time</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Verified Client Reviews */}
      <div className="space-y-4">
        <h3 className="font-serif text-2xl text-white">Client Reviews & Experiences</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {clientReviews.map((rev, idx) => (
            <div key={idx} className="p-5 bg-surface/80 rounded-2xl border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">{rev.name}</h4>
                  <span className="text-[10px] text-text-secondary">{rev.city} • {rev.date}</span>
                </div>
                <div className="flex gap-0.5 text-accent">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-accent" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">{rev.comment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        astrologer={astro}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultMode={bookingMode}
      />
    </div>
  );
}
