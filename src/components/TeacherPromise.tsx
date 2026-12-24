import { usePageFee } from "@/lib/use-page-fee";
import { VOICE_NOTE_LINE, voiceHref } from "@/lib/whatsapp";

/**
 * TEACHER_PROMISE as text with its voice-note sentence as a WhatsApp link:
 * the lowest-effort first message on the site (30-leads plan, December 2026).
 * No extra button; the same words, now tappable. On a page for working people
 * the facts name that page's courses and fees (src/lib/work-pages.ts).
 */
export function TeacherPromise({
  linkClassName = "underline underline-offset-4",
}: {
  linkClassName?: string;
}) {
  const fee = usePageFee();
  return (
    <>
      {fee.facts}{" "}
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
