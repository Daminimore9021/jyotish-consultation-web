"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Compass, Flame, User, Printer, Bookmark, MessageSquare } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { calculateKundli, BirthDetails, KundliData } from "@/lib/kundliCalculator";
import { POPULAR_CITIES } from "@/data/astrologyData";
import KundliChart from "@/components/kundli/KundliChart";
import PlanetaryTable from "@/components/kundli/PlanetaryTable";
import DoshaReport from "@/components/kundli/DoshaReport";
import DashaReport from "@/components/kundli/DashaReport";

export default function KundliPage() {
  const { user, astrologer, savedKundlis, saveKundli, openAuthModal } = useAuth();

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
    <main className="flex-1 bg-[var(--surface)] py-10 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Page Title & Intro */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="astro-pill inline-flex items-center gap-2 mb-4 text-[13px] font-utility font-medium">
            <Compass className="w-4 h-4 text-[var(--accent-saffron)]" />
            <span>Free Janam Kundli &amp; Birth Details</span>
          </div>
          <h1 className="text-[34px] sm:text-[49px] leading-[41px] sm:leading-[58px] tracking-[-1.2px] font-medium text-[var(--ink)] mb-4">
            Create Your Vedic Birth Chart
          </h1>
          <p className="text-[15px] sm:text-[16px] text-[var(--ink-muted)] leading-relaxed">
            Save your birth details for consultations with {astrologer.name} and explore Lagna, Rashi, Nakshatra, and Vimshottari Mahadasha insights.
          </p>
        </div>

        {/* Kundli Generation Form */}
        <div className="astro-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[var(--line)]">
            <h2 className="text-[22px] font-medium text-[var(--ink)]">Enter Birth Details</h2>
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
                  className="bg-[var(--card)] text-[13px] text-[var(--ink)] border border-[var(--line)] rounded-xl px-3 py-2 focus:outline-none focus:border-[#c97812]"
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
                className="btn-secondary !min-h-[38px] !py-1.5 !px-4 !text-[13px]"
              >
                <User className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
                <span>Use My Profile</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-[12px] font-semibold text-[var(--ink-muted)] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter Name"
                className="w-full h-11 px-3.5 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] focus:outline-none focus:border-[#c97812]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[var(--ink-muted)] mb-1.5">
                Gender
              </label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value as "male" | "female" | "other" })}
                className="w-full h-11 px-3.5 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] focus:outline-none focus:border-[#c97812]"
              >
                <option value="male">Male (पुरुष)</option>
                <option value="female">Female (महिला)</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[var(--ink-muted)] mb-1.5">
                Date of Birth
              </label>
              <input
                type="date"
                required
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                className="w-full h-11 px-3.5 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] focus:outline-none focus:border-[#c97812]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[var(--ink-muted)] mb-1.5">
                Time of Birth
              </label>
              <input
                type="time"
                required
                value={formData.tob}
                onChange={(e) => setFormData({ ...formData, tob: e.target.value })}
                className="w-full h-11 px-3.5 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] focus:outline-none focus:border-[#c97812]"
              />
            </div>

            <div className="relative">
              <label className="block text-[12px] font-semibold text-[var(--ink-muted)] mb-1.5">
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
                className="w-full h-11 px-3.5 bg-[var(--card)] border border-[var(--line)] rounded-xl text-[var(--ink)] text-[14px] focus:outline-none focus:border-[#c97812]"
              />

              {showCityDropdown && filteredCities.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-[var(--card)] border border-[var(--line)] rounded-xl shadow-xl max-h-48 overflow-y-auto z-30 divide-y divide-[var(--line)]">
                  {filteredCities.map((city) => (
                    <button
                      key={city.name}
                      type="button"
                      onClick={() => {
                        setCitySearch(city.name);
                        setFormData({
                          ...formData,
                          pob: city.name,
                          lat: city.lat,
                          lng: city.lng,
                          timezone: city.timezone,
                        });
                        setShowCityDropdown(false);
                      }}
                      className="w-full text-left px-3 py-2 text-[13px] text-[var(--ink)] hover:bg-[var(--surface-alt)] transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span>{city.name}</span>
                      <span className="text-[11px] text-[var(--ink-muted)]">{city.country}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 flex justify-end mt-2">
              <button type="submit" className="btn-primary !min-h-[46px] !py-2.5">
                <Compass className="w-4 h-4" />
                <span>Generate Birth Chart</span>
              </button>
            </div>
          </form>
        </div>

        {/* Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: "Ascendant (Lagna)", value: activeKundli.ascendantSign, sub: activeKundli.ascendantDegree },
            { label: "Moon Sign (Rashi)", value: activeKundli.moonSign, sub: `Sign #${activeKundli.moonSignNumber}` },
            { label: "Sun Sign (Surya)", value: activeKundli.sunSign, sub: "Solar Zodiac" },
            { label: "Nakshatra", value: activeKundli.nakshatra, sub: `Charan ${activeKundli.charan}` },
            { label: "Tithi & Yoga", value: activeKundli.tithi, sub: `${activeKundli.yoga} Yoga` },
            { label: "Gan / Nadi", value: `${activeKundli.gan} Gan`, sub: `${activeKundli.nadi} Nadi` },
          ].map((item) => (
            <div key={item.label} className="astro-card !p-4 text-center">
              <span className="text-[11px] uppercase font-semibold text-[var(--ink-muted)] tracking-wider block">
                {item.label}
              </span>
              <p className="text-[16px] font-semibold text-[var(--ink)] mt-1 truncate">{item.value}</p>
              <span className="text-[12px] text-[var(--ink-muted)]">{item.sub}</span>
            </div>
          ))}
        </div>

        {/* Actions Toolbar */}
        <div className="astro-card !p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="icon-chip">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[15px] font-semibold text-[var(--ink)]">
                Have questions about your Kundli?
              </h4>
              <p className="text-[13px] text-[var(--ink-muted)]">
                Discuss this birth chart directly with {astrologer.name}.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link href="/astrologer" className="btn-primary !min-h-[42px] !py-2 !px-5 !text-[13px]">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Consult {astrologer.name}</span>
            </Link>

            <button
              type="button"
              onClick={handleSaveToProfile}
              className="btn-secondary !min-h-[42px] !py-2 !px-4 !text-[13px]"
            >
              <Bookmark className="w-3.5 h-3.5 text-[var(--accent-saffron)]" />
              <span>{isSaved ? "Saved!" : "Save Birth Chart"}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="btn-secondary !min-h-[42px] !py-2 !px-4 !text-[13px]"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>

        <KundliChart kundli={activeKundli} />
        <PlanetaryTable kundli={activeKundli} />
        <DoshaReport kundli={activeKundli} />
        <DashaReport kundli={activeKundli} />
      </div>
    </main>
  );
}
