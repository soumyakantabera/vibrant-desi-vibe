import { Link } from "@tanstack/react-router";

import { Icon, type IconName } from "@/components/Icon";
import { LEVEL_TEST_LANG_PATHS } from "@/lib/level-test-i18n";
import { tone } from "@/lib/tones";

/**
 * "Not sure where to start?" card after every article and guide: warm amber
 * box, coloured chunky buttons. Three buttons open the same free test in English, Hindi or
 * Bengali; the result goes to WhatsApp.
 */
const LINKS: {
  to: string;
  label: string;
  lang?: string;
  icon: IconName;
  tone: number;
}[] = [
  { to: LEVEL_TEST_LANG_PATHS.en, label: "Take the test", icon: "target", tone: 0 },
  {
    to: LEVEL_TEST_LANG_PATHS.hi,
    label: "हिंदी में टेस्ट दें",
    lang: "hi-IN",
    icon: "languages",
    tone: 1,
  },
  {
    to: LEVEL_TEST_LANG_PATHS.bn,
    label: "বাংলায় টেস্ট দিন",
    lang: "bn-IN",
    icon: "languages",
    tone: 3,
  },
];

export function LevelTestPromo() {
  return (
    <aside
      aria-labelledby="level-test-promo"
      className="container-x max-w-3xl"
      data-cta-location="level_test_promo"
    >
      <div className="rounded-2xl border-2 border-sunshine/50 bg-amber-soft p-5 md:p-6">
        <h2
          id="level-test-promo"
          className="text-lg font-extrabold leading-tight text-ink md:text-xl"
        >
          Not sure where to start?
        </h2>
        <p className="mt-1 text-sm text-ink/80">
          Take the free 1-minute speaking level test. 5 taps, your level and the one course that
          fits. Your result goes straight to WhatsApp.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {LINKS.map((l) => {
            const t = tone(l.tone);
            return (
              <Link
                key={l.to}
                to={l.to}
                lang={l.lang}
                className={`flex min-h-[56px] items-center gap-3 rounded-2xl border-2 border-b-[5px] bg-white px-3 py-2.5 text-sm font-display font-bold text-ink transition-[transform,border-width] active:translate-y-[3px] active:border-b-2 ${t.border}`}
              >
                <span className="flex-1">{l.label}</span>
                <Icon name="arrow-right" size={16} className={t.text} />
              </Link>
            );
          })}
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
