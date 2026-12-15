import React from 'react';

// Monogram "A": gradient strokes on a dark glass tile, with a crossbar that lifts on hover.
export default function Logo({ size = 40 }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 40 40" role="img" aria-label="Aadarsh Anand logo">
      <defs>
        <linearGradient id="logo-g" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8b7bff" />
          <stop offset="0.55" stopColor="#3de0c0" />
          <stop offset="1" stopColor="#ff7ad9" />
        </linearGradient>
        <linearGradient id="logo-tile" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1b1b2e" />
          <stop offset="1" stopColor="#0b0b14" />
        </linearGradient>
      </defs>
      <rect className="logo__tile" x="1" y="1" width="38" height="38" rx="12" fill="url(#logo-tile)" stroke="url(#logo-g)" strokeWidth="1.5" />
      <path className="logo__a" d="M11 30 L20 10 L29 30" fill="none" stroke="url(#logo-g)" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <path className="logo__bar" d="M15 24.5 H25" fill="none" stroke="url(#logo-g)" strokeWidth="3.2" strokeLinecap="round" />
      <circle className="logo__dot" cx="31.5" cy="9" r="2" fill="#3de0c0" />
    </svg>
  );
}
