import { Icon } from "@/components/Icon";
import { SmartImage } from "@/components/SmartImage";
import { ADMISSION } from "@/lib/fees";
import { IMG } from "@/lib/images";
import { withBasePath } from "@/lib/site-path";

/**
 * The course brochure, in the middle of every page. The PDF is the programme
 * deck (December 2026) without its speaker notes: replace the file when a fee
 * or a course changes, and the two page pictures in src/assets with it.
 *
 * - `BrochureBand`: a section of its own, between two sections.
 * - `BrochureCard`: inside an article, between two headings.
 */
const BROCHURE_PDF = "/brochure/learn-with-smile-brochure.pdf";
const BROCHURE_SIZE = "13 pages, PDF, 2 MB";

const HEADING = "Take the course brochure with you";

/** The section behind the card. "auto" is for a parent that colours its own bands. */
const BAND = {
  soft: { band: "bg-brand-soft", card: "bg-white" },
  auto: { band: "", card: "bg-brand-soft" },
} as const;

function Pages() {
  return (
    <div className="relative mx-auto aspect-[16/11] w-full max-w-[18rem] md:max-w-none">
      <div className="absolute right-0 top-0 w-[82%] rotate-3">
        <SmartImage
          src={IMG.brochureCourses}
          className="w-full rounded-xl shadow-md"
          ratio="16/9"
          sizes="(min-width: 768px) 24rem, 15rem"
        />
      </div>
      <div className="absolute bottom-0 left-0 w-[82%] -rotate-2">
        <SmartImage
          src={IMG.brochureCover}
          className="w-full rounded-xl shadow-xl"
          ratio="16/9"
          sizes="(min-width: 768px) 24rem, 15rem"
        />
      </div>
    </div>
  );
}

function Words({ compact = false }: { compact?: boolean }) {
  return (
    <div className="min-w-0">
      {compact ? (
        // Not a heading: it sits between two headings of the article.
        <p className="font-display text-xl font-extrabold leading-snug text-ink">{HEADING}</p>
      ) : (
        <h2 className="section-title text-ink">{HEADING}</h2>
      )}
      <p className="mt-2 text-sm leading-relaxed text-ink/85 md:text-base">
        All five courses side by side: who each one is for, what you learn, the monthly exam and the
        fees.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-ink/85">
        Monthly courses have a one-time {ADMISSION.display} admission. GDPI has no admission fee.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <a
          href={withBasePath(BROCHURE_PDF)}
          target="_blank"
          rel="noopener"
          className="btn btn-brochure"
          data-cta-goal="brochure"
        >
          <Icon name="brochure" size={24} variant="fill" /> Open the brochure
        </a>
        <span className="text-sm text-ink/75">{BROCHURE_SIZE}</span>
      </div>
    </div>
  );
}

export function BrochureBand({ on = "soft" }: { on?: keyof typeof BAND }) {
  const look = BAND[on];
  return (
    <section className={`section-tight ${look.band}`} data-cta-location="brochure" lang="en-IN">
      <div className="container-x">
        <div
          className={`grid items-center gap-6 rounded-2xl p-5 md:grid-cols-[1fr_1.3fr] md:gap-10 md:p-8 ${look.card}`}
        >
          <Pages />
          <Words />
        </div>
      </div>
    </section>
  );
}

export function BrochureCard() {
  return (
    <aside
      className="mt-10 grid items-center gap-5 rounded-2xl bg-brand-soft p-5 sm:grid-cols-[1fr_1.4fr] md:p-6"
      data-cta-location="brochure"
      aria-label="Course brochure"
      lang="en-IN"
    >
      <Pages />
      <Words compact />
    </aside>
  );
}
