/**
 * Placeholder people for the homepage class snapshot: flat SVG portraits of
 * Indian learners and a teacher, in the theme colours. They are
 * illustrations, not real people, so they never pass for a photo of someone.
 */
export type AvatarHair = "short" | "wavy" | "braid" | "bun" | "curly" | "side";
export type AvatarOutfit = "kurta" | "shirt" | "dupatta" | "saree" | "tee" | "hoodie";

export type AvatarLook = {
  skin: string;
  hair: string;
  /** Main garment colour. */
  shirt: string;
  /** Trim, dupatta or saree pallu colour. */
  accent?: string;
  style: AvatarHair;
  outfit?: AvatarOutfit;
  glasses?: boolean;
  bindi?: boolean;
  earrings?: boolean;
  mustache?: boolean;
  beard?: boolean;
  speaking?: boolean;
  headphones?: boolean;
};

const INK = "#14213d";

/** Hair that falls behind the shoulders, drawn before the body. */
function BackHair({ style, color }: { style: AvatarHair; color: string }) {
  if (style === "braid")
    return (
      <g fill={color}>
        <path d="M28 30c0-10 5-16 12-16s12 6 12 16v12H28z" />
        <path d="M49 38c3 2 4 6 3 10-1 3-1 6 0 9-2 1-4 1-5-1-1-3 0-6 0-9s-1-6 2-9z" />
        <path d="M48.5 44h4M48 50h4" stroke="rgba(0,0,0,0.25)" strokeWidth="0.8" />
      </g>
    );
  if (style === "wavy")
    return (
      <path
        d="M27 30c0-10 6-16 13-16s13 6 13 16c1 6 3 11 1 16-3 2-6 2-9 0l-1-14H36l-1 14c-3 2-6 2-9 0-2-5 0-10 1-16z"
        fill={color}
      />
    );
  if (style === "bun")
    return (
      <g fill={color}>
        <ellipse cx="40" cy="15" rx="6.5" ry="5.5" />
        <path d="M36 14c2-1 6-1 8 0" stroke="rgba(0,0,0,0.25)" strokeWidth="0.8" fill="none" />
      </g>
    );
  return null;
}

/** Hair over the forehead, drawn after the face. */
function FrontHair({ style, color }: { style: AvatarHair; color: string }) {
  switch (style) {
    case "braid":
    case "wavy":
    case "bun":
      // Centre parting, as most of these styles are worn.
      return (
        <path
          d="M28.2 30c-0.5-9 4.5-14.5 11.8-14.5S52.3 21 51.8 30c-1.5-5-4-8-8.3-9.5L40 18.6l-3.5 1.9C32.2 22 29.7 25 28.2 30z"
          fill={color}
        />
      );
    case "curly":
      return (
        <g fill={color}>
          <circle cx="30.5" cy="24" r="4.6" />
          <circle cx="35" cy="19.5" r="5" />
          <circle cx="41" cy="18" r="5.2" />
          <circle cx="47" cy="20" r="5" />
          <circle cx="50.5" cy="25" r="4.4" />
        </g>
      );
    case "side":
      return (
        <path
          d="M28 29c-0.5-8.5 4.8-13.5 12-13.5 7.6 0 12.6 4.8 12.2 12.5-5-0.6-10-3.2-13.6-7.4-2 3.8-5.6 6.8-10.6 8.4z"
          fill={color}
        />
      );
    default:
      return (
        <path
          d="M28 28.5c0-8 5-12.8 12-12.8s12 4.8 12 12.8c-1-2.6-3-4.4-5.5-5.2-2 1.4-4.5 1.9-7 1.6-4-0.4-6-1.4-7.4-1.8-2 1-3.4 3-4.1 5.4z"
          fill={color}
        />
      );
  }
}

