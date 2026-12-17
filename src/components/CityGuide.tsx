import { GuidePage } from "@/components/GuidePage";
import { Icon, type IconName } from "@/components/Icon";
import { tone } from "@/lib/tones";
import { IMG } from "@/lib/images";
import { cityBody, getCity } from "@/lib/cities";
import { PAGES } from "@/lib/seo";

export function CityGuide({ slug }: { slug: string }) {
  const city = getCity(slug);
  const page = PAGES[city.path];
  return (
    <GuidePage
      eyebrow={city.name}
      breadcrumb={`Spoken English classes in ${city.name}`}
      h1={
        <>
          Spoken English for interviews and work in{" "}
          <span className="text-sunshine">{city.name}</span>
        </>
      }
      standfirst={`Live online classes for students and working adults in ${city.name}: interviews, meetings and presentations. Small batches, the same teacher.`}
      shortAnswer={`Our office is in Kolkata; all classes are live online. Learners join from ${city.neighborhoods}: about 6 in a batch, 2 or 3 classes a week, from ₹1,499/month inclusive of taxes. You skip ${city.commute}.`}
      heroImage={IMG.groupClass}
      heroAlt={`${city.name} learners in a live online English class`}
      lastUpdated={page?.dateModified}
      body={cityBody(city)}
      beforeBody={<CityFacts name={city.name} areas={city.neighborhoods} />}
      faqs={page?.faqs ?? []}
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
function CityFacts({ name, areas }: { name: string; areas: string }) {
  const facts: [IconName, string][] = [
    ["rupee", "From ₹1,499/month, all-inclusive"],
    ["users", "About 6 learners, same teacher"],
    ["globe", "Live online; office in Kolkata"],
    ["clock", "2 or 3 classes a week, not daily"],
  ];
  const nearby = areas.split(", ").slice(0, 3).join(", ");
  return (
    <div className="mb-8">
      <p className="font-display font-extrabold leading-snug text-ink">
        Learning English in {name}?
      </p>
      <p className="mt-1 text-sm leading-relaxed text-ink/80">
        Join a live batch from {nearby} or anywhere in {name}. No commute for class.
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
