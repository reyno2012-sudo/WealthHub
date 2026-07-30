import React from 'react';

interface WealthOSLogoProps {
  className?: string;
  size?: number;
}

export const WealthOSLogo: React.FC<WealthOSLogoProps> = ({ className = '', size = 32 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFE066" />
          <stop offset="40%" stopColor="#F59E0B" />
          <stop offset="80%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      {/* Circle Ring with top-right gap for the arrow */}
      <path
        d="M 68 20 A 42 42 0 1 0 74 68"
        stroke="url(#goldGradient)"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Bar Chart (4 vertical bars) */}
      <rect x="34" y="62" width="6" height="18" rx="1.5" fill="url(#goldGradient)" />
      <rect x="45" y="52" width="6" height="28" rx="1.5" fill="url(#goldGradient)" />
      <rect x="56" y="58" width="6" height="22" rx="1.5" fill="url(#goldGradient)" />
      <rect x="67" y="44" width="6" height="36" rx="1.5" fill="url(#goldGradient)" />

      {/* Upward Line Graph */}
      <polyline
        points="26,68 49,42 58,50 76,26"
        stroke="url(#goldGradient)"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Arrowhead pointing top-right */}
      <polygon
        points="70,22 84,20 80,34"
        fill="url(#goldGradient)"
      />
    </svg>
  );
};

export default WealthOSLogo;
