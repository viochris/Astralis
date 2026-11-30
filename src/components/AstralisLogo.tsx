export function AstralisLogo({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="#0B1124" />
      <rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="30.5"
        rx="7.25"
        stroke="#FBBF24"
        strokeOpacity="0.32"
        strokeWidth="1.5"
      />
      <ellipse
        cx="16"
        cy="16"
        rx="11.5"
        ry="5"
        transform="rotate(-28 16 16)"
        stroke="#FBBF24"
        strokeWidth="1.5"
        strokeOpacity="0.88"
      />
      <path
        d="M16 6.5L17.65 14.35L25.5 16L17.65 17.65L16 25.5L14.35 17.65L6.5 16L14.35 14.35L16 6.5Z"
        fill="#FEF3C7"
      />
      <circle cx="24.2" cy="10.2" r="1.6" fill="#FBBF24" />
    </svg>
  );
}
