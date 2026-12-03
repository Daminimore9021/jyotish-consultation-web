"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sun, Zap, Phone, Mail, User as UserIcon, CheckCircle2, ArrowRight } from "lucide-react";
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
          className="relative w-full max-w-md bg-white border border-slate-200 rounded-3xl p-5 sm:p-8 shadow-2xl text-slate-900 overflow-y-auto max-h-[92vh] z-10"
        >
          {/* Close button */}
          <button
            onClick={closeAuthModal}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-300 bg-amber-50 mb-3">
              <Sun className="w-3.5 h-3.5 text-amber-600" />
              <span className="text-[11px] font-bold tracking-widest uppercase text-amber-800">
                Jai Satyguru Jyotish
              </span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-slate-900 font-bold">
              {step === "otp" ? "Verify OTP" : activeTab === "login" ? "Welcome Back" : "Begin Your Celestial Journey"}
            </h3>
            <p className="text-xs text-slate-600 mt-1">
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
              <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl border border-slate-200 mb-6">
                <button
                  type="button"
                  onClick={() => setActiveTab("login")}
                  className={`h-10 text-xs font-bold rounded-lg transition-all flex items-center justify-center ${
                    activeTab === "login"
                      ? "bg-amber-400 text-slate-950 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("register")}
                  className={`h-10 text-xs font-bold rounded-lg transition-all flex items-center justify-center ${
                    activeTab === "register"
                      ? "bg-amber-400 text-slate-950 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {activeTab === "login" ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-600 mb-2 font-semibold">
                      Mobile Number or Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Phone className="w-4 h-4 text-amber-600" />
                      </div>
                      <input
                        type="text"
                        required
                        value={phoneOrEmail}
                        onChange={(e) => setPhoneOrEmail(e.target.value)}
                        placeholder="+91 98765 43210 or your@email.com"
                        className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:border-amber-400 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-sm shadow-md active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                  >
                    <span>Get OTP</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSendOtp} className="space-y-3.5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-600 mb-1.5 font-semibold">
                      Full Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <UserIcon className="w-4 h-4 text-amber-600" />
                      </div>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Priya Sharma"
                        className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:border-amber-400 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-600 mb-1.5 font-semibold">
                      Mobile Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Phone className="w-4 h-4 text-amber-600" />
                      </div>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:border-amber-400 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-600 mb-1.5 font-semibold">
                      Email Address (Optional)
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Mail className="w-4 h-4 text-amber-600" />
                      </div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:border-amber-400 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 mt-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-sm shadow-md active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                  >
                    <span>Create Free Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              {/* Quick 1-click test button */}
              <div className="mt-5 pt-4 border-t border-slate-200 text-center">
                <button
                  type="button"
                  onClick={handleQuickDemoLogin}
                  className="w-full h-11 px-4 bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-600" />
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
                    className="w-12 h-14 text-center text-xl font-bold bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-amber-400 focus:bg-white focus:ring-1 focus:ring-amber-400"
                  />
                ))}
              </div>

              <div className="text-center text-xs text-slate-600">
                {otpTimer > 0 ? (
                  <span>Resend OTP in <strong className="text-amber-600">{otpTimer}s</strong></span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setOtpTimer(30)}
                    className="text-amber-600 hover:underline font-semibold"
                  >
                    Resend OTP Now
                  </button>
                )}
              </div>

              <div className="space-y-3">
                <button
                  type="submit"
                  className="w-full h-12 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-sm shadow-md active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verify & Proceed</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStep("input")}
                  className="w-full h-9 inline-flex items-center justify-center text-xs text-slate-500 hover:text-slate-800 transition-colors"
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
