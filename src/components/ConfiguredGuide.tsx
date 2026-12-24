import { createElement } from "react";

import { GuidePage } from "@/components/GuidePage";
import { NEW_GUIDE_VIEWS } from "@/content/pages/new-guides";
import { LanguageVisuals } from "@/components/course/LanguageBridge";
import { RoadSign } from "@/components/snapshots/CourseSnapshots";
import { ProofVideo } from "@/components/ProofVideo";
import { PROOF_MEDIA } from "@/lib/proof-media";
import { PAGES } from "@/lib/seo";

export function ConfiguredGuide({ path }: { path: string }) {
  const page = PAGES[path];
  const view = NEW_GUIDE_VIEWS[path];
  if (!page || !view) return createElement("p", null, "Guide missing.");
  const road = ROAD_LANG[path];
  return (
    <GuidePage
      snapshot={road && <RoadSign lang={road} />}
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
    >
      {path === "/course-spoken-english-hindi" && <LanguageVisuals lang="hi" />}
      {path === "/course-spoken-english-bengali" && <LanguageVisuals lang="bn" />}
      {GUIDE_VIDEO_PATHS.has(path) && <GuideVideo path={path} title={page.shortTitle} />}
    </GuidePage>
  );
}

/** The two Basic course pages taught through one language. */
const ROAD_LANG: Record<string, "hi" | "bn" | undefined> = {
  "/course-spoken-english-hindi": "hi",
  "/course-spoken-english-bengali": "bn",
};

/** Guides that carry a 3–5 minute teacher video slot (the Class 12 guides). */
const GUIDE_VIDEO_PATHS = new Set([
  "/spoken-english-after-class-12",
  "/college-admission-interview-english",
  "/first-year-college-english",
  "/first-job-interview-after-12th",
]);

/** The teacher video once it exists; until then a plain placeholder block. */
function GuideVideo({ path, title }: { path: string; title: string }) {
  const video = PROOF_MEDIA.guideVideos[path];
  return (
    <section className="section" aria-label="Teacher video">
      <div className="container-x max-w-3xl">
        {video ? (
          <ProofVideo video={video} />
        ) : (
          <div className="rounded-3xl border border-dashed border-ink/20 bg-brand-soft/40 p-6 text-center">
            <p className="font-display font-extrabold text-ink">Teacher video</p>
            <p className="mt-1 text-sm text-ink/75">
              A 3–5 minute class clip on {title.toLowerCase()}, with the teacher's corrections, will
              appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
