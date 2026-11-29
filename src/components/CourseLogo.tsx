import type { ReactNode } from "react";

/**
 * One logo per course, in the same family as the LWS badge
 * (src/assets/brand/lws-icon.svg): a flat rounded square in the course's own
 * colour, a white symbol, and the sunshine dot every Learn With Smile mark
 * carries. Flat colour only: no gradients.
 *
 *   Basic Spoken English         green    microphone      (start speaking)
 *   Intermediate Spoken English  saffron  rising steps    (level up)
 *   Interactive Speaking         teal     two speech bubbles (conversation)
 *   Interview Preparation        violet   tie             (get hired)
 *
 * The Hindi and Bengali medium courses use the Basic Spoken English logo.
 */
export type CourseLogoSlug =
  | "spoken-english"
  | "intermediate-english"
  | "interactive-speaking"
  | "interview-preparation";

const SUN = "#f2a40f";

const LOGOS: Record<CourseLogoSlug, { name: string; fill: string; mark: ReactNode }> = {
  "spoken-english": {
    name: "Basic Spoken English",
    fill: "#04815b",
    mark: (
      <>
        <rect x="18.5" y="9" width="11" height="18" rx="5.5" fill="#fff" />
        <path
          d="M13.5 22.5a10.5 10.5 0 0 0 21 0M24 33v5M18.5 38h11"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </>
    ),
  },
  "intermediate-english": {
    name: "Intermediate Spoken English",
    fill: "#b35f00",
    mark: (
      <>
        <rect x="10" y="29" width="8" height="9" rx="2" fill="#fff" />
        <rect x="20" y="22" width="8" height="16" rx="2" fill="#fff" />
        <rect x="30" y="15" width="8" height="23" rx="2" fill="#fff" />
        <path
          d="M11 21l8-7M14 13.5h5.5v5.5"
          stroke="#fff"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </>
    ),
  },
  "interactive-speaking": {
    name: "Interactive Speaking",
    fill: "#0b7f73",
    mark: (
      <>
        <path
          d="M12 9h14a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-8l-5.5 4.5V25H12a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z"
          fill="#fff"
          opacity="0.6"
        />
        <path
          d="M22 18.5h14a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-.5V39L30 34.5h-8a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z"
          fill="#fff"
        />
        <circle cx="24.5" cy="26.5" r="1.7" fill="#0b7f73" />
        <circle cx="29" cy="26.5" r="1.7" fill="#0b7f73" />
        <circle cx="33.5" cy="26.5" r="1.7" fill="#0b7f73" />
      </>
    ),
  },
  "interview-preparation": {
    name: "Interview Preparation",
    fill: "#7a5af0",
    mark: (
      <>
        <path
          d="M13 9l11 8 11-8"
          stroke="#fff"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M20.5 14.5h7l-1.6 5h-3.8z" fill="#fff" />
        <path d="M22.1 19h3.8l3.6 14.5L24 39.5l-5.5-6z" fill="#fff" />
      </>
    ),
  },
};

/** Course slug (including the Hindi/Bengali variants) → its logo, or null. */
export function courseLogoSlug(slug: string): CourseLogoSlug | null {
  if (slug in LOGOS) return slug as CourseLogoSlug;
  if (slug.startsWith("spoken-english")) return "spoken-english";
  return null;
}

/**
 * Decorative by default: the course name is always written beside it. Pass
 * `label` when the logo stands alone and needs its own accessible name.
 */
export function CourseLogo({
  slug,
  size = 32,
  className = "",
  label = false,
}: {
  slug: string;
  size?: number;
  className?: string;
  label?: boolean;
}) {
  const key = courseLogoSlug(slug);
  if (!key) return null;
  const logo = LOGOS[key];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={`shrink-0 ${className}`.trim()}
      {...(label ? { role: "img", "aria-label": `${logo.name} logo` } : { "aria-hidden": true })}
    >
      <rect x="1" y="1" width="46" height="46" rx="13" fill={logo.fill} />
      {logo.mark}
      <circle cx="40.5" cy="7.5" r="2.6" fill={SUN} />
    </svg>
  );
}
