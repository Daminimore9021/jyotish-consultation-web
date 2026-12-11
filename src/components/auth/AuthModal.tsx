"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Sun,
  Lock,
  Mail,
  Phone,
  User as UserIcon,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  KeyRound,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function AuthModal() {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalInitialTab,
    login,
    quickDemoLogin,
    register,
    resetPassword,
  } = useAuth();

  const [mode, setMode] = useState<"login" | "register" | "forgot" | "reset" | "register-success">(
    authModalInitialTab
  );

  // Login fields
  const [loginId, setLoginId] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showLoginPwd, setShowLoginPwd] = useState(false);

  // Registration fields
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showRegPwd, setShowRegPwd] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);

  // Forgot / Reset password fields
  const [resetEmail, setResetEmail] = useState("");
  const [resetLinkSent, setResetLinkSent] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setMode(authModalInitialTab);
    setErrorMsg("");
    setResetLinkSent(false);
  }, [authModalInitialTab, isAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { label: "", color: "", width: "0%" };
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    if (score <= 1) return { label: "Weak", color: "bg-[#d94b3d]", width: "30%" };
    if (score <= 3) return { label: "Medium", color: "bg-[#c97812]", width: "65%" };
    return { label: "Strong", color: "bg-[#2cb459]", width: "100%" };
  };

  const strength = getPasswordStrength(regPassword);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!loginId.trim() || !loginPassword) {
      setErrorMsg("Please enter your registered mobile/email and password.");
      return;
    }
    const res = login(loginId, loginPassword, rememberMe);
    if (!res.ok) {
      setErrorMsg(res.error || "Unable to sign in.");
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!name.trim()) return setErrorMsg("Full name is required.");
    if (phone.replace(/\D/g, "").length < 10) {
      return setErrorMsg("Please enter a valid 10-digit mobile number.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return setErrorMsg("Please enter a valid email address.");
    }
    if (regPassword.length < 8) {
      return setErrorMsg("Password must be at least 8 characters long.");
    }
    if (regPassword !== confirmPassword) {
      return setErrorMsg("Passwords do not match.");
    }
    if (!acceptTerms || !acceptPrivacy) {
      return setErrorMsg("Please accept both Terms & Conditions and Privacy Policy.");
    }

    const res = register({ name, phone, email, password: regPassword });
    if (!res.ok) {
      setErrorMsg(res.error || "Registration failed.");
      return;
    }
    setMode("register-success");
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail)) {
      return setErrorMsg("Please enter your registered email address.");
    }
    setResetLinkSent(true);
  };

  const handleResetPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (newPassword.length < 8) {
      return setErrorMsg("New password must be at least 8 characters long.");
    }
    if (newPassword !== confirmNewPassword) {
      return setErrorMsg("Passwords do not match.");
    }
    const res = resetPassword(resetEmail, newPassword);
    if (!res.ok) {
      return setErrorMsg(res.error || "Could not reset password.");
    }
    setLoginId(resetEmail);
    setLoginPassword("");
    setMode("login");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAuthModal}
          className="fixed inset-0 bg-[#1a1208]/45 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          className="relative w-full max-w-md bg-[var(--card)] border border-[var(--line)] rounded-2xl p-6 sm:p-8 shadow-xl text-[var(--ink)] overflow-y-auto max-h-[92vh] z-10"
        >
          <button
            onClick={closeAuthModal}
            aria-label="Close modal"
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[var(--surface-alt)] hover:bg-[#f7ee7a] text-[var(--ink)] hover:text-[#1a1208] transition-colors flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="text-center mb-6 pr-6 pl-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--surface-alt)] border border-[var(--line)] mb-3">
              <Sun className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
              <span className="font-utility text-[12px] font-medium tracking-wide uppercase text-[var(--ink)]">
                Jai Satyguru Jyotish · Vedic Guidance
              </span>
            </div>

            <h3 className="text-[26px] leading-[32px] font-semibold text-[var(--ink)]">
              {mode === "login" && "Welcome Back"}
              {mode === "register" && "Create Your Account"}
              {mode === "forgot" && "Forgot Password"}
              {mode === "reset" && "Set New Password"}
              {mode === "register-success" && "Registration Complete"}
            </h3>

            <p className="text-[14px] text-[var(--ink-muted)] mt-1.5">
              {mode === "login" && "Sign in with your mobile or email and password — no OTP required."}
              {mode === "register" && "Register directly with a secure password for private consultations."}
              {mode === "forgot" && "Enter your registered email to receive a password reset link."}
              {mode === "reset" && `Choose a new password for ${resetEmail}.`}
              {mode === "register-success" && "Your account is active and ready for one-to-one consultations."}
            </p>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-[#d94b3d]/10 border border-[#d94b3d]/30 text-[#d94b3d] text-[13px] font-medium flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Tab Switcher for Login / Register */}
          {(mode === "login" || mode === "register") && (
            <div className="grid grid-cols-2 p-1 bg-[var(--surface-alt)] rounded-full border border-[var(--line)] mb-6">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setErrorMsg("");
                }}
                className={`h-10 text-[14px] font-semibold rounded-full transition-all cursor-pointer ${
                  mode === "login" ? "bg-[#f7ee7a] text-[#1a1208] shadow-sm" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setErrorMsg("");
                }}
                className={`h-10 text-[14px] font-semibold rounded-full transition-all cursor-pointer ${
                  mode === "register" ? "bg-[#f7ee7a] text-[#1a1208] shadow-sm" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                Register
              </button>
            </div>
          )}

          {/* LOGIN FORM */}
          {mode === "login" && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1.5">
                  Mobile Number or Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    placeholder="akshay@example.com or +91 98765 43210"
                    className="w-full h-11 pl-10 pr-4 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:border-[#c97812] focus:ring-2 focus:ring-[#f7ee7a]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showLoginPwd ? "text" : "password"}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full h-11 pl-10 pr-10 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:border-[#c97812] focus:ring-2 focus:ring-[#f7ee7a]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPwd(!showLoginPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showLoginPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-[13px]">
                <label className="inline-flex items-center gap-2 text-[var(--ink-muted)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-[var(--line)] accent-[#c97812]"
                  />
                  <span>Remember session</span>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg("");
                    setMode("forgot");
                  }}
                  className="font-semibold text-[var(--accent-saffron)] hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>

              <button type="submit" className="btn-primary w-full">
                <span>Log In</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="pt-4 border-t border-[var(--line)]">
                <button
                  type="button"
                  onClick={quickDemoLogin}
                  className="btn-secondary w-full !h-11 !min-h-[44px] !text-[13px]"
                >
                  Demo Login as Akshay Sharma
                </button>
              </div>
            </form>
          )}

          {/* REGISTRATION FORM */}
          {mode === "register" && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div>
                <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Full Name</label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="w-full h-11 pl-10 pr-4 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] focus:outline-none focus:border-[#c97812] focus:ring-2 focus:ring-[#f7ee7a]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Mobile Number</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full h-11 pl-10 pr-3 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] focus:outline-none focus:border-[#c97812] focus:ring-2 focus:ring-[#f7ee7a]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 pl-10 pr-3 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] focus:outline-none focus:border-[#c97812] focus:ring-2 focus:ring-[#f7ee7a]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showRegPwd ? "text" : "password"}
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full h-11 pl-10 pr-10 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] focus:outline-none focus:border-[#c97812] focus:ring-2 focus:ring-[#f7ee7a]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPwd(!showRegPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] cursor-pointer"
                    aria-label="Toggle registration password visibility"
                  >
                    {showRegPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {regPassword && (
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full bg-[var(--surface-alt)] overflow-hidden">
                      <div className={`h-full ${strength.color} transition-all`} style={{ width: strength.width }} />
                    </div>
                    <span className="text-[11px] font-semibold text-[var(--ink-muted)]">{strength.label}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full h-11 pl-10 pr-4 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] focus:outline-none focus:border-[#c97812] focus:ring-2 focus:ring-[#f7ee7a]"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-1 text-[13px] text-[var(--ink-muted)]">
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="mt-0.5 accent-[#c97812]"
                  />
                  <span>
                    I accept the{" "}
                    <Link href="/terms" onClick={closeAuthModal} className="text-[var(--ink)] font-semibold underline">
                      Terms &amp; Conditions
                    </Link>
                  </span>
                </label>

                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptPrivacy}
                    onChange={(e) => setAcceptPrivacy(e.target.checked)}
                    className="mt-0.5 accent-[#c97812]"
                  />
                  <span>
                    I accept the{" "}
                    <Link href="/privacy" onClick={closeAuthModal} className="text-[var(--ink)] font-semibold underline">
                      Privacy Policy
                    </Link>
                  </span>
                </label>
              </div>

              <button type="submit" className="btn-primary w-full mt-2">
                <span>Create Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* FORGOT PASSWORD */}
          {mode === "forgot" && (
            <div className="space-y-4">
              {resetLinkSent ? (
                <div className="p-5 rounded-2xl bg-[var(--surface-alt)] border border-[var(--line)] text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#2cb459] mx-auto" />
                  <h4 className="font-semibold text-[16px] text-[var(--ink)]">Reset Link Sent</h4>
                  <p className="text-[13px] text-[var(--ink-muted)]">
                    A time-limited password reset link has been sent to <strong>{resetEmail}</strong> (no OTP needed).
                  </p>
                  <button
                    type="button"
                    onClick={() => setMode("reset")}
                    className="btn-primary w-full !h-11 !min-h-[44px]"
                  >
                    <KeyRound className="w-4 h-4" />
                    <span>Open Password Reset Form</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleForgotSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1.5">
                      Registered Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      placeholder="akshay@example.com"
                      className="w-full h-11 px-4 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] focus:outline-none focus:border-[#c97812] focus:ring-2 focus:ring-[#f7ee7a]"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full">
                    Send Reset Link
                  </button>
                </form>
              )}

              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setErrorMsg("");
                }}
                className="w-full text-center text-[13px] font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                Back to Log In
              </button>
            </div>
          )}

          {/* RESET PASSWORD */}
          {mode === "reset" && (
            <form onSubmit={handleResetPasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1.5">New Password</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full h-11 px-4 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] focus:outline-none focus:border-[#c97812] focus:ring-2 focus:ring-[#f7ee7a]"
                />
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1.5">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  required
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full h-11 px-4 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] focus:outline-none focus:border-[#c97812] focus:ring-2 focus:ring-[#f7ee7a]"
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                Save Password &amp; Return to Login
              </button>
            </form>
          )}

          {/* REGISTRATION SUCCESS */}
          {mode === "register-success" && (
            <div className="py-4 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#2cb459]/15 text-[#2cb459] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <p className="text-[14px] text-[var(--ink-muted)]">
                Welcome, <strong className="text-[var(--ink)]">{name}</strong>! You can now start a private chat or audio
                call with Vinod Kumar Joshi anytime during consultation hours.
              </p>
              <button type="button" onClick={closeAuthModal} className="btn-primary w-full">
                Continue to Home
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
