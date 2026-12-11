import React from "react";

export const AstroLogo = ({ className = "w-9 h-9" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="36" height="36" rx="10" fill="#f7ee7a" />
    <circle cx="18" cy="18" r="8.5" stroke="#1a1208" strokeWidth="1.6" />
    <circle cx="18" cy="18" r="3.2" fill="#c97812" />
    <path
      d="M18 5.5V8M18 28V30.5M30.5 18H28M8 18H5.5M26.8 9.2L25.1 10.9M10.9 25.1L9.2 26.8M26.8 26.8L25.1 25.1M10.9 10.9L9.2 9.2"
      stroke="#1a1208"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);
