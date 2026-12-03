"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageSquare, CheckCircle2, Send } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

export default function ContactUsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="flex-1 min-h-screen bg-slate-50 text-slate-900 pb-20">
      <PageHero
        title="Contact & Customer Support"
        subtitle="Need help with a consultation, wallet recharge, or have questions for Vinod Kumar Joshi? Our support team is here 24×7."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
        
        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 mx-auto flex items-center justify-center">
              <Phone className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-lg font-bold text-slate-900">24x7 Helpline</h4>
            <p className="text-xs text-slate-500">Call us anytime for live help</p>
            <p className="text-sm font-bold text-amber-700">+91-9876-543-210</p>
          </div>

          <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
              <Mail className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-lg font-bold text-slate-900">Email Support</h4>
            <p className="text-xs text-slate-500">Fast resolution within 2 hours</p>
            <a href="mailto:support@jaisatygurujyotish.com" className="text-sm font-bold text-emerald-700 hover:underline">
              support@jaisatygurujyotish.com
            </a>
          </div>

          <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 mx-auto flex items-center justify-center">
              <MapPin className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-lg font-bold text-slate-900">Spiritual Center</h4>
            <p className="text-xs text-slate-500">Vedic Consultation Kendra</p>
            <p className="text-xs font-semibold text-slate-800">Assi Ghat, Varanasi & Connaught Place, New Delhi</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-md max-w-3xl mx-auto">
          {submitted ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-slate-900">Thank you for reaching out!</h3>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                Your message has been received. Our support team will get in touch with you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="text-center mb-6">
                <h3 className="font-serif text-2xl font-bold text-slate-900">Send us a Message</h3>
                <p className="text-xs text-slate-500 mt-1">Fill out the form below and we will get back to you promptly.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-600 font-bold mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs focus:outline-none focus:border-amber-400 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-600 font-bold mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs focus:outline-none focus:border-amber-400 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-600 font-bold mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs focus:outline-none focus:border-amber-400 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-600 font-bold mb-1.5">
                    Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full h-11 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs focus:outline-none focus:border-amber-400 focus:bg-white transition-colors"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Consultation Booking">Consultation Booking</option>
                    <option value="Wallet / Payment Issue">Wallet / Payment Issue</option>
                    <option value="Astrologer Onboarding">Astrologer Onboarding</option>
                    <option value="Feedback">Feedback</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-600 font-bold mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we assist you today? Please share your question or booking details..."
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs focus:outline-none focus:border-amber-400 focus:bg-white transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Message</span>
              </button>
            </form>
          )}
        </div>

      </div>
    </main>
  );
}