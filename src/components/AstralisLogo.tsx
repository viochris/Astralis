import { useId } from 'react';

export function AstralisLogo({ className = 'h-8 w-8' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const starGradId = `astralis-star-${uid}`;
  const ringGradId = `astralis-ring-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={starGradId} x1="6" y1="3" x2="26" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#FEF3C7" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={ringGradId} x1="4" y1="22" x2="28" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.35" />
          <stop offset="55%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
      </defs>

      {/* Rear orbital arc passing behind the star */}
      <path
        d="M5.2 21.8C2.6 19.1 5.6 13.5 12.2 10.4C17.8 7.7 23.6 7.7 26.4 9.7"
        stroke="#FBBF24"
        strokeOpacity="0.35"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Slender astronomical 4-point star */}
      <path
        d="M16 2.5Q17.1 13.9 29.5 16Q17.1 18.1 16 29.5Q14.9 18.1 2.5 16Q14.9 13.9 16 2.5Z"
        fill={`url(#${starGradId})`}
      />

      {/* Bright inner core */}
      <circle cx="16" cy="16" r="2.2" fill="#FFFFFF" />

      {/* Front sweeping orbital arc */}
      <path
        d="M5.2 21.8C7.9 24.4 14.3 24.1 20.6 21C25.1 18.8 27.9 15.2 27.6 12.3"
        stroke={`url(#${ringGradId})`}
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      {/* Orbiting companion body */}
      <circle cx="26.8" cy="10.2" r="2.1" fill="#FBBF24" />
      <circle cx="26.2" cy="9.6" r="0.65" fill="#FFFBEB" />

      {/* Secondary distant star glint */}
      <path
        d="M6.5 5.1Q6.85 7.15 8.9 7.5Q6.85 7.85 6.5 9.9Q6.15 7.85 4.1 7.5Q6.15 7.15 6.5 5.1Z"
        fill="#FDE68A"
        fillOpacity="0.9"
      />
    </svg>
  );
}
