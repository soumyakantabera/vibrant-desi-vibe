import { useEffect, useState } from "react";
import type { NativeSection } from "@/components/CoursePage";
import { Icon } from "@/components/Icon";
import { WaButton } from "@/components/ui-bits";

/**
 * Learn from Hindi or Bengali: pick a language, see one sentence move from
 * that language's word order to English order, then the course facts in the
 * same language. Both language blocks stay in the HTML with their own ids
 * (#hindi, #bengali), so the old per-language addresses land on them.
 */
type Part = { text: string; role: "who" | "what" | "action" };
const ROLE = {
  who: { label: "Who", cls: "bg-tile-blue", x: [50, 50] },
  what: { label: "What", cls: "bg-tile-saffron", x: [150, 250] },
  action: { label: "Action", cls: "bg-tile-green", x: [250, 150] },
} as const;
const STROKE = {
  who: "var(--tile-blue)",
  what: "var(--tile-saffron)",
  action: "var(--tile-green)",
};

const SENTENCE: Record<NativeSection["lang"], Part[]> = {
  hi: [
    { text: "हम", role: "who" },
    { text: "चाय", role: "what" },
    { text: "पीते हैं", role: "action" },
  ],
  bn: [
    { text: "আমরা", role: "who" },
    { text: "চা", role: "what" },
    { text: "খাই", role: "action" },
  ],
};
const ENGLISH: Part[] = [
  { text: "We", role: "who" },
  { text: "drink", role: "action" },
  { text: "tea", role: "what" },
];
const NAME = { hi: "Hindi", bn: "Bengali" } as const;
const SELF = { hi: "हिंदी", bn: "বাংলা" } as const;

function Row({ parts, lang }: { parts: Part[]; lang: string }) {
  return (
    <p className="grid grid-cols-3 gap-2" lang={lang}>
      {parts.map((p) => (
        <span
          key={p.role}
          className={`flex min-h-16 flex-col items-center justify-center rounded-xl px-1 py-2 text-center text-white ${ROLE[p.role].cls}`}
        >
          <span className="font-display text-lg font-extrabold leading-tight md:text-2xl">
            {p.text}
          </span>{" "}
          <span className="text-xs font-semibold" lang="en">
            {ROLE[p.role].label}
          </span>
        </span>
      ))}
    </p>
  );
}

