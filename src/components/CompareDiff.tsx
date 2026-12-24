import { Link } from "@tanstack/react-router";
import { COMPARE_BLURB, COMPARE_REVISED, MARKET_COMPARE } from "@/lib/compare";
import { usePageFee } from "@/lib/use-page-fee";
import { ProviderMark, TrademarkNotice } from "@/components/ProviderMark";
import lwsIcon from "@/assets/brand/lws-icon.svg?url";

/**
 * Official logos (src/assets/logos, supplied by the site owner) beside each
 * provider's name. Rows whose providers have no logo file ("Speak", IELTS
 * shops) keep the plain name — never a redrawn mark.
 */
const LOGOS: Record<string, { slug: string; name: string }[]> = {
  EngVarta: [{ slug: "engvarta", name: "EngVarta" }],
  Cambly: [{ slug: "cambly", name: "Cambly" }],
  "italki / Preply": [
    { slug: "italki", name: "italki" },
    { slug: "preply", name: "Preply" },
  ],
  PlanetSpark: [{ slug: "planetspark", name: "PlanetSpark" }],
  "British Council Online": [{ slug: "british-council", name: "British Council" }],
  "ELSA / Duolingo / Speak": [
    { slug: "elsa-speak", name: "ELSA Speak" },
    { slug: "duolingo", name: "Duolingo" },
  ],
};

/** Column label shown above each cell when a row stacks on a phone. */
const STACK_LABEL =
  "max-sm:before:block max-sm:before:text-[12px] max-sm:before:font-display max-sm:before:font-bold max-sm:before:uppercase max-sm:before:tracking-wider max-sm:before:text-ink/60 max-sm:before:content-[attr(data-label)]";

/**
 * Dated 2026 online fee + format comparison, as one table. Same numbers as
 * the institutes guide. Our row is tinted green; every other row is equal.
 * Below 640px each row stacks into a card with its column names shown.
 */
export function CompareDiff() {
  const fee = usePageFee();
  return (
    <aside className="mt-10" data-compare="2026-online">
      <p className="text-xs font-display font-extrabold uppercase tracking-[0.14em] text-ink/70">
        Online institutes, 2026 · <time dateTime={COMPARE_REVISED}>{COMPARE_BLURB}</time>
      </p>
      <h2 className="mt-2 font-display text-2xl font-extrabold leading-snug text-ink md:text-[1.75rem]">
        Us vs PlanetSpark, EngVarta, Cambly and the rest
      </h2>
      <p className="mt-2 text-ink/90 leading-relaxed">
        PlanetSpark is live 1:1 for <strong>kids 4–13</strong> (₹13,000–₹65,000/course, with a trial
        class). We are live small-batch for <strong>learners 16+</strong>, {fee.from}. Full table:{" "}
        <Link to="/english-institute-comparison-india" className="article-link">
          compare institutes, 2026
        </Link>
        .
      </p>
      <div
        data-swipe=""
        tabIndex={0}
        role="region"
        aria-label="Comparison table (scrolls sideways)"
        className="mt-5 overflow-x-auto rounded-2xl border border-brand/30 bg-white shadow-md"
      >
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">
            Online English providers in 2026: fee, format and what you get
          </caption>
          <thead className="bg-brand text-white max-sm:sr-only">
            <tr>
              {["Provider", "Fee", "Format", "What you get"].map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="px-4 py-3 font-display font-bold whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="max-sm:block">
            {MARKET_COMPARE.map((row) => (
              <tr
                key={row.name}
                className={`border-t border-border align-top max-sm:block max-sm:py-3 max-sm:first:border-t-0 ${
                  row.us ? "bg-brand-soft" : "even:bg-paper"
                }`}
              >
                <th
                  scope="row"
                  className="px-4 py-3 font-display font-bold text-ink max-sm:block max-sm:py-1"
                >
                  <span className="flex flex-wrap items-center gap-2">
                    {row.us ? (
                      <img
                        src={lwsIcon}
                        alt="Learn With Smile logo"
                        width={24}
                        height={24}
                        className="h-6 w-6 rounded-sm"
                      />
                    ) : (
                      LOGOS[row.name]?.map((l) => (
                        <ProviderMark key={l.slug} slug={l.slug} name={l.name} />
                      ))
                    )}
                  </span>
                  <span className={`mt-1 block ${row.us ? "text-brand-deep" : ""}`}>
                    {row.name}
                    {row.us && (
                      <span className="ml-1 text-xs font-semibold">(us · learners 16+)</span>
                    )}
                  </span>
                </th>
                <td
                  data-label="Fee"
                  className={`px-4 py-3 font-semibold text-ink max-sm:block max-sm:py-1 ${STACK_LABEL}`}
                >
                  {row.us && fee.work ? `${fee.price}, tax incl.` : row.fee}
                </td>
                <td
                  data-label="Format"
                  className={`px-4 py-3 text-ink/90 max-sm:block max-sm:py-1 ${STACK_LABEL}`}
                >
                  {row.batch}
                </td>
                <td
                  data-label="What you get"
                  className={`px-4 py-3 text-ink/90 max-sm:block max-sm:py-1 ${STACK_LABEL}`}
                >
                  {/[.!?]$/.test(row.extra) ? row.extra : `${row.extra}.`} {row.session}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <TrademarkNotice className="mt-3" />
    </aside>
  );
}
