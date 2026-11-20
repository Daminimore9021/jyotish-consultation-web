"use client";

import React, { useState } from "react";
import { KundliData } from "@/lib/kundliCalculator";
import { Sparkles, Info } from "lucide-react";

interface KundliChartProps {
  kundli: KundliData;
}

export default function KundliChart({ kundli }: KundliChartProps) {
  const [selectedHouse, setSelectedHouse] = useState<number>(1);
  const [chartType, setChartType] = useState<"lagna" | "chandra" | "navamsha">("lagna");

  const houseDetails = [
    { num: 1, name: "1st House (Lagna / Tanu)", desc: "Self, Physical Body, Vitality, Temperament & Life Path" },
    { num: 2, name: "2nd House (Dhana)", desc: "Wealth, Accumulated Assets, Speech, Family & Face" },
    { num: 3, name: "3rd House (Sahaja)", desc: "Siblings, Courage, Short Travels, Communication & Ambition" },
    { num: 4, name: "4th House (Sukha / Matri)", desc: "Mother, Vehicles, Mind, Real Estate & Home Comforts" },
    { num: 5, name: "5th House (Putra / Suta)", desc: "Children, Intellect, Speculative Luck, Romance & Past Merits" },
    { num: 6, name: "6th House (Ripu / Shatru)", desc: "Debts, Disease, Enemies, Competitive Exams & Daily Work" },
    { num: 7, name: "7th House (Kalatra / Jaya)", desc: "Spouse, Marriage, Business Partnerships & Foreign Public" },
    { num: 8, name: "8th House (Ayur / Randhra)", desc: "Longevity, Occult, Sudden Gains, Transformation & In-laws" },
    { num: 9, name: "9th House (Bhagya / Dharma)", desc: "Fortune, Higher Wisdom, Guru, Father & Pilgrimage" },
    { num: 10, name: "10th House (Karma)", desc: "Career, Fame, Public Standing, Authority & Life Mission" },
    { num: 11, name: "11th House (Labha)", desc: "Financial Inflow, Friend Circles, Wish Fulfillment & Profits" },
    { num: 12, name: "12th House (Vyaya)", desc: "Expenditure, Foreign Lands, Moksha, Sleep & Hospitals" },
  ];

  // Helper to find planets in a house
  const getHousePlanets = (hNum: number) => {
    return kundli.planets.filter((p) => p.house === hNum);
  };

  const getSignNumForHouse = (hNum: number) => {
    const ascSign = kundli.ascendantSignNumber;
    return ((ascSign + (hNum - 1) - 1) % 12) + 1;
  };

  const currentHouseInfo = houseDetails.find((h) => h.num === selectedHouse) || houseDetails[0];
  const planetsInSelected = getHousePlanets(selectedHouse);

  return (
    <div className="bg-surface/90 border border-primary/20 rounded-3xl p-6 lg:p-8 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">
              Vedic Kundli Chakra
            </span>
          </div>
          <h3 className="font-serif text-2xl text-white mt-1">North Indian Birth Chart</h3>
        </div>

        {/* Chart View Toggles */}
        <div className="flex w-full sm:w-auto overflow-x-auto bg-surface-elevated p-1 rounded-xl border border-white/10 text-xs scrollbar-none">
          <button
            onClick={() => setChartType("lagna")}
            className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
              chartType === "lagna"
                ? "bg-primary text-white shadow"
                : "text-text-secondary hover:text-white"
            }`}
          >
            Lagna (D-1)
          </button>
          <button
            onClick={() => setChartType("navamsha")}
            className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
              chartType === "navamsha"
                ? "bg-primary text-white shadow"
                : "text-text-secondary hover:text-white"
            }`}
          >
            Navamsha (D-9)
          </button>
          <button
            onClick={() => setChartType("chandra")}
            className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
              chartType === "chandra"
                ? "bg-primary text-white shadow"
                : "text-text-secondary hover:text-white"
            }`}
          >
            Moon (Chandra)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* SVG North Indian Diamond Kundli Chart */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="w-full max-w-[420px] aspect-square relative select-none">
            <svg
              viewBox="0 0 400 400"
              className="w-full h-full drop-shadow-[0_0_25px_rgba(229,133,59,0.2)]"
            >
              {/* Chart Outer Box */}
              <rect
                x="10"
                y="10"
                width="380"
                height="380"
                fill="#120c08"
                stroke="#E5853B"
                strokeWidth="2.5"
                rx="6"
              />

              {/* Main Diagonals */}
              <line x1="10" y1="10" x2="390" y2="390" stroke="#E5853B" strokeWidth="1.8" strokeOpacity="0.8" />
              <line x1="390" y1="10" x2="10" y2="390" stroke="#E5853B" strokeWidth="1.8" strokeOpacity="0.8" />

              {/* Center Diamond */}
              <polygon
                points="200,10 390,200 200,390 10,200"
                fill="#19110B"
                stroke="#E5853B"
                strokeWidth="2"
              />

              {/* House 1: Top-Center Diamond */}
              <g
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={() => setSelectedHouse(1)}
              >
                <polygon
                  points="200,10 295,105 200,200 105,105"
                  fill={selectedHouse === 1 ? "rgba(229, 133, 59, 0.25)" : "transparent"}
                />
                <text x="200" y="45" fill="#D9A441" fontSize="13" fontWeight="bold" textAnchor="middle">
                  {getSignNumForHouse(1)}
                </text>
                <text x="200" y="70" fill="#FFFFFF" fontSize="12" fontWeight="600" textAnchor="middle">
                  {getHousePlanets(1).map((p) => p.name.slice(0, 2)).join(" ")}
                </text>
                <text x="200" y="90" fill="#E5853B" fontSize="9" textAnchor="middle" opacity="0.8">
                  H-1 (Lagna)
                </text>
              </g>

              {/* House 2: Top-Left Triangle */}
              <g
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={() => setSelectedHouse(2)}
              >
                <polygon
                  points="10,10 200,10 105,105"
                  fill={selectedHouse === 2 ? "rgba(229, 133, 59, 0.25)" : "transparent"}
                />
                <text x="100" y="40" fill="#D9A441" fontSize="12" fontWeight="bold" textAnchor="middle">
                  {getSignNumForHouse(2)}
                </text>
                <text x="90" y="65" fill="#FFFFFF" fontSize="11" fontWeight="600" textAnchor="middle">
                  {getHousePlanets(2).map((p) => p.name.slice(0, 2)).join(" ")}
                </text>
              </g>

              {/* House 3: Upper-Left Outer Triangle */}
              <g
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={() => setSelectedHouse(3)}
              >
                <polygon
                  points="10,10 105,105 10,200"
                  fill={selectedHouse === 3 ? "rgba(229, 133, 59, 0.25)" : "transparent"}
                />
                <text x="40" y="100" fill="#D9A441" fontSize="12" fontWeight="bold" textAnchor="middle">
                  {getSignNumForHouse(3)}
                </text>
                <text x="55" y="130" fill="#FFFFFF" fontSize="11" fontWeight="600" textAnchor="middle">
                  {getHousePlanets(3).map((p) => p.name.slice(0, 2)).join(" ")}
                </text>
              </g>

              {/* House 4: Left-Center Diamond */}
              <g
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={() => setSelectedHouse(4)}
              >
                <polygon
                  points="10,200 105,105 200,200 105,295"
                  fill={selectedHouse === 4 ? "rgba(229, 133, 59, 0.25)" : "transparent"}
                />
                <text x="50" y="205" fill="#D9A441" fontSize="13" fontWeight="bold" textAnchor="middle">
                  {getSignNumForHouse(4)}
                </text>
                <text x="105" y="205" fill="#FFFFFF" fontSize="12" fontWeight="600" textAnchor="middle">
                  {getHousePlanets(4).map((p) => p.name.slice(0, 2)).join(" ")}
                </text>
                <text x="105" y="225" fill="#E5853B" fontSize="9" textAnchor="middle" opacity="0.8">
                  H-4
                </text>
              </g>

              {/* House 5: Lower-Left Outer Triangle */}
              <g
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={() => setSelectedHouse(5)}
              >
                <polygon
                  points="10,200 105,295 10,390"
                  fill={selectedHouse === 5 ? "rgba(229, 133, 59, 0.25)" : "transparent"}
                />
                <text x="40" y="300" fill="#D9A441" fontSize="12" fontWeight="bold" textAnchor="middle">
                  {getSignNumForHouse(5)}
                </text>
                <text x="55" y="270" fill="#FFFFFF" fontSize="11" fontWeight="600" textAnchor="middle">
                  {getHousePlanets(5).map((p) => p.name.slice(0, 2)).join(" ")}
                </text>
              </g>

              {/* House 6: Bottom-Left Triangle */}
              <g
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={() => setSelectedHouse(6)}
              >
                <polygon
                  points="10,390 105,295 200,390"
                  fill={selectedHouse === 6 ? "rgba(229, 133, 59, 0.25)" : "transparent"}
                />
                <text x="100" y="365" fill="#D9A441" fontSize="12" fontWeight="bold" textAnchor="middle">
                  {getSignNumForHouse(6)}
                </text>
                <text x="90" y="340" fill="#FFFFFF" fontSize="11" fontWeight="600" textAnchor="middle">
                  {getHousePlanets(6).map((p) => p.name.slice(0, 2)).join(" ")}
                </text>
              </g>

              {/* House 7: Bottom-Center Diamond */}
              <g
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={() => setSelectedHouse(7)}
              >
                <polygon
                  points="200,200 105,295 200,390 295,295"
                  fill={selectedHouse === 7 ? "rgba(229, 133, 59, 0.25)" : "transparent"}
                />
                <text x="200" y="360" fill="#D9A441" fontSize="13" fontWeight="bold" textAnchor="middle">
                  {getSignNumForHouse(7)}
                </text>
                <text x="200" y="320" fill="#FFFFFF" fontSize="12" fontWeight="600" textAnchor="middle">
                  {getHousePlanets(7).map((p) => p.name.slice(0, 2)).join(" ")}
                </text>
                <text x="200" y="290" fill="#E5853B" fontSize="9" textAnchor="middle" opacity="0.8">
                  H-7
                </text>
              </g>

              {/* House 8: Bottom-Right Triangle */}
              <g
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={() => setSelectedHouse(8)}
              >
                <polygon
                  points="200,390 295,295 390,390"
                  fill={selectedHouse === 8 ? "rgba(229, 133, 59, 0.25)" : "transparent"}
                />
                <text x="300" y="365" fill="#D9A441" fontSize="12" fontWeight="bold" textAnchor="middle">
                  {getSignNumForHouse(8)}
                </text>
                <text x="310" y="340" fill="#FFFFFF" fontSize="11" fontWeight="600" textAnchor="middle">
                  {getHousePlanets(8).map((p) => p.name.slice(0, 2)).join(" ")}
                </text>
              </g>

              {/* House 9: Lower-Right Outer Triangle */}
              <g
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={() => setSelectedHouse(9)}
              >
                <polygon
                  points="390,200 295,295 390,390"
                  fill={selectedHouse === 9 ? "rgba(229, 133, 59, 0.25)" : "transparent"}
                />
                <text x="360" y="300" fill="#D9A441" fontSize="12" fontWeight="bold" textAnchor="middle">
                  {getSignNumForHouse(9)}
                </text>
                <text x="345" y="270" fill="#FFFFFF" fontSize="11" fontWeight="600" textAnchor="middle">
                  {getHousePlanets(9).map((p) => p.name.slice(0, 2)).join(" ")}
                </text>
              </g>

              {/* House 10: Right-Center Diamond */}
              <g
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={() => setSelectedHouse(10)}
              >
                <polygon
                  points="200,200 295,105 390,200 295,295"
                  fill={selectedHouse === 10 ? "rgba(229, 133, 59, 0.25)" : "transparent"}
                />
                <text x="350" y="205" fill="#D9A441" fontSize="13" fontWeight="bold" textAnchor="middle">
                  {getSignNumForHouse(10)}
                </text>
                <text x="295" y="205" fill="#FFFFFF" fontSize="12" fontWeight="600" textAnchor="middle">
                  {getHousePlanets(10).map((p) => p.name.slice(0, 2)).join(" ")}
                </text>
                <text x="295" y="225" fill="#E5853B" fontSize="9" textAnchor="middle" opacity="0.8">
                  H-10
                </text>
              </g>

              {/* House 11: Upper-Right Outer Triangle */}
              <g
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={() => setSelectedHouse(11)}
              >
                <polygon
                  points="390,10 295,105 390,200"
                  fill={selectedHouse === 11 ? "rgba(229, 133, 59, 0.25)" : "transparent"}
                />
                <text x="360" y="100" fill="#D9A441" fontSize="12" fontWeight="bold" textAnchor="middle">
                  {getSignNumForHouse(11)}
                </text>
                <text x="345" y="130" fill="#FFFFFF" fontSize="11" fontWeight="600" textAnchor="middle">
                  {getHousePlanets(11).map((p) => p.name.slice(0, 2)).join(" ")}
                </text>
              </g>

              {/* House 12: Top-Right Triangle */}
              <g
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={() => setSelectedHouse(12)}
              >
                <polygon
                  points="200,10 390,10 295,105"
                  fill={selectedHouse === 12 ? "rgba(229, 133, 59, 0.25)" : "transparent"}
                />
                <text x="300" y="40" fill="#D9A441" fontSize="12" fontWeight="bold" textAnchor="middle">
                  {getSignNumForHouse(12)}
                </text>
                <text x="310" y="65" fill="#FFFFFF" fontSize="11" fontWeight="600" textAnchor="middle">
                  {getHousePlanets(12).map((p) => p.name.slice(0, 2)).join(" ")}
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Selected House Insight Drawer */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl bg-surface-elevated border border-primary/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-accent uppercase tracking-wider">
                Active House Analysis
              </span>
              <span className="text-xs bg-primary/20 text-primary px-2.5 py-0.5 rounded-full font-medium">
                House {selectedHouse}
              </span>
            </div>

            <h4 className="font-serif text-lg text-white">{currentHouseInfo.name}</h4>
            <p className="text-xs text-text-secondary leading-relaxed">{currentHouseInfo.desc}</p>

            <div className="border-t border-white/10 pt-3">
              <p className="text-[11px] uppercase tracking-wider text-text-secondary mb-2">
                Planets in this Bhava:
              </p>
              {planetsInSelected.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {planetsInSelected.map((pl) => (
                    <span
                      key={pl.name}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface border border-primary/20 text-xs text-white"
                    >
                      <span>{pl.symbol}</span>
                      <strong className="text-primary">{pl.name}</strong>
                      <span className="text-[10px] text-text-secondary">({pl.degreeFormatted})</span>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-text-secondary italic">No resident planets (Rashi Lord governs energy)</p>
              )}
            </div>
          </div>

          {/* Quick House Selector Grid */}
          <div>
            <p className="text-[11px] uppercase tracking-wider text-text-secondary mb-2">
              Select House to Inspect:
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
              {Array.from({ length: 12 }, (_, i) => i + 1).map((hNum) => {
                const hasPl = getHousePlanets(hNum).length > 0;
                return (
                  <button
                    key={hNum}
                    onClick={() => setSelectedHouse(hNum)}
                    className={`py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                      selectedHouse === hNum
                        ? "bg-primary text-white border-primary shadow-sm shadow-primary/30"
                        : "bg-surface text-text-secondary border-white/10 hover:border-white/30"
                    }`}
                  >
                    H-{hNum}
                    {hasPl && <span className="block text-[9px] text-accent font-normal">•</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
