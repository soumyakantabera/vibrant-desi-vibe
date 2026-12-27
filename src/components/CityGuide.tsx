import { GuidePage } from "@/components/GuidePage";
import { Icon, type IconName } from "@/components/Icon";
import { tone } from "@/lib/tones";
import { IMG } from "@/lib/images";
import { cityBody, cityFromFee, getCity } from "@/lib/cities";
import { cityPage } from "@/lib/city-seo";
import { revised } from "@/lib/page-dates";

export function CityGuide({ slug }: { slug: string }) {
  const city = getCity(slug);
  const page = revised(city.path, cityPage(city));
  return (
    <GuidePage
      eyebrow={city.name}
      breadcrumb={`Spoken English classes in ${city.name}`}
      h1={
        <>
          Spoken English classes in <span className="text-sunshine">{city.name}</span>, live online
        </>
      }
      standfirst={city.hero}
      shortAnswer={`${city.short} Learn With Smile teaches ${city.name} live online from Kolkata: about 6 learners, the same teacher, from ${cityFromFee(city)}.`}
      heroImage={IMG.groupClass}
      heroAlt={`${city.name} learners in a live online English class`}
      lastUpdated={page.dateModified}
      body={cityBody(city)}
      packageBand={city.courses === "all"}
      beforeBody={
        <CityFacts name={city.name} from={cityFromFee(city)} english={city.courses === "english"} />
      }
      faqs={page.faqs ?? []}
      faqTitle={`Questions about spoken English in ${city.name}`}
      waMessage={`Hi, I'm from ${city.name} and I'd like to book a consultation.`}
      ctaTitle={`Book a consultation from ${city.name}`}
      ctaBody="A teacher hears your English and suggests one course. Same fee everywhere in India."
    />
  );
}

/**
 * Fact row at the top of a city page: four flat tinted chips. No booking
 * button here: the hero already carries Book a consultation.
 */
function CityFacts({ name, from, english }: { name: string; from: string; english: boolean }) {
  const facts: [IconName, string][] = [
    ["rupee", `From ${from}, taxes included`],
    ["users", "About 6 learners, same teacher"],
    ["globe", "Live online; office in Kolkata"],
    ["clock", english ? "36 or 48 sessions, 70 minutes each" : "36 or 48 sessions, 3 a week"],
  ];
  return (
    <div className="mb-8">
      <p className="font-display font-extrabold leading-snug text-ink">
        Learning English in {name}?
      </p>
      <p className="mt-1 text-sm leading-relaxed text-ink/80">
        There is no centre to travel to. You join a live batch from home.
      </p>
      <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {facts.map(([icon, label], i) => {
          const t = tone(i);
          return (
            <li
              key={label}
              className={`flex flex-col gap-2 rounded-2xl p-3 text-sm font-display font-bold leading-snug text-ink ${t.soft}`}
            >
              <span
                aria-hidden="true"
                className={`grid h-9 w-9 place-items-center rounded-xl ${t.solid}`}
              >
                <Icon name={icon} size={19} />
              </span>
              {label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
