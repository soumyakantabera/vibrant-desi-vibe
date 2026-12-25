import { BrochureBand } from "@/components/Brochure";
import { Link } from "@tanstack/react-router";

import { Layout } from "@/components/Layout";
import { ConsultCta } from "@/components/ConsultCta";
import { Icon, type IconName } from "@/components/Icon";
import { tone } from "@/lib/tones";

const WA = "Hi, I found an old Learn With Smile page and I'd like to book a consultation.";

const NEXT: { icon: IconName; title: string; line: string; to: string; hash?: string }[] = [
  {
    icon: "chart",
    title: "Check your level",
    line: "Five minutes, in English. The result names the course that fits.",
    to: "/english-speaking-level-test",
  },
  {
    icon: "translate",
    title: "Learn from Hindi or Bengali",
    line: "Basic Spoken English: the teacher explains in Hindi or Bengali and you speak in English.",
    to: "/course-spoken-english",
    hash: "learn-from",
  },
  {
    icon: "book",
    title: "All five courses",
    line: "Fees, classes a week and who each one is for, on one page.",
    to: "/english-class-fees-india",
    hash: "fees",
  },
];

/**
 * One page for every address whose offer closed in December 2026 (the
 * medium and daytime-batch pages). Each path is in NOINDEX_PATHS: the
 * page still opens for anyone holding the link and stays crawlable, so search
 * engines see `noindex, follow`; it is out of the sitemap, the llms files and
 * every internal link. Keep live until at least March 2027.
 */
// `path` is kept so each route names its address; the page itself is the same.
export function ClosedPage(_props: { path: string }) {
  return (
    <Layout waMessage={WA}>
      <section className="hero-teal relative">
        <div className="container-x pt-10 pb-12 md:py-20 text-cream">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-5xl text-cream leading-[1.1]">
              This page has <span className="text-sunshine">closed</span>
            </h1>
            <p className="mt-5 text-lg text-white/95">
              The course you are looking for has a new page: Basic Spoken English, explained in
              Hindi or Bengali, for learners 16+.
            </p>
            <div className="mt-7">
              <ConsultCta tone="dark" chatMessage={WA} facts={false} levelTest />
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <h2 className="section-title">Where to go next</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {NEXT.map(({ icon, title, line, to, hash }, i) => {
              const t = tone(i);
              return (
                <li key={title}>
                  <Link
                    to={to}
                    hash={hash}
                    className={`flex h-full gap-4 rounded-2xl p-5 md:flex-col ${t.soft} hover:opacity-90`}
                  >
                    <span
                      aria-hidden="true"
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${t.solid}`}
                    >
                      <Icon name={icon} size={20} />
                    </span>
                    <span>
                      <span className="flex items-center gap-1 font-display text-lg font-extrabold text-ink">
                        {title} <Icon name="arrow-right" size={16} />
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-ink/80">{line}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <BrochureBand />
    </Layout>
  );
}
