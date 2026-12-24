/*
 * <head> builders for the city pages and the configured guides. Kept out of
 * the page-component files: route head() runs in the main bundle, so anything
 * imported next to it ships to every page on first load.
 */
import { LINEUP } from "@/lib/fees";
import { getCity } from "@/lib/cities";
import { PROOF_MEDIA } from "@/lib/proof-media";
import { PAGES, SITE_URL, abs, pageHead } from "@/lib/seo";

export function cityHead(slug: string) {
  const city = getCity(slug);
  const head = pageHead(city.path);
  head.meta.push(
    { name: "geo.region", content: city.geoRegion },
    { name: "geo.placename", content: city.name },
    { name: "geo.position", content: `${city.lat};${city.lng}` },
    { name: "ICBM", content: `${city.lat}, ${city.lng}` },
  );
  head.scripts.push({
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${abs(city.path)}#service`,
      serviceType: "Spoken English Classes",
      name: `Live online spoken English for ${city.name}`,
      url: abs(city.path),
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "City", name: city.name },
        { "@type": "State", name: city.state },
        { "@type": "Country", name: "India" },
      ],
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: abs("/course-consultation"),
        availableLanguage: ["en-IN", "hi", "bn"],
      },
    }),
  });
  return head;
}

/** First published (git history of each route). */
const GUIDE_PUBLISHED: Record<string, string> = {
  "/intermediate-spoken-english-course-india": "2026-10-30",
  "/spoken-english-in-hindi": "2026-10-08",
  "/course-spoken-english-hindi": "2026-12-24",
  "/course-spoken-english-bengali": "2026-12-24",
  "/spoken-english-in-bengali": "2026-10-08",
};

export function guideHead(path: string) {
  const page = PAGES[path];
  const head = pageHead(path);
  if (!page) return head;
  head.scripts.push({
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${abs(path)}#article`,
      headline: page.title,
      description: page.description,
      url: abs(path),
      mainEntityOfPage: { "@type": "WebPage", "@id": abs(path) },
      inLanguage: page.lang ?? "en-IN",
      datePublished: GUIDE_PUBLISHED[path] ?? "2026-09-28",
      dateModified: page.dateModified ?? GUIDE_PUBLISHED[path] ?? "2026-09-28",
      author: {
        "@type": "Person",
        "@id": `${abs("/educator")}#person`,
        name: "Sunanda Dey",
        url: abs("/educator"),
      },
      publisher: { "@id": `${abs("/")}#organization` },
    }),
  });
  // VideoObject only once a real video exists for the page.
  const video = PROOF_MEDIA.guideVideos[path];
  if (video) {
    head.scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: video.title,
        description: page.description,
        thumbnailUrl: abs(video.poster),
        contentUrl: abs(video.src),
        uploadDate: page.dateModified ?? "2026-12-17",
        duration: `PT${Math.floor(video.seconds / 60)}M${video.seconds % 60}S`,
        inLanguage: "en-IN",
      }),
    });
  }
  if (page.dateModified) {
    head.meta.push({ property: "article:modified_time", content: page.dateModified });
  }
  return head;
}

/** Basic Spoken English for one language: guide head plus its Course node. */
export function basicLanguageHead(path: string) {
  const page = PAGES[path];
  const head = guideHead(path);
  const B = LINEUP["spoken-english"];
  const hindi = path.endsWith("-hindi");
  head.scripts.push({
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Course",
      "@id": `${abs(path)}#course`,
      name: `${B.name}: ${hindi ? "Hindi" : "Bengali"} to English`,
      description: page.description,
      url: abs(path),
      image: [abs(page.ogImage ?? "/og/spoken-english.jpg")],
      inLanguage: "en-IN",
      availableLanguage: ["en-IN", hindi ? "hi-IN" : "bn-IN"],
      educationalLevel: "Starter (A1)",
      typicalAgeRange: "16+",
      isAccessibleForFree: false,
      isPartOf: { "@id": `${abs(B.path)}#course` },
      provider: { "@type": "EducationalOrganization", "@id": `${SITE_URL}/#organization` },
      offers: {
        "@type": "Offer",
        category: "Paid",
        price: B.inr,
        priceCurrency: "INR",
        url: abs(path),
        availability: "https://schema.org/InStock",
        eligibleRegion: { "@type": "Country", name: "India" },
      },
      hasCourseInstance: {
        "@type": "CourseInstance",
        name: `${hindi ? "Hindi" : "Bengali"} batch, about 6 learners`,
        inLanguage: ["en-IN", hindi ? "hi-IN" : "bn-IN"],
        courseMode: "Online",
        courseWorkload: "PT3H",
        location: { "@type": "VirtualLocation", url: abs(path) },
      },
    }),
  });
  return head;
}
