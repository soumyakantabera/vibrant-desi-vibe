import { Link } from "@tanstack/react-router";
import { COMPARE_BLURB, COMPARE_REVISED, MARKET_COMPARE } from "@/lib/compare";
import { TrademarkNotice } from "@/components/ProviderMark";

const STACK_LABEL =
  "max-sm:before:block max-sm:before:text-xs max-sm:before:font-semibold max-sm:before:text-ink/60 max-sm:before:content-[attr(data-label)]";

/**
 * Dated 2026 online fee + format table. Same numbers as the institutes guide.
 * A plain article table: our row is lightly tinted, every other row is equal.
 * Below 640px each row stacks, with its column names shown via CSS.
 */
export function CompareDiff() {
  return (
    <aside className="mt-12 border-t border-border pt-10" data-compare="2026-online">
      <p className="text-sm text-ink/60">
        Online institutes, 2026 · <time dateTime={COMPARE_REVISED}>{COMPARE_BLURB}</time>
      </p>
      <h2 className="mt-1 font-display text-2xl font-bold leading-snug text-ink md:text-[1.75rem]">
        Us vs PlanetSpark, EngVarta, Cambly and the rest
      </h2>
      <p className="mt-3 text-ink/90 leading-relaxed">
        PlanetSpark is live 1:1 for <strong>kids 4–13</strong> (₹13,000–₹65,000/course, a free demo
        class). We are live small-batch for <strong>adults 15+</strong> from ₹1,199/month. Full
        table:{" "}
        <Link to="/english-institute-comparison-india" className="article-link">
          compare institutes, 2026
        </Link>
        .
      </p>
      <div className="mt-5 overflow-x-auto rounded-lg border border-border bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-paper text-ink max-sm:sr-only">
            <tr className="border-b border-border">
              <th scope="col" className="px-4 py-2.5 font-display font-semibold">
                Provider
              </th>
              <th scope="col" className="px-4 py-2.5 font-display font-semibold">
                Fee
              </th>
              <th scope="col" className="px-4 py-2.5 font-display font-semibold">
                Format
              </th>
            </tr>
          </thead>
          <tbody className="max-sm:block">
            {MARKET_COMPARE.map((row) => (
              <tr
                key={row.name}
                className={`border-t border-border align-top first:border-t-0 max-sm:block max-sm:py-3 ${
                  row.us ? "bg-brand-soft/50" : ""
                }`}
              >
                <th
                  scope="row"
                  className="px-4 py-2.5 font-display font-semibold text-ink max-sm:block max-sm:py-1"
                >
                  {row.name}
                  {row.us && (
                    <span className="ml-1.5 text-xs font-normal text-brand-deep">(us)</span>
                  )}
                  <span className="mt-0.5 block text-xs font-normal text-ink/70">{row.extra}</span>
                </th>
                <td
                  data-label="Fee"
                  className={`px-4 py-2.5 text-ink/90 max-sm:block max-sm:py-1 ${STACK_LABEL}`}
                >
                  {row.fee}
                </td>
                <td
                  data-label="Format"
                  className={`px-4 py-2.5 text-ink/90 max-sm:block max-sm:py-1 ${STACK_LABEL}`}
                >
                  {row.batch}. {row.session}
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
