/**
 * Placeholder people for the homepage class snapshot: flat SVG portraits
 * in the theme colours. They are illustrations, not real learners or
 * teachers, so they never pass for a photo of someone.
 */
export type AvatarHair = "short" | "long" | "bun" | "curly" | "side";

export type AvatarLook = {
  skin: string;
  hair: string;
  shirt: string;
  style: AvatarHair;
  glasses?: boolean;
};

function Hair({ style, color }: { style: AvatarHair; color: string }) {
  switch (style) {
    case "long":
      return (
        <path
          d="M27 30c0-9 6-15 13-15s13 6 13 15v16c-3 2-6 2-8 0V31H35v15c-2 2-5 2-8 0z"
          fill={color}
        />
      );
    case "bun":
      return (
        <g fill={color}>
          <circle cx="40" cy="12" r="5.5" />
          <path d="M28 29c0-8 5-13 12-13s12 5 12 13c-3-4-7-6-12-6s-9 2-12 6z" />
        </g>
      );
    case "curly":
      return (
        <g fill={color}>
          <circle cx="31" cy="23" r="5" />
          <circle cx="36" cy="18" r="5.5" />
          <circle cx="43" cy="17.5" r="5.5" />
          <circle cx="49" cy="22" r="5" />
        </g>
      );
    case "side":
      return (
        <path d="M28 28c0-8 5-13 12-13 8 0 13 5 13 12-6-1-12-4-15-8-2 4-5 7-10 9z" fill={color} />
      );
    default:
      return <path d="M28 28c0-8 5-12 12-12s12 4 12 12c-2-3-6-5-12-5s-10 2-12 5z" fill={color} />;
  }
}

export function ClassAvatar({ look, className = "" }: { look: AvatarLook; className?: string }) {
  return (
    <svg
      viewBox="0 0 80 60"
      className={className}
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
    >
      {look.style === "long" && <Hair style="long" color={look.hair} />}
      <path d="M14 60c2-11 12-17 26-17s24 6 26 17z" fill={look.shirt} />
      <path d="M35 37h10v8c-2 2-8 2-10 0z" fill={look.skin} />
      <ellipse cx="40" cy="29" rx="11.5" ry="12.5" fill={look.skin} />
      {look.style !== "long" && <Hair style={look.style} color={look.hair} />}
      {look.style === "long" && (
        <path d="M28 29c0-8 5-13 12-13s12 5 12 13c-4-4-8-6-12-6s-8 2-12 6z" fill={look.hair} />
      )}
      <circle cx="35.5" cy="30" r="1.3" fill="#14213d" />
      <circle cx="44.5" cy="30" r="1.3" fill="#14213d" />
      <path
        d="M36.5 35.5c2 1.6 5 1.6 7 0"
        stroke="#14213d"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      {look.glasses && (
        <g stroke="#14213d" strokeWidth="1.1" fill="none">
          <circle cx="35.5" cy="30" r="3.6" />
          <circle cx="44.5" cy="30" r="3.6" />
          <path d="M39.1 30h1.8" />
        </g>
      )}
    </svg>
  );
}

/** The teacher tile: a portrait in front of a whiteboard. */
export function TeacherIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 90"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="120" height="90" fill="#e6f6ef" />
      <rect x="10" y="10" width="62" height="38" rx="3" fill="#ffffff" stroke="#9fd8c0" strokeWidth="2" />
      <path d="M17 21h34M17 29h44M17 37h26" stroke="#04815b" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="98" cy="20" r="7" fill="#f2a40f" opacity="0.85" />
      <g transform="translate(26 30)">
        <ClassAvatarGroup />
      </g>
    </svg>
  );
}

function ClassAvatarGroup() {
  return (
    <g>
      <path d="M28 30c0-11 7-18 16-18s16 7 16 18v26c-4 3-8 3-11 0V34H39v22c-3 3-7 3-11 0z" fill="#2b1d16" />
      <path d="M10 60c3-13 16-20 34-20s31 7 34 20z" fill="#04815b" />
      <path d="M38 33h12v10c-2 3-10 3-12 0z" fill="#c98b62" />
      <ellipse cx="44" cy="25" rx="13" ry="14.5" fill="#d9a07a" />
      <path d="M31 24c0-10 6-15 13-15s13 5 13 15c-4-5-9-7-13-7s-9 2-13 7z" fill="#2b1d16" />
      <circle cx="39" cy="26" r="1.5" fill="#14213d" />
      <circle cx="49" cy="26" r="1.5" fill="#14213d" />
      <g stroke="#14213d" strokeWidth="1.2" fill="none">
        <circle cx="39" cy="26" r="4" />
        <circle cx="49" cy="26" r="4" />
        <path d="M43 26h2" />
      </g>
      <path d="M40 32.5c2.4 2 5.6 2 8 0" stroke="#14213d" strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </g>
  );
}
