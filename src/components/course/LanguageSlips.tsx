import { Icon } from "@/components/Icon";
import { SectionHeader } from "@/components/ui-bits";
import type { LanguageCourse } from "@/lib/basic-language-courses";

const TONES = [
  "bg-tile-blue",
  "bg-tile-saffron",
  "bg-tile-green",
  "bg-tile-red",
  "bg-tile-violet",
] as const;

/** Where speakers of one language get stuck: their sentence, the slip, the fix. */
export function LanguageSlips({ course: c }: { course: LanguageCourse }) {
  return (
    <section className="section bg-white" id="slips" aria-labelledby="slips-title">
      <div className="container-x">
        <SectionHeader
          eyebrow={`From ${c.name}`}
          eyebrowTone="coral"
          title={<span id="slips-title">{`Where ${c.name} speakers get stuck`}</span>}
          subtitle={c.slipsIntro}
        />
        <ul className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.slips.map((s, i) => (
            <li key={s.right} className="flex flex-col overflow-hidden rounded-3xl bg-paper">
              <p
                lang={c.lang}
                className={`px-5 py-4 font-display text-xl font-extrabold leading-snug text-white ${TONES[i % TONES.length]}`}
              >
                {s.native}
              </p>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <p className="text-[15px] text-ink/75">
                  Word by word: <s className="decoration-coral-deep decoration-2">{s.wrong}</s>
                </p>
                <p className="flex items-start gap-2 font-display text-lg font-extrabold leading-snug text-ink">
                  <Icon name="check" size={20} className="mt-0.5 shrink-0 text-brand-deep" />
                  <span>{s.right}</span>
                </p>
                <p className="mt-auto text-sm text-ink/80">{s.why}</p>
              </div>
            </li>
          ))}
          <li className="rounded-3xl bg-amber-soft p-5">
            <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-ink">
              <Icon name="mic" size={20} /> Sounds to work on
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/85">{c.sounds}</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
