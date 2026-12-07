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
        <linearGradient id="neuIndigoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="55%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#3730A3" />
        </linearGradient>
      </defs>

      {/* Circle Ring with top-right gap for the arrow */}
      <path
        d="M 68 20 A 42 42 0 1 0 74 68"
        stroke="url(#neuIndigoGradient)"
        strokeWidth="6.5"
        strokeLinecap="round"
      />

      {/* Bar Chart (4 vertical bars) */}
      <rect x="34" y="62" width="6" height="18" rx="3" fill="url(#neuIndigoGradient)" />
      <rect x="45" y="52" width="6" height="28" rx="3" fill="url(#neuIndigoGradient)" />
      <rect x="56" y="58" width="6" height="22" rx="3" fill="url(#neuIndigoGradient)" />
      <rect x="67" y="44" width="6" height="36" rx="3" fill="url(#neuIndigoGradient)" />

      {/* Upward Line Graph */}
      <polyline
        points="26,68 49,42 58,50 76,26"
        stroke="url(#neuIndigoGradient)"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Arrowhead pointing top-right */}
      <polygon
        points="70,22 84,20 80,34"
        fill="url(#neuIndigoGradient)"
      />
    </svg>
  );
};

export default WealthOSLogo;
