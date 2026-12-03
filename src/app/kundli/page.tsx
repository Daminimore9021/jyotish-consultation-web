"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sun, Compass, Flame, Calendar, Clock, MapPin, User, ArrowRight, Share2, Printer, Bookmark, MessageSquare, Phone } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { calculateKundli, BirthDetails, KundliData } from "@/lib/kundliCalculator";
import { POPULAR_CITIES } from "@/data/astrologyData";
import KundliChart from "@/components/kundli/KundliChart";
import PlanetaryTable from "@/components/kundli/PlanetaryTable";
import DoshaReport from "@/components/kundli/DoshaReport";
import DashaReport from "@/components/kundli/DashaReport";

export default function KundliPage() {
  const { user, savedKundlis, saveKundli, openAuthModal } = useAuth();

  const [formData, setFormData] = useState<BirthDetails>({
    name: user?.name || "Akshay Sharma",
    gender: user?.gender || "male",
    dob: user?.dob || "1996-08-15",
    tob: user?.tob || "08:30",
    pob: user?.pob || "New Delhi, Delhi",
  });

  const [activeKundli, setActiveKundli] = useState<KundliData>(() => {
    if (savedKundlis.length > 0) return savedKundlis[0];
    return calculateKundli(formData);
  });

  const [citySearch, setCitySearch] = useState(formData.pob);
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const filteredCities = POPULAR_CITIES.filter((c) =>
    c.name.toLowerCase().includes(citySearch.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generated = calculateKundli({ ...formData, pob: citySearch });
    setActiveKundli(generated);
    setIsSaved(false);
  };

  const handleUseMyProfile = () => {
    if (!user) {
      openAuthModal();
      return;
    }
    const myData: BirthDetails = {
      name: user.name,
      gender: user.gender || "male",
      dob: user.dob || "1996-08-15",
      tob: user.tob || "08:30",
      pob: user.pob || "New Delhi, Delhi",
    };
    setFormData(myData);
    setCitySearch(myData.pob);
    const generated = calculateKundli(myData);
    setActiveKundli(generated);
  };

  const handleSaveToProfile = () => {
    if (!user) {
      openAuthModal();
      return;
    }
    saveKundli(activeKundli);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Page Title & Intro */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-4">
          <Compass className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">
            Free Janam Kundli Generator
          </span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl text-white mb-4">
          Create Your Vedic Birth Chart
        </h1>
        <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
          Accurate planetary calculations, Lagna & Navamsha charts, Vimshottari Mahadasha timeline, 
          and Manglik Dosha analysis powered by authentic Vedic astrological algorithms.
        </p>
      </div>

      {/* Kundli Generation Form */}
      <div className="bg-surface/90 border border-primary/30 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
          <h2 className="font-serif text-xl sm:text-2xl text-white">Enter Birth Details</h2>
          <div className="flex items-center gap-3">
            {savedKundlis.length > 1 && (
              <select
                onChange={(e) => {
                  const found = savedKundlis.find((k) => k.id === e.target.value);
                  if (found) {
                    setActiveKundli(found);
                    setFormData(found.birthDetails);
                    setCitySearch(found.birthDetails.pob);
                  }
                }}
                value={activeKundli.id}
                className="bg-surface-elevated text-xs text-white border border-white/10 rounded-xl px-3 py-2 focus:outline-none focus:border-primary"
              >
                {savedKundlis.map((k) => (
                  <option key={k.id} value={k.id}>
                    Saved: {k.birthDetails.name} ({k.birthDetails.dob})
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              onClick={handleUseMyProfile}
              className="h-9 px-3.5 inline-flex items-center justify-center text-xs bg-primary/15 hover:bg-primary/25 text-accent border border-primary/30 rounded-xl transition-colors font-medium gap-1.5"
            >
              <User className="w-3.5 h-3.5" />
              <span>Use My Profile</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Name */}
          <div className="lg:col-span-1">
            <label className="block text-[11px] uppercase tracking-wider text-text-secondary mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter Name"
                className="w-full h-11 px-3.5 bg-surface-elevated border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          {/* Gender */}
          <div className="lg:col-span-1">
            <label className="block text-[11px] uppercase tracking-wider text-text-secondary mb-1.5">
              Gender
            </label>
            <select
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
              className="w-full h-11 px-3.5 bg-surface-elevated border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-primary transition-colors"
            >
              <option value="male">Male (पुरुष)</option>
              <option value="female">Female (महिला)</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Date of Birth */}
          <div className="lg:col-span-1">
            <label className="block text-[11px] uppercase tracking-wider text-text-secondary mb-1.5">
              Date of Birth
            </label>
            <input
              type="date"
              required
              value={formData.dob}
              onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
              className="w-full h-11 px-3.5 bg-surface-elevated border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-primary transition-colors [color-scheme:dark]"
            />
          </div>

          {/* Time of Birth */}
          <div className="lg:col-span-1">
            <label className="block text-[11px] uppercase tracking-wider text-text-secondary mb-1.5">
              Time of Birth
            </label>
            <input
              type="time"
              required
              value={formData.tob}
              onChange={(e) => setFormData({ ...formData, tob: e.target.value })}
              className="w-full h-11 px-3.5 bg-surface-elevated border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-primary transition-colors [color-scheme:dark]"
            />
          </div>

          {/* Place of Birth */}
          <div className="lg:col-span-1 relative">
            <label className="block text-[11px] uppercase tracking-wider text-text-secondary mb-1.5">
              Place of Birth
            </label>
            <input
              type="text"
              required
              value={citySearch}
              onFocus={() => setShowCityDropdown(true)}
              onChange={(e) => {
                setCitySearch(e.target.value);
                setShowCityDropdown(true);
              }}
              placeholder="City, State"
              className="w-full h-11 px-3.5 bg-surface-elevated border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-primary transition-colors"
            />

            {showCityDropdown && filteredCities.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1 bg-surface-elevated border border-primary/30 rounded-xl shadow-2xl max-h-48 overflow-y-auto z-30 divide-y divide-white/5">
                {filteredCities.map((city) => (
                  <button
                    key={city.name}
                    type="button"
                    onClick={() => {
                      setCitySearch(city.name);
                      setFormData({ ...formData, pob: city.name, lat: city.lat, lng: city.lng, timezone: city.timezone });
                      setShowCityDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-white hover:bg-primary/20 transition-colors flex items-center justify-between"
                  >
                    <span>{city.name}</span>
                    <span className="text-[10px] text-text-secondary">{city.country}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Generate Button */}
          <div className="lg:col-span-5 flex justify-end mt-2">
            <button
              type="submit"
              className="w-full sm:w-auto h-12 px-8 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl text-sm shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4" />
              <span>Generate Kundli Report</span>
            </button>
          </div>
        </form>
      </div>

      {/* Quick Panchang & Birth Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 bg-surface/80 rounded-2xl border border-white/10 text-center">
          <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">Ascendant (Lagna)</span>
          <p className="text-base font-bold text-accent mt-0.5">{activeKundli.ascendantSign}</p>
          <span className="text-[10px] text-text-secondary">{activeKundli.ascendantDegree}</span>
        </div>

        <div className="p-4 bg-surface/80 rounded-2xl border border-white/10 text-center">
          <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">Moon Sign (Rashi)</span>
          <p className="text-base font-bold text-white mt-0.5">{activeKundli.moonSign}</p>
          <span className="text-[10px] text-text-secondary">Sign #{activeKundli.moonSignNumber}</span>
        </div>

        <div className="p-4 bg-surface/80 rounded-2xl border border-white/10 text-center">
          <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">Sun Sign (Surya)</span>
          <p className="text-base font-bold text-white mt-0.5">{activeKundli.sunSign}</p>
          <span className="text-[10px] text-text-secondary">Solar Zodiac</span>
        </div>

        <div className="p-4 bg-surface/80 rounded-2xl border border-white/10 text-center">
          <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">Nakshatra</span>
          <p className="text-base font-bold text-accent mt-0.5">{activeKundli.nakshatra}</p>
          <span className="text-[10px] text-text-secondary">Charan {activeKundli.charan} ({activeKundli.nakshatraLord})</span>
        </div>

        <div className="p-4 bg-surface/80 rounded-2xl border border-white/10 text-center">
          <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">Tithi & Yoga</span>
          <p className="text-sm font-bold text-white mt-0.5 truncate">{activeKundli.tithi}</p>
          <span className="text-[10px] text-text-secondary">{activeKundli.yoga} Yoga</span>
        </div>

        <div className="p-4 bg-surface/80 rounded-2xl border border-white/10 text-center">
          <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">Gan / Nadi / Varna</span>
          <p className="text-xs font-bold text-white mt-0.5">{activeKundli.gan} Gan</p>
          <span className="text-[10px] text-text-secondary">{activeKundli.nadi} Nadi • {activeKundli.varna}</span>
        </div>
      </div>

      {/* Actions Toolbar (Consultation CTA, Save, Print) */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-gradient-to-r from-primary/15 via-surface to-accent/15 rounded-2xl border border-primary/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Have questions about your Kundli?</h4>
            <p className="text-xs text-text-secondary">Talk or Chat with Vinod Kumar Joshi right now.</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-2.5">
          <Link
            href={`/astrologers?kundliId=${activeKundli.id}`}
            className="px-4 py-2.5 bg-gradient-to-r from-primary to-accent text-white font-medium rounded-xl text-xs shadow-md shadow-primary/20 hover:opacity-95 transition-opacity flex items-center justify-center gap-1.5"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Consult Vinod Kumar Joshi</span>
          </Link>

          <button
            onClick={handleSaveToProfile}
            className="px-3.5 py-2.5 bg-surface-elevated hover:bg-surface border border-white/10 text-white rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <Bookmark className="w-3.5 h-3.5 text-accent" />
            <span>{isSaved ? "Saved to Profile!" : "Save Kundli"}</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-3.5 py-2.5 bg-surface-elevated hover:bg-surface border border-white/10 text-text-secondary hover:text-white rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {/* Visual Lagna Kundli Chart */}
      <KundliChart kundli={activeKundli} />

      {/* Planetary Positions Table */}
      <PlanetaryTable kundli={activeKundli} />

      {/* Doshas & Remedies */}
      <DoshaReport kundli={activeKundli} />

      {/* Vimshottari Mahadasha & Lucky Elements */}
      <DashaReport kundli={activeKundli} />
    </div>
  );
}
