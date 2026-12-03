"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, MessageSquare, Phone, Sun, Compass, User, CheckCircle2, ArrowRight, XCircle, AlertCircle } from "lucide-react";
import { useAuth, BookingItem } from "@/context/AuthContext";

export default function BookingsPage() {
  const { bookings, updateBookingStatus, addMoneyToWallet, user, openAuthModal } = useAuth();
  const [filter, setFilter] = useState<"All" | "Upcoming" | "Completed" | "Cancelled">("All");

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <Calendar className="w-12 h-12 text-primary mb-4" />
        <h2 className="font-serif text-3xl text-white mb-2">Sign in to view your Bookings</h2>
        <p className="text-text-secondary text-sm max-w-md mb-6">
          Access all your upcoming and past astrologer consultations, chat records, and notes.
        </p>
        <button
          onClick={() => openAuthModal("login")}
          className="h-11 px-8 inline-flex items-center justify-center bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl text-sm shadow-lg shadow-primary/20 hover:opacity-95 transition-all"
        >
          Log In Now
        </button>
      </div>
    );
  }

  const filteredBookings = bookings.filter((b) => {
    if (filter === "All") return true;
    return b.status === filter;
  });

  const handleCancelBooking = (booking: BookingItem) => {
    if (confirm("Are you sure you want to cancel this consultation?")) {
      updateBookingStatus(booking.id, "Cancelled");
    }
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">
              Consultation History
            </span>
          </div>
          <h1 className="font-serif text-3xl text-white mt-1">My Appointments & Sessions</h1>
        </div>

        <Link
          href="/astrologers"
          className="h-10 px-5 bg-gradient-to-r from-primary to-accent text-white rounded-xl text-xs font-semibold shadow-md shadow-primary/20 hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-1.5 self-start sm:self-auto"
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Book New Astrologer</span>
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {(["All", "Upcoming", "Completed", "Cancelled"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`h-9 px-4 inline-flex items-center justify-center rounded-xl text-xs font-semibold transition-colors border ${
              filter === tab
                ? "bg-primary text-white border-primary shadow"
                : "bg-surface text-text-secondary border-white/10 hover:border-white/20 hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <div className="p-12 text-center bg-surface/60 rounded-3xl border border-white/10 space-y-4">
          <Calendar className="w-10 h-10 text-text-secondary/50 mx-auto" />
          <h3 className="text-lg font-serif text-white">No consultations found</h3>
          <p className="text-xs text-text-secondary max-w-sm mx-auto">
            You don&apos;t have any {filter !== "All" ? filter.toLowerCase() : ""} sessions right now. Connect with an expert
            astrologer anytime 24/7.
          </p>
          <Link
            href="/astrologers"
            className="inline-flex items-center gap-1.5 text-xs text-accent font-semibold hover:underline"
          >
            <span>Browse Available Astrologers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((b) => {
            const isJoinable = b.status === "Upcoming" || b.status === "Active";

            return (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-surface/90 border border-primary/20 rounded-3xl backdrop-blur-xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl overflow-hidden border border-primary/40 flex items-center justify-center text-primary shrink-0 bg-primary/10">
                    {b.astrologer.avatar ? (
                      <img src={b.astrologer.avatar} alt={b.astrologer.name} className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-6 h-6 text-accent" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-serif text-lg font-bold text-white">{b.astrologer.name}</h3>
                      <span className="text-[10px] bg-primary/20 text-accent px-2 py-0.5 rounded-full font-bold">
                        {b.id}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          b.status === "Upcoming"
                            ? "bg-blue-500/20 text-blue-300 border-blue-500/30"
                            : b.status === "Active"
                            ? "bg-green-500/20 text-green-300 border-green-500/30 animate-pulse"
                            : b.status === "Completed"
                            ? "bg-white/10 text-white/70 border-white/10"
                            : "bg-red-500/20 text-red-300 border-red-500/30"
                        }`}
                      >
                        {b.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-text-secondary">
                      <span className="flex items-center gap-1 text-white font-medium capitalize">
                        {b.type === "chat" ? (
                          <MessageSquare className="w-3.5 h-3.5 text-primary" />
                        ) : (
                          <Phone className="w-3.5 h-3.5 text-primary" />
                        )}
                        {b.type === "chat" ? "Chat Session" : "Audio Call Session"}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-accent" />
                        {b.scheduledDate} ({b.scheduledTime})
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-accent" />
                        {b.durationMinutes} mins
                      </span>
                    </div>

                    {b.kundliName && (
                      <p className="text-[11px] text-text-secondary/80 mt-1">
                        Attached Kundli: <strong className="text-white/90">{b.kundliName}</strong>
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Action buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-white/5">
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:mr-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      Free Consultation
                    </span>
                  </div>

                  {isJoinable && (
                    <Link
                      href={`/consultation/${b.id}?type=${b.type}`}
                      className="h-10 px-5 inline-flex items-center justify-center bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-xl text-xs shadow-md shadow-primary/20 hover:opacity-95 transition-opacity gap-1.5"
                    >
                      <span>Join Room Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  {b.status === "Upcoming" && (
                    <button
                      type="button"
                      onClick={() => handleCancelBooking(b)}
                      className="h-10 px-4 inline-flex items-center justify-center bg-surface hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl text-xs transition-colors"
                    >
                      Cancel Appointment
                    </button>
                  )}

                  {b.status === "Completed" && (
                    <Link
                      href={`/consultation/${b.id}?type=${b.type}`}
                      className="h-10 px-4 inline-flex items-center justify-center bg-surface hover:bg-surface-elevated text-white border border-white/10 rounded-xl text-xs transition-colors gap-1"
                    >
                      View Notes & Remedies
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