function Outfit({ look }: { look: AvatarLook }) {
  const accent = look.accent ?? "#f2a40f";
  const body = <path d="M13 60c2-11 12-17 27-17s25 6 27 17z" fill={look.shirt} />;
  switch (look.outfit) {
    case "kurta":
      return (
        <g>
          {body}
          {/* Mandarin collar and button placket */}
          <path d="M35 44.5c3 1.6 7 1.6 10 0v3c-3 1.4-7 1.4-10 0z" fill={accent} />
          <path d="M40 47.5V60" stroke={accent} strokeWidth="1.6" />
          <circle cx="40" cy="51" r="0.9" fill="#fff" />
          <circle cx="40" cy="55" r="0.9" fill="#fff" />
        </g>
      );
    case "dupatta":
      return (
        <g>
          {body}
          <path d="M34 44c2 2 10 2 12 0l-1 4c-3 1.5-7 1.5-10 0z" fill="rgba(0,0,0,0.12)" />
          {/* Dupatta over both shoulders */}
          <path d="M18 52c4-6 10-8 15-8l-3 16h-9z" fill={accent} />
          <path d="M62 52c-4-6-10-8-15-8l3 16h9z" fill={accent} />
          <path d="M21 60l10-15M59 60L49 45" stroke="rgba(255,255,255,0.55)" strokeWidth="0.9" />
        </g>
      );
    case "saree":
      return (
        <g>
          {body}
          {/* Blouse neckline and a pallu across the left shoulder */}
          <path d="M34 44c2 2.5 10 2.5 12 0l-1 3.5c-3 1.6-7 1.6-10 0z" fill="rgba(0,0,0,0.15)" />
          <path d="M46 43.5c6 1 12 4 16 9L56 60H40z" fill={accent} />
          <path d="M47 44.5c6 1.2 11 4 14.5 8.4" stroke="#f2a40f" strokeWidth="1.8" fill="none" />
          <path d="M41 59l6-13" stroke="#f2a40f" strokeWidth="1.2" />
        </g>
      );
    case "hoodie":
      return (
        <g>
          {body}
          {/* Hood around the neck and drawstrings */}
          <path d="M30 45c2-3 6-4 10-4s8 1 10 4c-2 3-6 4.5-10 4.5S32 48 30 45z" fill={accent} />
          <path
            d="M37.5 48.5v6M42.5 48.5v6"
            stroke="#ffffff"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <circle cx="37.5" cy="55" r="0.9" fill="#ffffff" />
          <circle cx="42.5" cy="55" r="0.9" fill="#ffffff" />
        </g>
      );
    case "shirt":
      return (
        <g>
          {body}
          {/* Open collar */}
          <path d="M34 44l6 7 6-7-2-1-4 4.5-4-4.5z" fill="#ffffff" />
          <path d="M40 51v9" stroke="rgba(0,0,0,0.18)" strokeWidth="1" />
        </g>
      );
    default:
      return (
        <g>
          {body}
          <path
            d="M34.5 44.2c2.8 2.4 8.2 2.4 11 0"
            stroke="rgba(0,0,0,0.2)"
            strokeWidth="1.4"
            fill="none"
          />
        </g>
      );
  }
}

