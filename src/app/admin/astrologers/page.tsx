"use client";

import React, { useState, useEffect } from "react";
import { ShieldCheck, Clock, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { AstrologerAvailability } from "@/data/astrologyData";

export default function SingleAstrologerAdminPage() {
  const { astrologer, updateAstrologer, setAstrologerAvailability, auditLogs } = useAuth();

  const [name, setName] = useState(astrologer.name);
  const [title, setTitle] = useState(astrologer.title);
  const [bio, setBio] = useState(astrologer.bio);
  const [experienceYears, setExperienceYears] = useState(astrologer.experienceYears.toString());
  const [languages, setLanguages] = useState(astrologer.languages.join(", "));
  const [skills, setSkills] = useState(astrologer.skills.join(", "));
  const [workingDays, setWorkingDays] = useState(astrologer.workingDays);
  const [workingHours, setWorkingHours] = useState(astrologer.workingHours);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    setName(astrologer.name);
    setTitle(astrologer.title);
    setBio(astrologer.bio);
    setExperienceYears(astrologer.experienceYears.toString());
    setLanguages(astrologer.languages.join(", "));
    setSkills(astrologer.skills.join(", "));
    setWorkingDays(astrologer.workingDays);
    setWorkingHours(astrologer.workingHours);
  }, [astrologer]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateAstrologer({
      name: name.trim(),
      title: title.trim(),
      bio: bio.trim(),
      experienceYears: Number(experienceYears) || 20,
      languages: languages
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      skills: skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      workingDays: workingDays.trim(),
      workingHours: workingHours.trim(),
    });
    setSavedMsg("Single astrologer profile & schedule updated.");
    setTimeout(() => setSavedMsg(""), 3000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-[28px] font-medium text-[var(--ink)]">Single Astrologer Profile Management</h1>
        <p className="text-[14px] text-[var(--ink-muted)]">
          Configure the sole active astrologer profile, working hours, and Chat/Audio availability. Multi-astrologer additions are intentionally disabled.
        </p>
      </div>

      {savedMsg && (
        <div className="p-4 rounded-2xl bg-[#2cb459]/10 border border-[#2cb459]/30 text-[#2cb459] text-[14px] font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{savedMsg}</span>
        </div>
      )}

      {/* Availability & Channel Controls */}
      <div className="astro-card !p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[var(--line)]">
          <div className="flex items-center gap-3">
            <img
              src={astrologer.avatar}
              alt={astrologer.name}
              className="w-14 h-14 rounded-2xl object-cover border border-[var(--line)]"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-[20px] font-medium text-[var(--ink)]">{astrologer.name}</h2>
                <ShieldCheck className="w-4 h-4 text-[#2cb459]" />
              </div>
              <p className="text-[13px] text-[var(--ink-muted)] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {astrologer.workingDays} · {astrologer.workingHours}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["online", "busy", "on-chat", "on-audio", "offline"] as AstrologerAvailability[]).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setAstrologerAvailability(st)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold capitalize border cursor-pointer ${
                  astrologer.availability === st
                    ? "bg-[#f7ee7a] border-[#c97812] text-[#1a1208]"
                    : "bg-[var(--surface-alt)] border-[var(--line)] text-[var(--ink-muted)]"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
          <label className="flex items-center justify-between p-4 rounded-xl bg-[var(--surface-alt)] border border-[var(--line)] cursor-pointer">
            <div>
              <div className="font-semibold text-[var(--ink)]">Enable Text Chat</div>
              <div className="text-[12px] text-[var(--ink-muted)]">Allow users to start 1-on-1 chat sessions</div>
            </div>
            <input
              type="checkbox"
              checked={astrologer.chatEnabled}
              onChange={(e) => updateAstrologer({ chatEnabled: e.target.checked })}
              className="w-4 h-4 accent-[#c97812]"
            />
          </label>

          <label className="flex items-center justify-between p-4 rounded-xl bg-[var(--surface-alt)] border border-[var(--line)] cursor-pointer">
            <div>
              <div className="font-semibold text-[var(--ink)]">Enable Audio Calls</div>
              <div className="text-[12px] text-[var(--ink-muted)]">Allow users to request 1-on-1 audio calls</div>
            </div>
            <input
              type="checkbox"
              checked={astrologer.audioEnabled}
              onChange={(e) => updateAstrologer({ audioEnabled: e.target.checked })}
              className="w-4 h-4 accent-[#c97812]"
            />
          </label>
        </div>
      </div>

      {/* Edit Single Profile Form */}
      <form onSubmit={handleSave} className="astro-card !p-6 space-y-4">
        <h3 className="text-[18px] font-medium text-[var(--ink)] pb-2 border-b border-[var(--line)]">
          Profile Details &amp; Schedule
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
            />
          </div>
          <div>
            <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
            />
          </div>
          <div>
            <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Experience (Years)</label>
            <input
              type="number"
              value={experienceYears}
              onChange={(e) => setExperienceYears(e.target.value)}
              className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
            />
          </div>
          <div>
            <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Languages (comma-separated)</label>
            <input
              type="text"
              value={languages}
              onChange={(e) => setLanguages(e.target.value)}
              className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
            />
          </div>
          <div>
            <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Working Days</label>
            <input
              type="text"
              value={workingDays}
              onChange={(e) => setWorkingDays(e.target.value)}
              className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
            />
          </div>
          <div>
            <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Working Hours</label>
            <input
              type="text"
              value={workingHours}
              onChange={(e) => setWorkingHours(e.target.value)}
              className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">
            Specializations (comma-separated)
          </label>
          <input
            type="text"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            className="w-full h-11 px-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
          />
        </div>

        <div>
          <label className="block text-[13px] font-semibold text-[var(--ink)] mb-1">Biography / Introduction</label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full p-4 rounded-xl border border-[var(--line)] bg-[var(--card)] text-[14px]"
          />
        </div>

        <button type="submit" className="btn-primary !min-h-[44px] !py-2">
          Save Astrologer Profile
        </button>
      </form>

      {/* Audit Log Preview */}
      <div className="astro-card !p-6 space-y-3">
        <h3 className="text-[18px] font-medium text-[var(--ink)]">Recent Astrologer Change Audit Log</h3>
        <div className="space-y-2 text-[13px]">
          {auditLogs.slice(0, 5).map((log) => (
            <div
              key={log.id}
              className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--line)]"
            >
              <div>
                <strong className="text-[var(--ink)]">{log.actor}</strong>{" "}
                <span className="text-[var(--ink-muted)]">— {log.action}</span>
              </div>
              <span className="text-[12px] text-[var(--ink-muted)]">{log.createdAt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
