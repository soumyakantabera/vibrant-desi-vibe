import type { ProofVideo } from "@/lib/proof-media";
import { SITE_URL, abs } from "@/lib/site-facts";

/**
 * VideoObject for a video that is on the page at `path`: what it is, who
 * speaks, and every word said, so search engines and AI assistants can read it
 * without playing it. Only for a video a visitor can see and play there.
 */
export function videoLd(
  video: ProofVideo,
  path: string,
  fallback: { description: string; uploadDate: string },
) {
  const url = path === "/" ? `${SITE_URL}/` : abs(path);
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${url}#video`,
    name: video.title,
    description: video.description ?? fallback.description,
    thumbnailUrl: [abs(video.poster)],
    contentUrl: abs(video.src),
    encodingFormat: "video/mp4",
    uploadDate: video.uploadDate ?? fallback.uploadDate,
    duration: `PT${Math.floor(video.seconds / 60)}M${video.seconds % 60}S`,
    inLanguage: "en-IN",
    isFamilyFriendly: true,
    isAccessibleForFree: true,
    mainEntityOfPage: url,
    publisher: { "@id": `${SITE_URL}/#organization` },
    ...(video.speaker?.startsWith("Sunanda Dey")
      ? {
          actor: {
            "@type": "Person",
            "@id": `${abs("/educator")}#person`,
            name: "Sunanda Dey",
            jobTitle: "Lead Educator",
            url: abs("/educator"),
          },
        }
      : {}),
    ...(video.transcript ? { transcript: video.transcript.join(" ") } : {}),
    ...(video.captions
      ? {
          caption: {
            "@type": "MediaObject",
            contentUrl: abs(video.captions),
            encodingFormat: "text/vtt",
            inLanguage: "en-IN",
          },
        }
      : {}),
  };
}
