import React from 'react';

interface NeuRingGaugeProps {
  /** Progress percentage from 0 to 100 */
  percent: number;
  /** Main value displayed in center (e.g., "68%", "88", "-28%") */
  valueLabel: string;
  /** Subtitle displayed beneath the value */
  subLabel: string;
  /** Outer diameter in pixels */
  size?: number;
  /** Stroke color for the progress arc */
  accentColor?: string;
  /** Optional text color class for the center value */
  valueClassName?: string;
}

/**
 * Circular Neumorphic Ring Gauge modeled directly after soft-plastic hardware dials:
 * outer extruded circular disc -> recessed circular track groove -> rounded SVG arc -> inner raised dial cap.
 */
export const NeuRingGauge: React.FC<NeuRingGaugeProps> = ({
  percent,
  valueLabel,
  subLabel,
  size = 164,
  accentColor = '#4F46E5',
  valueClassName = 'text-[#2E3440]'
}) => {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(percent) ? percent : 0));
  const strokeWidth = Math.max(7, Math.round(size * 0.055));
  const radius = (size - strokeWidth * 3.4) / 2;
  const circumference = 2 * Math.PI * radius;
  const arcFraction = 0.78; // Open-bottom tactile instrument arc like the reference dial
  const totalArc = circumference * arcFraction;
  const dashOffset = totalArc - (totalArc * clamped) / 100;
  const innerSize = Math.round(size * 0.68);

  return (
    <div
      className="relative flex items-center justify-center rounded-full select-none shrink-0"
      style={{
        width: size,
        height: size,
        backgroundColor: '#E6E9EF',
        boxShadow: '-8px -8px 16px #FFFFFF, 8px 8px 16px #A3B1C6'
      }}
      role="img"
      aria-label={`${subLabel}: ${valueLabel}`}
    >
      {/* Recessed groove channel */}
      <div
        className="absolute rounded-full"
        style={{
          width: size - 14,
          height: size - 14,
          backgroundColor: '#E6E9EF',
          boxShadow: 'inset -4px -4px 8px #FFFFFF, inset 4px 4px 8px #A3B1C6'
        }}
      />

      {/* SVG Progress Arc */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="relative z-10 overflow-visible"
        style={{ transform: 'rotate(130deg)' }}
      >
        {/* Subtle Track Arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(163, 177, 198, 0.38)"
          strokeWidth={strokeWidth}
          strokeDasharray={`${totalArc} ${circumference}`}
          strokeLinecap="round"
        />
        {/* Active Progress Arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={accentColor}
          strokeWidth={strokeWidth}
          strokeDasharray={`${totalArc} ${circumference}`}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 500ms cubic-bezier(0.16, 1, 0.3, 1)' }}
        />
      </svg>

      {/* Inner Raised Dial Cap */}
      <div
        className="absolute z-20 rounded-full flex flex-col items-center justify-center text-center px-2"
        style={{
          width: innerSize,
          height: innerSize,
          backgroundColor: '#E6E9EF',
          boxShadow: '-5px -5px 10px #FFFFFF, 5px 5px 10px #A3B1C6'
        }}
      >
        <span
          className={`font-bold font-mono tabular-nums tracking-tight leading-none ${
            size >= 155 ? 'text-2xl' : size >= 125 ? 'text-xl' : 'text-lg'
          } ${valueClassName}`}
        >
          {valueLabel}
        </span>
        <span className="text-[11px] font-medium text-[#5A657A] mt-1.5 leading-tight max-w-[90%] truncate">
          {subLabel}
        </span>
      </div>
    </div>
  );
};

interface NeuProgressTrackProps {
  /** Progress percentage from 0 to 100 */
  percent: number;
  /** Optional label shown on top-left */
  label?: string;
  /** Optional right-side formatted metric (e.g. "68%") */
  rightLabel?: string;
  /** Bar fill color */
  accentColor?: string;
  /** Show circular tactile thumb handle */
  showThumb?: boolean;
}

/**
 * Recessed Neumorphic Progress Track / Slider styled after the soft-plastic dimmer bar.
 */
export const NeuProgressTrack: React.FC<NeuProgressTrackProps> = ({
  percent,
  label,
  rightLabel,
  accentColor = '#4F46E5',
  showThumb = true
}) => {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(percent) ? percent : 0));

  return (
    <div className="w-full space-y-2">
      {(label || rightLabel) && (
        <div className="flex items-center justify-between text-xs">
          {label && <span className="font-medium text-[#3B4252]">{label}</span>}
          {rightLabel && (
            <span className="font-mono font-semibold tabular-nums" style={{ color: accentColor }}>
              {rightLabel}
            </span>
          )}
        </div>
      )}
      <div
        className="relative w-full h-3.5 rounded-full flex items-center px-1"
        style={{
          backgroundColor: '#E6E9EF',
          boxShadow: 'inset -3px -3px 6px #FFFFFF, inset 3px 3px 6px #A3B1C6'
        }}
      >
        <div
          className="h-2 rounded-full transition-all duration-500"
          style={{
            width: `${Math.max(clamped > 0 ? 4 : 0, clamped)}%`,
            background: `linear-gradient(90deg, #6366F1 0%, ${accentColor} 100%)`
          }}
        />
        {showThumb && (
          <div
            className="absolute w-5 h-5 rounded-full flex items-center justify-center transition-all duration-500 pointer-events-none"
            style={{
              left: `calc(${clamped}% - 10px)`,
              backgroundColor: '#E6E9EF',
              boxShadow: '-3px -3px 6px #FFFFFF, 3px 3px 6px #A3B1C6'
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: accentColor }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
