import { Link, type LinkProps } from "@tanstack/react-router";
import { Icon, type IconName } from "./Icon";

/**
 * The facts in a page head, the same on every page: one card. Its white top
 * says what a learner gets (HeroPoints), its coloured foot gives four facts
 * (HeroStats), and the buttons follow. Both are plain list text, so search
 * engines and AI assistants read the same facts as the visitor.
 *
 * Put them in a `hero-copy` column, HeroPoints straight before HeroStats: on
 * phones the facts are four separate tiles above the buttons and the white part moves under
 * them, so Book a consultation stays on the first screen.
 */
export type HeroPoint = {
  icon?: IconName;
  /** A person's photo in place of the icon; `lead` is then their name. */
  photo?: string;
  /** Two to four words in bold. */
  lead: string;
  /** One short line, 45 characters at most. It reads on from the lead. */
  rest: string;
  /** Makes the lead a link. */
  to?: LinkProps["to"];
};

export type HeroStat = {
  /** What people look for, e.g. "From ₹1,199" or "Office English". At most 14 characters: one line. */
  value: string;
  /** What it means for the learner, read straight after it. At most 40 characters: two lines on a phone. */
  label: string;
};

/** Solid tile colours in one order, so each benefit matches the number under it. */
const TILE_BG = ["bg-tile-blue", "bg-tile-violet", "bg-tile-red", "bg-tile-saffron"];

const COLS: Record<number, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
};

/** The top of the card: what a learner gets, as icon, bold lead and one short line. */
export function HeroPoints({ items }: { items: readonly HeroPoint[] }) {
  return (
    <ul
      className={`hero-points mt-5 grid max-w-2xl divide-y divide-ink/10 rounded-2xl bg-white px-4 shadow-xl sm:divide-x sm:divide-y-0 sm:rounded-b-none sm:px-0 sm:shadow-none ${COLS[items.length] ?? COLS[3]}`}
    >
      {items.map((p, i) => (
        <li
          key={p.lead}
          className="flex min-w-0 items-center gap-3 py-3 sm:flex-col sm:items-start sm:gap-2 sm:px-3 sm:py-3.5"
        >
          {p.photo ? (
            <img
              src={p.photo}
              alt={p.lead}
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 rounded-full object-cover object-top"
            />
          ) : (
            <span
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white! ${TILE_BG[i % TILE_BG.length]}`}
              aria-hidden="true"
            >
              <Icon name={p.icon ?? "check"} size={22} />
            </span>
          )}
          <span className="min-w-0">
            <strong className="block font-display text-base font-extrabold leading-tight text-ink!">
              {p.to ? (
                <Link to={p.to} className="text-brand-deep! underline underline-offset-4">
                  {p.lead}
                </Link>
              ) : (
                p.lead
              )}
            </strong>{" "}
            <span className="mt-0.5 block text-xs font-medium leading-snug text-ink/75!">
              {p.rest}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The foot of the card: four facts in the words people search
    (src/lib/hero-facts.ts), never a count of our own courses or pages. On phones
    it stands alone above the buttons. */
export function HeroStats({ items, label }: { items: readonly HeroStat[]; label: string }) {
  return (
    <ul
      className="hero-stats mt-5 grid max-w-2xl grid-cols-2 gap-2 sm:mt-0 sm:grid-cols-4 sm:gap-0 sm:overflow-hidden sm:rounded-b-2xl sm:shadow-xl"
      aria-label={label}
    >
      {items.map((s, i) => (
        <li
          key={s.label}
          className={`min-w-0 rounded-xl px-3 py-3 text-white sm:rounded-none ${TILE_BG[i % TILE_BG.length]}`}
        >
          <strong className="block font-display text-base font-extrabold leading-tight text-white! xl:text-lg">
            {s.value}
          </strong>{" "}
          <span className="mt-1 block text-xs font-medium leading-snug text-white!">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}
