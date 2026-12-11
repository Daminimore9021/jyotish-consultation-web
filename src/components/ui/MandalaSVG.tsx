import React from "react";

const ZODIAC_GLYPHS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];

export const MandalaSVG = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Outer Zodiac Ring */}
    <circle cx="250" cy="250" r="236" stroke="currentColor" strokeWidth="1.2" opacity="0.28" />
    <circle cx="250" cy="250" r="192" stroke="currentColor" strokeWidth="1.2" opacity="0.32" />
    <circle
      cx="250"
      cy="250"
      r="164"
      stroke="currentColor"
      strokeWidth="1"
      strokeDasharray="5 7"
      opacity="0.25"
    />

    {/* 12 Sector Dividers & Zodiac Symbols */}
    {ZODIAC_GLYPHS.map((glyph, i) => {
      const lineAngle = (i * 30 * Math.PI) / 180;
      const midAngle = ((i * 30 + 15) * Math.PI) / 180;
      const x1 = Number((250 + Math.cos(lineAngle) * 192).toFixed(2));
      const y1 = Number((250 + Math.sin(lineAngle) * 192).toFixed(2));
      const x2 = Number((250 + Math.cos(lineAngle) * 236).toFixed(2));
      const y2 = Number((250 + Math.sin(lineAngle) * 236).toFixed(2));
      const gx = Number((250 + Math.cos(midAngle) * 214).toFixed(2));
      const gy = Number((250 + Math.sin(midAngle) * 214).toFixed(2));

      return (
        <g key={glyph + i}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1" opacity="0.25" />
          <text
            x={gx}
            y={gy}
            textAnchor="middle"
            dominantBaseline="central"
            fill="currentColor"
            fontSize="16"
            opacity="0.45"
          >
            {glyph}
          </text>
        </g>
      );
    })}

    {/* Inner Sacred Vedic Star & Kundli Geometry */}
    <path
      d="M 250 58 L 250 442 M 58 250 L 442 250 M 114 114 L 386 386 M 114 386 L 386 114"
      stroke="currentColor"
      strokeWidth="1"
      opacity="0.18"
    />
    <polygon
      points="250,92 386,328 114,328"
      stroke="currentColor"
      strokeWidth="1"
      fill="none"
      opacity="0.26"
    />
    <polygon
      points="250,408 386,172 114,172"
      stroke="currentColor"
      strokeWidth="1"
      fill="none"
      opacity="0.26"
    />
    <polygon
      points="250,115 385,250 250,385 115,250"
      stroke="currentColor"
      strokeWidth="1"
      fill="none"
      opacity="0.28"
    />

    <circle cx="250" cy="250" r="88" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    <circle cx="250" cy="250" r="36" stroke="currentColor" strokeWidth="1" opacity="0.35" />
  </svg>
);
