import { CITIES, cityFaqs } from "@/lib/cities";
import type { PageSeo } from "@/lib/seo";

/** City pages (and the Hindi/Bengali guides) last changed — the shared fee table gained Intermediate. */
const CITY_UPDATED = "2026-12-17";

function cityAliases(city: (typeof CITIES)[number]): string[] {
  const slug = city.slug;
  if (slug === "bengaluru") return ["bangalore"];
  if (slug === "mumbai") return ["thane", "navi mumbai"];
  return [];
}

export function cityPage(city: (typeof CITIES)[number]): PageSeo {
  const name = city.name.toLowerCase();
  const aliases = cityAliases(city);
  return {
    path: city.path,
    title: city.title,
    description: city.description,
    // Link preview (under 80 characters): the person, the city, live online.
    ogDescription: `Live online classes for students and working adults in ${city.name}.`,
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
    summary: `Live online spoken English for students and working adults in ${city.name}, ${city.state}: interviews, meetings and presentations. About 6 learners, the same teacher, 2 or 3 classes a week, from ₹1,199/month inclusive of taxes. Our office is in Kolkata; all classes are live online.`,
    faqs: cityFaqs(city),
  };
}
