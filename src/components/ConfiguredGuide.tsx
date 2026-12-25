import { createElement } from "react";

import { GuidePage } from "@/components/GuidePage";
import { NEW_GUIDE_VIEWS } from "@/content/pages/new-guides";
import { ProofVideo } from "@/components/ProofVideo";
import { revised } from "@/lib/page-dates";
import { PROOF_MEDIA } from "@/lib/proof-media";
import { GUIDE_SEO } from "@/lib/guide-pages";

export function ConfiguredGuide({ path }: { path: string }) {
  const seo = GUIDE_SEO[path];
  const view = NEW_GUIDE_VIEWS[path];
  if (!seo || !view) return createElement("p", null, "Guide missing.");
  const page = revised(path, seo);
  const video = PROOF_MEDIA.guideVideos[path];
  return (
    <GuidePage
      lang={page.lang}
      eyebrow={view.eyebrow}
      breadcrumb={view.breadcrumb}
      h1={
        <>
          {view.h1}: <span className="text-sunshine">{view.h1Accent}</span>
        </>
      }
      standfirst={view.standfirst}
      shortAnswer={view.shortAnswer}
      heroImage={view.image}
      heroAlt={view.alt}
      lastUpdated={page.dateModified}
      body={view.body}
      faqs={page.faqs ?? []}
      faqTitle={view.faqTitle}
      waMessage={view.waMessage}
      ctaTitle={view.ctaTitle}
      ctaBody={view.ctaBody}
      faqOnPaper={!!video}
    >
      {/* The teacher video, once one is set for this guide in proof-media.ts. */}
      {video && (
        <section className="section bg-white" aria-label="Teacher video">
          <div className="container-x max-w-3xl">
            <ProofVideo video={video} />
          </div>
        </section>
      )}
    </GuidePage>
  );
}
