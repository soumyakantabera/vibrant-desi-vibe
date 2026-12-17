import type { ProofVideo as Video } from "@/lib/proof-media";

/**
 * A real recording from src/lib/proof-media.ts. Loads nothing until played
 * (preload="none"), so the poster is the only cost on page load.
 */
export function ProofVideo({ video, className = "" }: { video: Video; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-3xl bg-ink shadow-xl ${className}`}>
      <video
        className="aspect-video w-full"
        controls
        playsInline
        preload="none"
        poster={video.poster}
        aria-label={video.title}
      >
        <source src={video.src} type="video/mp4" />
        {video.captions && (
          <track kind="captions" src={video.captions} srcLang="en" label="English" default />
        )}
      </video>
      <figcaption className="px-4 py-2.5 text-sm font-semibold text-white/90">
        {video.title} · {video.seconds} seconds
      </figcaption>
    </figure>
  );
}
