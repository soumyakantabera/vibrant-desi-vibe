import { GuidePage } from "@/components/GuidePage";
import { GdpiGoldenStrip } from "@/components/gdpi/GdpiGolden";
import { IMG } from "@/lib/images";
import { NEEDS, type NeedKey } from "@/lib/needs";
import { STATE_BY_SLUG } from "@/lib/states";
import { revised } from "@/lib/page-dates";
import { REGIONAL_PAGES } from "@/lib/regional-seo";
import { needBody, stateBody } from "@/lib/regional-pages";

export function StatePage({ slug }: { slug: string }) {
  const st = STATE_BY_SLUG[slug];
  const page = revised(st.path, REGIONAL_PAGES[st.path]);
  return (
    <GuidePage
      eyebrow={`${st.name} · live online`}
      breadcrumb={`Spoken English in ${st.name}`}
      h1={
        <>
          Spoken English for interviews and work in <span className="text-sunshine">{st.name}</span>
        </>
      }
      standfirst={`Live online classes for students and working adults in ${st.cities.slice(0, 3).join(", ")} and the rest of ${st.name}: interviews, meetings and presentations. Small batches, the same teacher.`}
      shortAnswer={`${st.intro} Our office is in Kolkata; all classes are live online, from ₹1,199/month inclusive of taxes.`}
      heroImage={IMG.groupClass}
      heroAlt={`Learners from ${st.name} in a live online English class`}
      lastUpdated={page.dateModified}
      body={stateBody(st)}
      faqs={page.faqs ?? []}
      faqTitle={`Questions about spoken English in ${st.name}`}
      waMessage={`Hi, I'm from ${st.name} and I'd like to book a consultation.`}
      ctaTitle={`Book a consultation from ${st.name}`}
      ctaBody="A teacher hears your English and recommends one course, with the fee in writing."
    />
  );
}

export function NeedGuide({ need }: { need: NeedKey }) {
  const n = NEEDS[need];
  const page = revised(n.path, REGIONAL_PAGES[n.path]);
  return (
    <GuidePage
      eyebrow={n.eyebrow}
      breadcrumb={n.h1}
      h1={n.h1}
      standfirst={n.standfirst}
      shortAnswer={n.shortAnswer}
      heroImage={IMG.manOffice}
      heroAlt={`${n.label}: practising spoken English for the next step`}
      lastUpdated={page.dateModified}
      body={needBody(n)}
      faqs={page.faqs ?? []}
      faqTitle={`Questions about ${n.h1.charAt(0).toLowerCase()}${n.h1.slice(1)}`}
      waMessage={n.waMessage}
      ctaTitle="Book a course consultation"
      ctaBody="Tell us the job, exam interview or course you are preparing for. We recommend one course, with the fee in writing."
    >
      {GDPI_CONTEXT[need] && (
        <div className="container-x max-w-3xl pb-10 md:pb-14">
          <GdpiGoldenStrip context={GDPI_CONTEXT[need]} />
        </div>
      )}
    </GuidePage>
  );
}

/** Guides where a GD or panel interview is the next step get the GDPI strip. */
const GDPI_CONTEXT: Partial<Record<NeedKey, string>> = {
  govt: "Government interview board coming up?",
  bank: "Bank PO or RBI interview coming up?",
  campus: "Campus GD and interview coming up?",
};
