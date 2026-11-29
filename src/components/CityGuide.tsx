import { GuidePage } from "@/components/GuidePage";
import { WaButton } from "@/components/ui-bits";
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
          Spoken English Classes in <span className="text-sunshine">{city.name}</span>: Live Online,
          About 6 Learners
        </>
      }
      standfirst={`Taught live, attended from ${city.neighborhoods}. ₹1,199/month, inclusive of taxes, about 6 learners, IST afternoon, evening and night batches.`}
      shortAnswer={`No classroom in ${city.name}. Classes are live online, about 6 learners, ₹1,199/month inclusive of taxes. You skip ${city.commute}.`}
      heroImage={IMG.groupClass}
      heroAlt={`${city.name} learners in a live online English class`}
      lastUpdated={page?.dateModified}
      body={cityBody(city)}
      beforeBody={
        <CityFacts
          name={city.name}
          areas={city.neighborhoods}
          waMessage={`Hi, I am in ${city.name} and I want a free consultation for Basic Spoken English.`}
        />
      }
      faqs={page?.faqs ?? []}
      faqTitle={`Questions about spoken English in ${city.name}`}
      waMessage={`Hi, I am in ${city.name} and I want a free consultation for Basic Spoken English.`}
      ctaTitle="Get a free consultation for your city"
      ctaBody="Message us on WhatsApp. We discuss courses, curriculum and your requirements one by one, not a full class. Same fee everywhere in India."
    />
  );
}

/**
 * Quick facts at the top of a city page: a plain list of the four things
 * people ask first, and a WhatsApp button that asks about batches here.
 */
function CityFacts({ name, areas, waMessage }: { name: string; areas: string; waMessage: string }) {
  const facts = [
    "₹1,199/month, inclusive of taxes",
    "About 6 learners per batch",
    `Live online, so no ${name} commute`,
    "Afternoon, evening and night batches (IST)",
  ];
  const nearby = areas.split(", ").slice(0, 3).join(", ");
  return (
    <div className="mb-8 rounded-lg border border-border bg-paper p-5">
      <p className="font-display font-bold text-ink">Learning English in {name}?</p>
      <p className="mt-1 text-ink/85">
        No classroom, no commute. Join a live batch from {nearby} or anywhere in {name}.
      </p>
      <ul className="mt-3 grid list-disc gap-x-8 gap-y-1 pl-5 text-ink/90 marker:text-brand sm:grid-cols-2">
        {facts.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <WaButton message={waMessage} variant="wa" size="sm" className="mt-4">
        Ask about {name} batches on WhatsApp
      </WaButton>
    </div>
  );
}
