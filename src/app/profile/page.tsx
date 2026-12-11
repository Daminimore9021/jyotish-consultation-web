"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  User as UserIcon,
  Calendar,
  Lock,
  Bell,
  Globe,
  CheckCircle2,
  AlertCircle,
  LogOut,
  Trash2,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage, LANGUAGE_OPTIONS } from "@/context/LanguageContext";

export default function ProfileSettingsPage() {
  const {
    user,
    openAuthModal,
    updateProfile,
    changePassword,
    logout,
    requestAccountDeletion,
  } = useAuth();
  const { language, setLanguage } = useLanguage();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState<"male" | "female" | "other">("male");

  const [dob, setDob] = useState("");
  const [tob, setTob] = useState("");
  const [pob, setPob] = useState("");
  const [country, setCountry] = useState("India");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const [savedNotice, setSavedNotice] = useState("");
  const [pwdError, setPwdError] = useState("");
  const [pwdSuccess, setPwdSuccess] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPhone(user.phone || "");
      setEmail(user.email || "");
      setGender(user.gender || "male");
      setDob(user.dob || "");
      setTob(user.tob || "");
      setPob(user.pob || "");
      setCountry(user.country || "India");
    }
  }, [user]);

  if (!user) {
    return (
      <main className="flex-1 bg-[var(--surface-alt)] min-h-[70vh] flex items-center justify-center p-6">
        <div className="astro-card max-w-md w-full text-center space-y-4">
          <div className="icon-chip mx-auto">
            <UserIcon className="w-6 h-6" />
          </div>
          <h1 className="text-[26px] font-medium text-[var(--ink)]">Profile &amp; Settings</h1>
          <p className="text-[14px] text-[var(--ink-muted)]">
            Log in with your password to manage personal info, birth details, notifications, and security settings.
          </p>
          <button type="button" onClick={() => openAuthModal("login")} className="btn-primary w-full">
            Log In
          </button>
        </div>
      </main>
    );
  }

  const handleSavePersonalAndBirth = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, phone, email, gender, dob, tob, pob, country });
    setSavedNotice("Personal and birth details updated.");
    setTimeout(() => setSavedNotice(""), 3000);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setPwdError("");
    setPwdSuccess("");
    if (newPassword.length < 8) {
      return setPwdError("New password must be at least 8 characters.");
    }
    if (newPassword !== confirmNewPassword) {
      return setPwdError("New passwords do not match.");
    }
    const res = changePassword(currentPassword, newPassword);
    if (!res.ok) {
      return setPwdError(res.error || "Password update failed.");
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmNewPassword("");
    setPwdSuccess("Password changed successfully.");
  };

  const togglePref = (key: keyof typeof user.notificationPrefs) => {
    updateProfile({
      notificationPrefs: {
        ...user.notificationPrefs,
        [key]: !user.notificationPrefs[key],
      },
    });
  };

  return (
    <main className="flex-1 bg-[var(--surface-alt)] py-12 px-4 sm:px-6 lg:px-10">
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <span className="font-utility text-[13px] font-medium uppercase tracking-wider text-[var(--accent-saffron)]">
            Account &amp; Preferences
          </span>
          <h1 className="text-[34px] leading-[41px] font-medium text-[var(--ink)] mt-1">
            Profile, Birth Details &amp; Settings
          </h1>
        </div>

        {savedNotice && (
          <div className="p-4 rounded-2xl bg-[#2cb459]/10 border border-[#2cb459]/30 text-[#2cb459] text-[14px] font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{savedNotice}</span>
          </div>
        )}

        <form onSubmit={handleSavePersonalAndBirth} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Info */}
          <div className="astro-card space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[var(--line)]">
              <div className="icon-chip">
                <UserIcon className="w-4 h-4" />
              </div>
              <h2 className="text-[20px] font-medium text-[var(--ink)]">Personal Information</h2>
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Mobile Number</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Gender (Optional)</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as "male" | "female" | "other")}
                className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Birth Details */}
          <div className="astro-card space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[var(--line)]">
              <div className="icon-chip">
                <Calendar className="w-4 h-4" />
              </div>
              <h2 className="text-[20px] font-medium text-[var(--ink)]">Birth Details for Consultation</h2>
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Date of Birth</label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Time of Birth</label>
              <input
                type="time"
                value={tob}
                onChange={(e) => setTob(e.target.value)}
                className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Birth City / Place</label>
              <input
                type="text"
                value={pob}
                onChange={(e) => setPob(e.target.value)}
                placeholder="e.g. New Delhi, Delhi"
                className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Country</label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="India"
                className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
              />
            </div>
          </div>

          <div className="lg:col-span-2 flex justify-end">
            <button type="submit" className="btn-primary w-full sm:w-auto justify-center">
              Save Profile &amp; Birth Details
            </button>
          </div>
        </form>

        {/* Password Change + Notification & Language Preferences */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form onSubmit={handlePasswordChange} className="astro-card space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[var(--line)]">
              <div className="icon-chip">
                <Lock className="w-4 h-4" />
              </div>
              <h2 className="text-[20px] font-medium text-[var(--ink)]">Change Password</h2>
            </div>

            {pwdError && (
              <div className="p-3 rounded-xl bg-[#d94b3d]/10 text-[#d94b3d] text-[13px] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{pwdError}</span>
              </div>
            )}
            {pwdSuccess && (
              <div className="p-3 rounded-xl bg-[#2cb459]/10 text-[#2cb459] text-[13px] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{pwdSuccess}</span>
              </div>
            )}

            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Current password"
              className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
            />
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password (min 8 chars)"
              className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
            />
            <input
              type="password"
              required
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              placeholder="Confirm new password"
              className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
            />
            <button type="submit" className="btn-secondary !min-h-[44px] !py-2 w-full sm:w-auto justify-center">
              Update Password
            </button>
          </form>

          <div className="astro-card space-y-5">
            <div className="flex items-center gap-3 pb-3 border-b border-[var(--line)]">
              <div className="icon-chip">
                <Bell className="w-4 h-4" />
              </div>
              <h2 className="text-[20px] font-medium text-[var(--ink)]">Notifications &amp; Language</h2>
            </div>

            <div className="space-y-3 text-[14px]">
              {(
                [
                  { key: "chatAlerts", label: "Chat session & message alerts" },
                  { key: "audioCallAlerts", label: "Audio call status alerts" },
                  { key: "announcements", label: "Availability & general announcements" },
                ] as const
              ).map((pref) => (
                <label key={pref.key} className="flex items-center justify-between cursor-pointer">
                  <span className="text-[var(--ink)]">{pref.label}</span>
                  <input
                    type="checkbox"
                    checked={user.notificationPrefs[pref.key]}
                    onChange={() => togglePref(pref.key)}
                    className="w-4 h-4 accent-[#c97812]"
                  />
                </label>
              ))}
            </div>

            <div className="pt-3 border-t border-[var(--line)] flex items-center justify-between">
              <span className="text-[14px] font-medium text-[var(--ink)] flex items-center gap-2">
                <Globe className="w-4 h-4 text-[var(--accent-saffron)]" />
                App Language
              </span>
              <div className="inline-flex p-1 bg-[var(--surface-alt)] rounded-full border border-[var(--line)]">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    className={`px-3.5 py-1 rounded-full text-[12px] font-semibold cursor-pointer ${
                      language === opt.code ? "bg-[#f7ee7a] text-[#1a1208]" : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {opt.nativeLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--line)] flex flex-wrap gap-3">
              <Link href="/terms" className="text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink)] underline">
                Terms &amp; Conditions
              </Link>
              <Link href="/privacy" className="text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink)] underline">
                Privacy Policy
              </Link>
              <Link href="/contact-us" className="text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink)] underline">
                Help &amp; Support
              </Link>
            </div>
          </div>
        </div>

        {/* Account Actions */}
        <div className="astro-card !p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={logout}
            className="btn-secondary !min-h-[44px] !py-2 !px-6"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (confirm("Submit a request to delete your account and personal records?")) {
                requestAccountDeletion();
              }
            }}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#d94b3d] hover:underline cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Request Account Deletion</span>
          </button>
        </div>
      </div>
    </main>
  );
}
