import { Link } from "@tanstack/react-router";

import { Layout } from "@/components/Layout";
import { ConsultCta } from "@/components/ConsultCta";
import { Icon, type IconName } from "@/components/Icon";
import { PAGES } from "@/lib/seo";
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
    title: "Hindi or Bengali help",
    line: "Communication Fundamentals: the teacher can explain in Hindi or Bengali when you are stuck.",
    to: "/course-communication-fundamentals",
    hash: "hindi-bengali-support",
  },
  {
    icon: "book",
    title: "All four courses",
    line: "Fees, classes a week and who each one is for, on one page.",
    to: "/english-class-fees-india",
    hash: "fees",
  },
];

/**
 * One page for every address whose offer closed in December 2026 (the Hindi,
 * Bengali, medium and homemaker pages). Each path is in NOINDEX_PATHS: the
 * page still opens for anyone holding the link and stays crawlable, so search
 * engines see `noindex, follow`; it is out of the sitemap, the llms files and
 * every internal link. Keep live until at least March 2027.
 */
export function ClosedPage({ path }: { path: string }) {
  const page = PAGES[path];
  return (
    <Layout waMessage={WA}>
      <section className="hero-teal relative">
        <div className="container-x pt-10 pb-12 md:py-20 text-cream">
          <div className="max-w-3xl">
            <span className="eyebrow eyebrow-white">{page.shortTitle}</span>
            <h1 className="mt-4 text-3xl md:text-5xl text-cream leading-[1.1]">
              This page has <span className="text-sunshine">closed</span>
            </h1>
            <p className="mt-5 text-lg text-white/95">
              Classes are now in English for adults 18+. Existing learners finish as promised.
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
    </Layout>
  );
}