function Swap({ lang }: { lang: NativeSection["lang"] }) {
  return (
    <figure className="rounded-3xl bg-white p-4 md:p-6">
      <figcaption className="font-display text-lg font-extrabold text-ink">
        {`One sentence, from ${NAME[lang]} to English`}
      </figcaption>
      <div className="mt-4">
        <Row parts={SENTENCE[lang]} lang={lang} />
        <svg
          viewBox="0 0 300 48"
          preserveAspectRatio="none"
          className="block h-12 w-full"
          aria-hidden="true"
        >
          {(["who", "what", "action"] as const).map((r) => {
            const [a, b] = ROLE[r].x;
            return (
              <path
                key={r}
                d={`M${a},0 C${a},24 ${b},24 ${b},48`}
                fill="none"
                stroke={STROKE[r]}
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>
        <Row parts={ENGLISH} lang="en" />
      </div>
      <p className="mt-4 text-[15px] leading-snug text-ink/85">
        {`${NAME[lang]} puts the action last. English puts it in the middle. Your teacher explains the change in ${NAME[lang]}; you say the English sentence.`}
      </p>
    </figure>
  );
}

function Fade({ lang }: { lang: NativeSection["lang"] }) {
  // Drawn as a shape, without numbers: the mix depends on the batch.
  return (
    <figure className="mt-4 rounded-3xl bg-white p-4 md:p-6">
      <figcaption className="font-display text-lg font-extrabold text-ink">
        {`Less ${NAME[lang]}, more English, month by month`}
      </figcaption>
      <svg
        viewBox="0 0 300 90"
        preserveAspectRatio="none"
        className="mt-3 h-24 w-full rounded-xl"
        role="img"
        aria-label={`${NAME[lang]} explanations shrink and English grows from month 1 to month 6`}
      >
        <rect width="300" height="90" fill="var(--tile-green)" />
        <path
          d="M0,0 H300 V8 C200,12 120,46 0,54 Z"
          fill="var(--amber-soft)"
          stroke="#fff"
          strokeWidth="2"
        />
      </svg>
      <div className="mt-1 flex justify-between text-xs text-ink/75">
        <span>Month 1</span> <span>Month 6</span>
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink/85">
        <li className="inline-flex items-center gap-2">
          <span
            className="h-3.5 w-3.5 rounded border border-ink/20 bg-amber-soft"
            aria-hidden="true"
          />
          {`Explained in ${NAME[lang]}`}
        </li>
        <li className="inline-flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded bg-tile-green" aria-hidden="true" />
          In English
        </li>
      </ul>
      <p className="mt-2 text-xs text-ink/70">
        An illustration. The teacher sets the mix for your batch.
      </p>
    </figure>
  );
}

/** The two pictures for one language, for its own course page. */
export function LanguageVisuals({ lang }: { lang: NativeSection["lang"] }) {
  return (
    <section
      className="section bg-bolo-mint/50"
      aria-label={`From ${NAME[lang]} to English, in pictures`}
    >
      <div className="container-x grid items-start gap-4 lg:grid-cols-2 lg:gap-6">
        <Swap lang={lang} />
        <div className="-mt-4">
          <Fade lang={lang} />
        </div>
      </div>
    </section>
  );
}

export function LanguageBridge({ native }: { native: NativeSection[] }) {
  // null until the page is live: the prerendered HTML shows every language.
  const [lang, setLang] = useState<NativeSection["lang"] | null>(null);
  useEffect(() => {
    const pick = () => {
      const hit = native.find((n) => `#${n.anchor}` === window.location.hash);
      setLang((cur) => hit?.lang ?? cur ?? native[0].lang);
      if (hit)
        window.requestAnimationFrame(() =>
          document.getElementById("learn-from")?.scrollIntoView({ block: "start" }),
        );
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [native]);

  return (
    <section
      id="learn-from"
      aria-labelledby="learn-from-title"
      className="section scroll-mt-32 bg-bolo-mint/50"
    >
      <div className="container-x">
        <h2 id="learn-from-title" className="section-title font-bold text-ink">
          Learn English from Hindi or Bengali
        </h2>
        <p className="mt-3 max-w-2xl text-ink/85 md:text-lg">
          The teacher explains in your language. You speak in English.
        </p>
        <div className="mt-5 flex gap-2" role="group" aria-label="Choose your language">
          {native.map((n) => (
            <button
              key={n.lang}
              type="button"
              aria-pressed={lang === n.lang}
              onClick={() => setLang(n.lang)}
              className={`min-h-[48px] rounded-full px-5 font-display font-extrabold transition-colors ${
                lang === n.lang
                  ? "bg-brand-deep text-white"
                  : "bg-white text-ink hover:bg-brand-soft"
              }`}
            >
              {NAME[n.lang]} · <span lang={n.lang}>{SELF[n.lang]}</span>
            </button>
          ))}
        </div>

        {native.map((n) => (
          <div
            key={n.lang}
            id={n.anchor}
            hidden={lang !== null && lang !== n.lang}
            className="mt-6 scroll-mt-32"
          >
            <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
              <div>
                <Swap lang={n.lang} />
                <Fade lang={n.lang} />
              </div>
              <div lang={n.lang} className="rounded-3xl bg-white p-5 md:p-7">
                <h3 className="font-display text-2xl font-extrabold leading-snug text-ink">
                  {n.heading}
                </h3>
                <p className="mt-3 leading-relaxed text-ink/85">{n.intro}</p>
                <ul className="mt-4 grid gap-2.5">
                  {n.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-ink/85">
                      <Icon name="check" size={20} className="mt-0.5 shrink-0 text-bolo-teal" />
                      {p}
                    </li>
                  ))}
                </ul>
                <dl className="mt-5 grid gap-4 border-t border-ink/10 pt-5">
                  {n.faqs.map((f) => (
                    <div key={f.q}>
                      <dt className="font-bold text-ink">{f.q}</dt>
                      <dd className="mt-1 text-ink/80">{f.a}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={`/course-spoken-english-${n.anchor}`}
                  lang="en"
                  className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-bold text-bolo-teal hover:underline"
                >
                  {`Basic Spoken English, ${NAME[n.lang]} to English`}
                  <Icon name="arrow-right" size={16} />
                </a>
                <div className="mt-4">
                  <WaButton message={n.waMessage} variant="wa" size="lg" goal={`native_${n.lang}`}>
                    {n.cta}
                  </WaButton>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
