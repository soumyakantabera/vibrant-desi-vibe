import { Link } from "@tanstack/react-router";

import { inline } from "@/components/ArticleBody";
import { BrandIcon } from "@/components/BrandIcon";
import { Icon } from "@/components/Icon";
import { CONSULTATION_PATH } from "@/lib/consultation";
import { usePageLabel } from "@/lib/use-page-label";
import { CHAT_CTA, CONSULT_SUBTITLE, DEMO_CTA, chatHref } from "@/lib/whatsapp";

/**
 * The one box every blog post and guide ends with (December 2026 wording
 * plan): two sentences on the matching course, Book a consultation with its
 * subtitle, then "or ask on WhatsApp". It replaced the in-body course CTA,
 * the course-fit "Sounds like you?" box and the level-test promo card, so an
 * article no longer ends in three asks.
 */
export function ArticleEndBox({
  title = "Want a teacher to work on this with you?",
  text,
}: {
  title?: string;
  /** Two sentences; `[label](/path)` links and `**bold**` allowed. */
  text: string;
}) {
  const page = usePageLabel();
  return (
    <aside
      className="mt-8 rounded-2xl bg-amber-soft p-5 md:p-6"
      aria-labelledby="article-end-title"
      data-cta-location="article_end"
      data-consult-cta
    >
      <h2
        id="article-end-title"
        className="font-display text-xl font-extrabold leading-snug text-ink"
      >
        {title}
      </h2>
      <p className="mt-2 leading-relaxed text-ink/90">{inline(text)}</p>
      <div className="mt-4 max-w-sm">
        <Link
          to={CONSULTATION_PATH}
          hash="level-test"
          className="btn btn-primary btn-lg consult-btn w-full"
          data-cta-goal="consultation"
        >
          <Icon name="compass" size={19} />
          <span>{DEMO_CTA}</span>
        </Link>
        <p className="mt-1.5 text-center text-[13px] font-semibold text-ink/75">
          {CONSULT_SUBTITLE}
        </p>
        <p className="text-center">
          <a
            href={chatHref(undefined, page)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-display font-bold text-[#0b6e3a] underline underline-offset-4"
            data-cta-goal="whatsapp_chat"
          >
            <BrandIcon name="whatsapp" size={16} color="#0b6e3a" /> or{" "}
            {CHAT_CTA.replace("Ask", "ask")}
          </a>
        </p>
      </div>
    </aside>
  );
}
