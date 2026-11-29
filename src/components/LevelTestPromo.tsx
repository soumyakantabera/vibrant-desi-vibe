import { Link } from "@tanstack/react-router";

import { Icon } from "@/components/Icon";
import { LEVEL_TEST_LANG_PATHS } from "@/lib/level-test-i18n";

/**
 * "Not sure where to start?" box after every article and guide. Three links
 * open the same free test in English, Hindi or Bengali; the result goes to
 * WhatsApp. Plain bordered box, same as the other call-outs in an article.
 */
const LINKS: { to: string; label: string; lang?: string }[] = [
  { to: LEVEL_TEST_LANG_PATHS.en, label: "Take the test" },
  { to: LEVEL_TEST_LANG_PATHS.hi, label: "हिंदी में टेस्ट दें", lang: "hi-IN" },
  { to: LEVEL_TEST_LANG_PATHS.bn, label: "বাংলায় টেস্ট দিন", lang: "bn-IN" },
];

export function LevelTestPromo() {
  return (
    <aside
      aria-labelledby="level-test-promo"
      className="container-x max-w-3xl"
      data-cta-location="level_test_promo"
    >
      <div className="rounded-lg border border-border bg-paper p-5 md:p-6">
        <h2 id="level-test-promo" className="font-display text-lg font-bold text-ink md:text-xl">
          Not sure where to start?
        </h2>
        <p className="mt-1 text-ink/85">
          Take the free 1-minute speaking level test. 5 taps, your level and the one course that
          fits. Your result goes straight to WhatsApp.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {LINKS.map((l, i) => (
            <Link
              key={l.to}
              to={l.to}
              lang={l.lang}
              className={`btn btn-sm ${i === 0 ? "btn-primary" : "btn-outline"}`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}

/**
 * The small see-through level-test button beside the WhatsApp buttons in the
 * hero of the course pages and the courses hub — secondary to WhatsApp.
 */
export function LevelTestButton({ className = "" }: { className?: string }) {
  return (
    <Link
      to={LEVEL_TEST_LANG_PATHS.en}
      className={`btn btn-sm border-2 border-white/55 bg-white/10 text-white hover:bg-white/20 ${className}`}
      data-cta-goal="level_test_open"
    >
      <Icon name="target" size={16} /> Not sure? Level test · 1 min
    </Link>
  );
}
