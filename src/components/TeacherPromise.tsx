import { FACTS_LINE } from "@/lib/positioning";
import { VOICE_NOTE_LINE, voiceHref } from "@/lib/whatsapp";

/**
 * TEACHER_PROMISE as text with its voice-note sentence as a WhatsApp link:
 * the lowest-effort first message on the site (30-leads plan, December 2026).
 * No extra button; the same words, now tappable.
 */
export function TeacherPromise({
  linkClassName = "underline underline-offset-4",
}: {
  linkClassName?: string;
}) {
  return (
    <>
      {FACTS_LINE}{" "}
      <a
        href={voiceHref()}
        target="_blank"
        rel="noopener noreferrer"
        data-cta-goal="voice_note"
        className={linkClassName}
      >
        {VOICE_NOTE_LINE}
      </a>
    </>
  );
}
