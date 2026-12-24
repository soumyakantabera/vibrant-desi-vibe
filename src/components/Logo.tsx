import { useId } from "react";

export function Logo({ size = 40 }: { size?: number }) {
  // The gradients are referenced by id, and this mark is rendered several
  // times per page (header, footer, loading skeleton). Shared ids mean the
  // browser resolves every copy against the first one in the document — so
  // when that copy is removed, mid-navigation, the rest lose their fill and
  // flash as an empty square. useId keeps each instance self-contained.
  const uid = useId().replace(/:/g, "");
  const bg = `lws-bg-${uid}`;
  const accent = `lws-accent-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Learn With Smile"
    >
      <defs>
        <linearGradient id={bg} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#04815B" />
          <stop offset="55%" stopColor="#0A5B43" />
          <stop offset="100%" stopColor="#1A2E20" />
        </linearGradient>
        <linearGradient id={accent} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F2A40F" />
          <stop offset="100%" stopColor="#E9C27A" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="50" height="50" rx="14" fill={`url(#${bg})`} />
      <text
        x="28"
        y="33"
        textAnchor="middle"
        fontFamily="DM Sans, system-ui, sans-serif"
        fontSize="17"
        fontWeight="800"
        fill="#FFFFFF"
        letterSpacing="-0.5"
      >
        LWS
      </text>
      <path
        d="M16 38 Q28 47 40 38"
        stroke={`url(#${accent})`}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="46" cy="10" r="3" fill="#F2A40F" />
      <circle cx="10" cy="46" r="2" fill="#D2775F" />
      <circle cx="48" cy="44" r="1.6" fill="#2F5A8A" />
    </svg>
  );
}
