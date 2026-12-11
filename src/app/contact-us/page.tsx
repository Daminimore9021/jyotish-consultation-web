"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, Mail, HelpCircle, CheckCircle2, Paperclip, Send } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import { useAuth } from "@/context/AuthContext";

export default function ContactUsPage() {
  const { user, supportTickets, submitSupportTicket } = useAuth();
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    category: "Consultation Assistance",
    description: "",
    attachmentName: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ticket = submitSupportTicket({
      name: formData.name || user?.name || "Seeker",
      email: formData.email || user?.email || "user@example.com",
      phone: formData.phone || user?.phone || "",
      category: formData.category,
      description: formData.description,
      attachmentName: formData.attachmentName || undefined,
    });
    setSubmittedId(ticket.id);
    setFormData((prev) => ({ ...prev, description: "", attachmentName: "" }));
  };

  return (
    <main className="flex-1 bg-[var(--surface-alt)] pb-20">
      <PageHero
        title="Help & Support"
        subtitle="Need assistance with Chat or Audio consultations, birth details, or account access? Reach our support team directly."
        badge="Support Center"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-12 space-y-12">
        {/* Support Contact Channels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="astro-card text-center space-y-3">
            <div className="icon-chip mx-auto">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="text-[20px] font-medium text-[var(--ink)]">Support Email</h3>
            <p className="text-[14px] text-[var(--ink-muted)]">Typical response within 2 hours</p>
            <p className="text-[14px] font-semibold text-[var(--accent-saffron)]">
              support@jaisatygurujyotish.com
            </p>
          </div>

          <div className="astro-card text-center space-y-3">
            <div className="icon-chip mx-auto">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="text-[20px] font-medium text-[var(--ink)]">Support Helpline</h3>
            <p className="text-[14px] text-[var(--ink-muted)]">Mon – Sun · 09:00 AM – 09:00 PM IST</p>
            <p className="text-[14px] font-semibold text-[var(--ink)]">+91-9876-543-210</p>
          </div>

          <div className="astro-card text-center space-y-3">
            <div className="icon-chip mx-auto">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h3 className="text-[20px] font-medium text-[var(--ink)]">FAQs &amp; Policies</h3>
            <p className="text-[14px] text-[var(--ink-muted)]">Answers on single-astrologer consultations</p>
            <div className="flex justify-center gap-3 text-[13px] font-semibold text-[var(--accent-saffron)]">
              <Link href="/faq" className="hover:underline">FAQs</Link>
              <span>·</span>
              <Link href="/terms" className="hover:underline">Terms</Link>
              <span>·</span>
              <Link href="/privacy" className="hover:underline">Privacy</Link>
            </div>
          </div>
        </div>

        {/* Support Request Form & Ticket Status */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 astro-card">
            {submittedId ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#2cb459] mx-auto" />
                <h3 className="text-[23px] font-medium text-[var(--ink)]">
                  Support Request Submitted ({submittedId})
                </h3>
                <p className="text-[14px] text-[var(--ink-muted)] max-w-md mx-auto">
                  Our support team has logged your request and will reply shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedId(null)}
                  className="btn-primary !min-h-[44px] !py-2"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="pb-2 border-b border-[var(--line)]">
                  <h2 className="text-[23px] font-medium text-[var(--ink)]">Submit a Support Request</h2>
                  <p className="text-[14px] text-[var(--ink-muted)] mt-1">
                    Select an issue category and describe how we can assist.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Akshay Sharma"
                      className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Issue Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
                    >
                      <option value="Consultation Assistance">Consultation Assistance</option>
                      <option value="Audio Call Connection">Audio Call Connection</option>
                      <option value="Birth Details Correction">Birth Details Correction</option>
                      <option value="Account & Password Help">Account &amp; Password Help</option>
                      <option value="General Feedback">General Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">
                      Optional Attachment
                    </label>
                    <label className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--surface-alt)]/60 text-[13px] text-[var(--ink-muted)] flex items-center gap-2 cursor-pointer truncate">
                      <Paperclip className="w-4 h-4 text-[var(--accent-saffron)] shrink-0" />
                      <span className="truncate">
                        {formData.attachmentName || "Attach screenshot (optional)"}
                      </span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            attachmentName: e.target.files?.[0]?.name || "",
                          })
                        }
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Description</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe your question or issue clearly..."
                    className="w-full p-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
                  />
                </div>

                <button type="submit" className="btn-primary w-full">
                  <Send className="w-4 h-4" />
                  <span>Send Support Request</span>
                </button>
              </form>
            )}
          </div>

          {/* Submitted Ticket History */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-[20px] font-medium text-[var(--ink)]">Recent Support Requests</h3>
            {supportTickets.map((t) => (
              <div key={t.id} className="astro-card !p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-utility font-semibold text-[var(--ink-muted)]">
                    {t.id} · {t.createdAt}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[12px] font-semibold ${
                      t.status === "Resolved"
                        ? "bg-[#2cb459]/10 text-[#2cb459]"
                        : "bg-[#f7ee7a] text-[#1a1208]"
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
                <div className="text-[15px] font-semibold text-[var(--ink)]">{t.category}</div>
                <p className="text-[13px] text-[var(--ink-muted)]">{t.description}</p>
                {t.adminReply && (
                  <div className="p-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--line)] text-[13px] text-[var(--ink)]">
                    <strong>Support Reply:</strong> {t.adminReply}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
