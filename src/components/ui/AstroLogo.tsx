import React from 'react';

export const AstroLogo = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="url(#paint0_linear)" fillOpacity="0.15" stroke="url(#paint0_linear)" strokeWidth="1.2"/>
    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="url(#paint0_linear)" fillOpacity="0.9"/>
    <path d="M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z" fill="#060816"/>
    <path d="M14 9L18 5M10 9L6 5M14 15L18 19M10 15L6 19M12 7V3M12 17V21M17 12H21M7 12H3" stroke="url(#paint0_linear)" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="12" cy="12" r="2.5" fill="#FBBF24" />
    <defs>
      <linearGradient id="paint0_linear" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F59E0B"/>
        <stop offset="0.5" stopColor="#FBBF24"/>
        <stop offset="1" stopColor="#D97706"/>
      </linearGradient>
    </defs>
  </svg>
);
