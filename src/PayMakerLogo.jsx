import { useId } from "react";

export default function PayMakerLogo({ className = "h-4 w-auto" }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `pm-neon-grad-${uid}`;
  const glowId = `pm-neon-glow-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="7 6 60 54"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="12"
          y1="56"
          x2="64"
          y2="10"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1A75FF" />
          <stop offset="55%" stopColor="#00B8FF" />
          <stop offset="100%" stopColor="#2AF5D2" />
        </linearGradient>

        <filter id={glowId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.1" result="blur" />
          <feColorMatrix
            in="blur"
            type="matrix"
            values="0 0 0 0 0.05  0 0 0 0 0.72  0 0 0 0 1  0 0 0 0.65 0"
            result="coloredBlur"
          />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g filter={`url(#${glowId})`}>
        <path
          d="M12 36V13C12 11.343 13.343 10 15 10H34C41.5 10 45 14 45 20C45 22.8 44.1 24.8 43 26L37 22C37.6 21.1 38 20.2 38 19.3C38 17.4 36.5 16.5 34 16.5H19.5V28.5L12 36Z"
          stroke={`url(#${gradId})`}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 56V42L28 26L37 37L54 20L49 17.5L63 11.5L59 26.5L56.5 23.5L38.5 41.5C37.6 42.4 36.2 42.4 35.3 41.5L28 34L19.5 42.5V49L12 56Z"
          stroke={`url(#${gradId})`}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