export function ClassAvatar({
  look,
  className = "",
  width,
  height,
}: {
  look: AvatarLook;
  className?: string;
  width?: number;
  height?: number;
}) {
  const shade = "rgba(0,0,0,0.12)";
  return (
    <svg
      viewBox="0 0 80 60"
      width={width}
      height={height}
      className={className}
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
    >
      <BackHair style={look.style} color={look.hair} />
      <Outfit look={look} />
      {/* Neck */}
      <path d="M35.5 37h9v7.5c-2.4 2-6.6 2-9 0z" fill={look.skin} />
      <path d="M35.5 39.5c3 2 6 2 9 0v2c-3 2-6 2-9 0z" fill={shade} />
      {/* Ears and earrings */}
      <ellipse cx="28.6" cy="30.5" rx="2" ry="2.8" fill={look.skin} />
      <ellipse cx="51.4" cy="30.5" rx="2" ry="2.8" fill={look.skin} />
      {look.earrings && (
        <g fill="#f2a40f">
          <circle cx="28.4" cy="34" r="1" />
          <path d="M26.6 34.8h3.6l-1.8 3z" />
          <circle cx="51.6" cy="34" r="1" />
          <path d="M49.8 34.8h3.6l-1.8 3z" />
        </g>
      )}
      {/* Face */}
      <ellipse cx="40" cy="29.5" rx="11.8" ry="12" fill={look.skin} />
      <FrontHair style={look.style} color={look.hair} />
      {/* Brows */}
      <path
        d="M33.4 26.4c1.3-0.8 3-0.8 4.1-0.1M42.5 26.3c1.1-0.7 2.8-0.7 4.1 0.1"
        stroke={look.hair}
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
      />
      {/* Eyes */}
      <ellipse cx="35.6" cy="30" rx="1.7" ry="2" fill={INK} />
      <ellipse cx="44.4" cy="30" rx="1.7" ry="2" fill={INK} />
      <circle cx="36.1" cy="29.3" r="0.6" fill="#fff" />
      <circle cx="44.9" cy="29.3" r="0.6" fill="#fff" />
      {look.glasses && (
        <g stroke={INK} strokeWidth="1" fill="rgba(255,255,255,0.15)">
          <rect x="31.6" y="26.8" width="7.4" height="5.8" rx="2.2" />
          <rect x="41" y="26.8" width="7.4" height="5.8" rx="2.2" />
          <path d="M39 29h2" fill="none" />
        </g>
      )}
      {/* Nose */}
      <path
        d="M40 32v1.6c0 0.5-0.4 0.7-1 0.7"
        stroke="rgba(0,0,0,0.25)"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
      />
      {/* Cheeks */}
      <ellipse cx="33.4" cy="34" rx="2.2" ry="1.3" fill="#e8735b" opacity="0.3" />
      <ellipse cx="46.6" cy="34" rx="2.2" ry="1.3" fill="#e8735b" opacity="0.3" />
      {look.beard && (
        <path
          d="M29.5 32c0.6 6 5 10 10.5 10s9.9-4 10.5-10c-1.6 3-3.6 4.6-5.5 4.8-2.6-1.4-7.4-1.4-10 0-1.9-0.2-3.9-1.8-5.5-4.8z"
          fill={look.hair}
          opacity="0.85"
        />
      )}
      {look.mustache && (
        <path
          d="M36.2 36.2c1.6-1.2 2.8-1.2 3.8-0.4 1-0.8 2.2-0.8 3.8 0.4-1.6 0.6-6 0.6-7.6 0z"
          fill={look.hair}
        />
      )}
      {/* Mouth */}
      {look.speaking ? (
        <path d="M36.8 36.6c2 3.2 4.4 3.2 6.4 0z" fill="#8f1f36" />
      ) : (
        <path
          d="M36.6 36.6c2 2 4.8 2 6.8 0"
          stroke="#8f1f36"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />
      )}
      {look.bindi && <circle cx="40" cy="25.6" r="0.8" fill="#cc3a55" />}
      {look.headphones && (
        <g>
          <path
            d="M27.5 31c-1-11 5-17.5 12.5-17.5S53.5 20 52.5 31"
            stroke={INK}
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
          />
          <rect x="25" y="27.5" width="5" height="8" rx="2.2" fill={INK} />
          <rect x="50" y="27.5" width="5" height="8" rx="2.2" fill={INK} />
          <path d="M27 35c0 4 3 6.5 6.5 6.8" stroke={INK} strokeWidth="1" fill="none" />
          <circle cx="34" cy="41.8" r="1.1" fill={INK} />
        </g>
      )}
    </svg>
  );
}

/** The teacher tile: a young teacher in a kurta and dupatta at a whiteboard. */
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
      {/* Whiteboard with a lesson on it */}
      <rect
        x="6"
        y="8"
        width="58"
        height="40"
        rx="3"
        fill="#ffffff"
        stroke="#9fd8c0"
        strokeWidth="2"
      />
      <text
        x="12"
        y="20"
        fontSize="8"
        fontWeight="800"
        fill="#04815b"
        fontFamily="system-ui, sans-serif"
      >
        Hello, I am…
      </text>
      <path
        d="M12 28h40M12 35h32M12 42h22"
        stroke="#9fd8c0"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Plant on the shelf */}
      <path d="M104 46h10l-2 10h-6z" fill="#c84b00" />
      <path
        d="M109 46c-4-6-8-7-10-6 2 3 5 5 10 6zM109 46c3-7 7-9 9-8-1 4-4 6-9 8z"
        fill="#04815b"
      />
      <g transform="translate(20 18) scale(1.25)">
        <ClassAvatar
          width={80}
          height={60}
          look={{
            skin: "#c98b62",
            hair: "#1c1410",
            shirt: "#04815b",
            accent: "#f2a40f",
            style: "wavy",
            outfit: "dupatta",
            earrings: true,
          }}
        />
      </g>
    </svg>
  );
}
