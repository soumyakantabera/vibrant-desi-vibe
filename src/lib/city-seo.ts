import { CITIES, cityFaqs, cityFromFee } from "@/lib/cities";
import type { PageSeo } from "@/lib/seo";

/** City pages last changed: rebuilt around one local problem per city. */
const CITY_UPDATED = "2026-12-26";

export function cityPage(city: (typeof CITIES)[number]): PageSeo {
  const name = city.name.toLowerCase();
  const aliases = city.aliases ?? [];
  return {
    path: city.path,
    title: city.title,
    description: city.description,
    // Link preview (under 80 characters): the person, the city, live online.
    ogDescription: `Live online spoken English for ${city.name}, about 6 in a batch.`,
    shortTitle: city.name,
    keywords: [
      `spoken english classes ${name}`,
      `spoken english classes in ${name} online`,
      `english speaking course ${name} fees`,
      `spoken english for interviews ${name}`,
      `english for working professionals ${name}`,
      ...aliases.map((a) => `spoken english classes ${a} online`),
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.75,
    changefreq: "monthly",
    dateModified: CITY_UPDATED,
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: city.name, path: city.path },
    ],
    summary: `${city.short} Live online from Kolkata, about 6 learners and the same teacher, from ${cityFromFee(city)}, for learners in ${city.name}, ${city.state}.`,
    faqs: cityFaqs(city),
  };
}
