"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Phone, Mail, User as UserIcon, CheckCircle2, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, authModalInitialTab, login, register } = useAuth();
  const [activeTab, setActiveTab] = useState<"login" | "register">(authModalInitialTab);
  const [step, setStep] = useState<"input" | "otp">("input");
  
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["1", "2", "3", "4"]);
  const [otpTimer, setOtpTimer] = useState(30);

  useEffect(() => {
    setActiveTab(authModalInitialTab);
    setStep("input");
  }, [authModalInitialTab, isAuthModalOpen]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === "otp" && otpTimer > 0) {
      interval = setInterval(() => setOtpTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, otpTimer]);

  if (!isAuthModalOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "login" && !phoneOrEmail) return;
    if (activeTab === "register" && (!name || !phone)) return;
    setStep("otp");
    setOtpTimer(30);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "login") {
      login(phoneOrEmail, "Astro User");
    } else {
      register(name, phone, email);
    }
  };

  const handleQuickDemoLogin = () => {
    login("+91 98765 43210", "Akshay Sharma");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAuthModal}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-surface-elevated/95 border border-primary/30 rounded-3xl p-5 sm:p-8 shadow-[0_0_50px_rgba(229,133,59,0.25)] text-foreground overflow-y-auto max-h-[92vh] z-10"
        >
          {/* Decorative cosmic glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-accent/20 rounded-full blur-3xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={closeAuthModal}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-[11px] font-semibold tracking-widest uppercase text-primary">
                Jai Satyguru Jyotish
              </span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-white">
              {step === "otp" ? "Verify OTP" : activeTab === "login" ? "Welcome Back" : "Begin Your Celestial Journey"}
            </h3>
            <p className="text-xs text-text-secondary mt-1">
              {step === "otp"
                ? `Enter the 4-digit code sent to ${activeTab === "login" ? phoneOrEmail : phone}`
                : activeTab === "login"
                ? "Log in to view your Kundli, consult astrologers & manage bookings"
                : "Create an account for personalized Kundli reports & 24x7 guidance"}
            </p>
          </div>

          {/* Step 1: Input form */}
          {step === "input" && (
            <>
              {/* Tab Selector */}
              <div className="grid grid-cols-2 p-1 bg-surface rounded-xl border border-white/10 mb-6">
                <button
                  type="button"
                  onClick={() => setActiveTab("login")}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                    activeTab === "login"
                      ? "bg-primary text-white shadow-lg shadow-primary/20"
                      : "text-text-secondary hover:text-white"
                  }`}
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("register")}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                    activeTab === "register"
                      ? "bg-primary text-white shadow-lg shadow-primary/20"
                      : "text-text-secondary hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {activeTab === "login" ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">
                      Mobile Number or Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-secondary">
                        <Phone className="w-4 h-4 text-primary/70" />
                      </div>
                      <input
                        type="text"
                        required
                        value={phoneOrEmail}
                        onChange={(e) => setPhoneOrEmail(e.target.value)}
                        placeholder="+91 98765 43210 or your@email.com"
                        className="w-full pl-10 pr-4 py-3 bg-surface/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-primary to-accent text-white font-medium rounded-xl text-sm shadow-[0_0_20px_rgba(229,133,59,0.3)] hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
                  >
                    <span>Get OTP</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSendOtp} className="space-y-3.5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-secondary">
                        <UserIcon className="w-4 h-4 text-primary/70" />
                      </div>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Priya Sharma"
                        className="w-full pl-10 pr-4 py-2.5 bg-surface/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">
                      Mobile Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-secondary">
                        <Phone className="w-4 h-4 text-primary/70" />
                      </div>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full pl-10 pr-4 py-2.5 bg-surface/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">
                      Email Address (Optional)
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-secondary">
                        <Mail className="w-4 h-4 text-primary/70" />
                      </div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full pl-10 pr-4 py-2.5 bg-surface/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3.5 bg-gradient-to-r from-primary to-accent text-white font-medium rounded-xl text-sm shadow-[0_0_20px_rgba(229,133,59,0.3)] hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
                  >
                    <span>Create Free Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              {/* Quick 1-click test button */}
              <div className="mt-5 pt-4 border-t border-white/10 text-center">
                <button
                  type="button"
                  onClick={handleQuickDemoLogin}
                  className="w-full py-2.5 px-4 bg-primary/10 hover:bg-primary/20 border border-primary/30 text-accent font-medium rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-accent" />
                  <span>1-Click Demo Login (Instant Access)</span>
                </button>
              </div>
            </>
          )}

          {/* Step 2: OTP Verification */}
          {step === "otp" && (
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div className="flex justify-center gap-3 my-4">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => {
                      const newOtp = [...otp];
                      newOtp[idx] = e.target.value.slice(-1);
                      setOtp(newOtp);
                    }}
                    className="w-12 h-14 text-center text-xl font-bold bg-surface border border-primary/40 rounded-xl text-accent focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-inner"
                  />
                ))}
              </div>

              <div className="text-center text-xs text-text-secondary">
                {otpTimer > 0 ? (
                  <span>Resend OTP in <strong className="text-primary">{otpTimer}s</strong></span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setOtpTimer(30)}
                    className="text-primary hover:underline font-semibold"
                  >
                    Resend OTP Now
                  </button>
                )}
              </div>

              <div className="space-y-3">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-primary to-accent text-white font-medium rounded-xl text-sm shadow-[0_0_20px_rgba(229,133,59,0.3)] hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verify & Proceed</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStep("input")}
                  className="w-full py-2 text-xs text-text-secondary hover:text-white transition-colors"
                >
                  Change Mobile / Email
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
