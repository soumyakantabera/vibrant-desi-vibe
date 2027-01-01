import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import type { ProofVideo } from "@/lib/proof-media";

/**
 * The teacher video at the top of the homepage snapshot. It starts by itself
 * without sound, because browsers allow nothing else, and a popup under it asks
 * the visitor to turn the sound on. The first tap starts it again from the
 * beginning, so no words are missed.
 *
 * The file is not fetched until the page has loaded and the video is on screen.
 * With reduced motion or data saver on it waits for a tap. It plays once, and
 * stops while it is off screen unless the visitor is listening.
 */
export function HeroVideo({ video }: { video: ProofVideo }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);
  /** The visitor paused it, or it ended: do not start it again by itself. */
  const held = useRef(false);
  const heard = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    if (
      connection?.saveData ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!el.muted) return;
        if (!entry.isIntersecting) el.pause();
        // A browser may still refuse, e.g. in low power mode: the cover stays.
        else if (!held.current) el.play().catch(() => {});
      },
      { threshold: 0.5 },
    );
    const start = () => io.observe(el);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      io.disconnect();
    };
  }, []);

  const toggleSound = () => {
    const el = ref.current;
    if (!el) return;
    if (sound) {
      el.muted = true;
      return;
    }
    if (!heard.current || el.ended) el.currentTime = 0;
    heard.current = true;
    held.current = false;
    el.muted = false;
    setSound(true);
    el.play().catch(() => {});
  };

  const togglePlay = () => {
    const el = ref.current;
    if (!el) return;
    held.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <figure className="hero-video" data-sound={sound ? "on" : "off"}>
      <div className="relative overflow-hidden rounded-xl bg-ink">
        <video
          ref={ref}
          className={`block aspect-video w-full ${sound ? "" : "cursor-pointer"}`}
          playsInline
          muted
          preload="none"
          controls={sound}
          poster={video.poster}
          aria-label={`${video.title}. ${video.seconds} seconds, with captions.`}
          onClick={sound ? undefined : toggleSound}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            held.current = true;
            setPlaying(false);
          }}
          onVolumeChange={(e) => setSound(!e.currentTarget.muted)}
        >
          {video.srcSmall && (
            <source src={video.srcSmall} type="video/mp4" media="(max-width: 639px)" />
          )}
          <source src={video.src} type="video/mp4" />
          {video.captions && (
            <track
              kind="captions"
              src={video.captions}
              srcLang="en"
              label="English"
              default={!video.captionsInPicture}
            />
          )}
        </video>
        {!sound && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pause the video" : "Play the video without sound"}
            className="absolute top-1 right-1 grid h-12 w-12 place-items-center"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink/75 text-white">
              <Icon name={playing ? "pause" : "play"} size={20} />
            </span>
          </button>
        )}
      </div>
      <button type="button" onClick={toggleSound} className="sound-pop">
        <span className="sound-pop-icon" aria-hidden="true">
          <Icon name={sound ? "sound" : "muted"} size={20} />
        </span>
        <span className="min-w-0 flex-1 text-left leading-tight">
          <strong className="block font-display text-sm font-extrabold">
            {sound ? "Sound is on" : playing ? "Turn on the sound" : "Play with sound"}
          </strong>
          <span className="block text-xs font-semibold">
            {sound ? "Tap to mute" : "Tap to hear Sunanda speak"}
          </span>
        </span>
        {!sound && (
          <span className="sound-pop-bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
      </button>
      <figcaption className="mt-1 px-1 text-xs leading-snug">
        <details className="hero-video-words">
          <summary className="flex min-h-9 cursor-pointer items-center justify-between gap-3">
            <span className="font-semibold">
              {video.speaker}
              <span className="max-sm:sr-only"> · {video.seconds} sec</span>
            </span>
            <span className="shrink-0 font-bold text-brand-deep underline underline-offset-4">
              Transcript
            </span>
          </summary>
          {video.transcript?.map((p) => (
            <p key={p.slice(0, 24)} className="mb-2">
              {p}
            </p>
          ))}
        </details>
      </figcaption>
    </figure>
  );
}
