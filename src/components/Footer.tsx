import { pageFee } from "@/lib/work-pages";
import { Link, useRouterState } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { BrandIcon } from "./BrandIcon";
import { SmartImage } from "./SmartImage";
import { PaymentTrust } from "./PaymentTrust";
import {
  CALL_LINK,
  CHAT_CTA,
  CHAT_MSG,
  WHATSAPP_DISPLAY,
  waLink,
  withPageTag,
} from "@/lib/whatsapp";
import { pageLabel } from "@/lib/use-page-label";
import { IMG } from "@/lib/images";
import { CONTACT } from "@/lib/site-facts";
import { FOOTER_GUIDES } from "@/lib/guides";

const COURSES = [
  { to: "/english-career", label: "All courses" },
  { to: "/course-spoken-english", label: "Basic Spoken English" },
  { to: "/course-spoken-english-hindi", label: "Basic: Hindi to English" },
  { to: "/course-spoken-english-bengali", label: "Basic: Bengali to English" },
  { to: "/course-communication-fundamentals", label: "Communication Fundamentals" },
  { to: "/course-interactive-speaking", label: "Interactive Speaking" },
  { to: "/course-intermediate-english", label: "Intermediate English Communication" },
  { to: "/course-gdpi-preparation", label: "GDPI & Interview Preparation" },
  { to: "/bolo", label: "Bolo practice library" },
];

const COMPANY = [
  { to: "/about-us", label: "About Us" },
  { to: "/contact", label: "Contact" },
  { to: "/why-us", label: "Why Us" },
  { to: "/educator", label: "Educator" },
  { to: "/success-stories", label: "Success Stories" },
  { to: "/blog", label: "Blog" },
  { to: "/course-consultation", label: "Book a consultation" },
  { to: "/course-demo-session", label: "Demo Class" },
];

/**
 * The long-form landing pages. Linked from every page's footer so they are not
 * orphans — a page reachable only from the sitemap gets crawled late and passes
 * no internal link equity, which for three brand-new URLs is most of the
 * problem.
 */
const GUIDES = FOOTER_GUIDES;

const IMG_DEFAULT = IMG.groupClass;

const POLICY_PATHS = new Set(["/privacy", "/terms", "/refunds", "/child-protection"]);

export function Footer({ image }: { image?: string }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const fee = pageFee(pathname);
  const showDeveloper = !POLICY_PATHS.has(pathname);
  const wa = waLink(withPageTag(CHAT_MSG, pageLabel(pathname)));
  return (
    <footer className="bg-paper text-ink pt-12 pb-24 sm:pb-8 md:pt-14" data-cta-location="footer">
      <div className="container-x">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] mb-10 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Logo size={42} />
              <div>
                <div className="font-display font-extrabold text-xl">
                  Learn With <span className="text-brand">Smile</span>
                </div>
                <div className="text-xs text-ink/70">
                  7 years · about 6 a batch · live online across India
                </div>
              </div>
            </div>
            <p className="text-ink/80 text-sm leading-relaxed mb-5">
              500+ learners. 7 years. About 6 in a batch, the same teacher. {fee.sentence} Office in
              Kolkata; classes live online across India.
            </p>
            <SmartImage
              src={image || IMG_DEFAULT}
              alt="Indian students learning online"
              className="rounded-2xl border border-border mb-5 w-full h-40"
              sizes="(min-width: 1024px) 30vw, 100vw"
            />
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-sm w-full"
            >
              <BrandIcon name="whatsapp" size={18} color="#053b1e" /> {CHAT_CTA}
            </a>
          </div>
          <FooterCol title="Courses" items={COURSES} />
          <FooterCol title="Company" items={COMPANY} />
          <FooterCol title="Guides" items={GUIDES} />
        </div>
        <div className="border-t border-border pt-6">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/80">
            <a
              href={CALL_LINK}
              className="inline-flex items-center gap-2 py-2 hover:text-brand sm:py-0"
            >
              <Icon name="phone" size={16} />
              Call fallback: {WHATSAPP_DISPLAY}
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center gap-2 py-2 hover:text-brand sm:py-0"
            >
              <Icon name="mail" size={16} />
              {CONTACT.email}
            </a>
            <Link
              to="/spoken-english-classes-kolkata"
              className="inline-flex items-start gap-2 py-2 hover:text-brand sm:py-0"
            >
              <Icon name="home" size={16} className="mt-0.5 shrink-0" />
              <span>
                Office in Kolkata: {CONTACT.street}, {CONTACT.locality} {CONTACT.postalCode}.
                Classes are live online.
              </span>
            </Link>
            <span className="inline-flex items-center gap-2">
              <Icon name="clock" size={16} />
              Message anytime · replies 10am–midnight IST
            </span>
            <Link
              to="/privacy"
              hash="cookies"
              className="inline-flex items-center gap-2 py-2 hover:text-brand sm:py-0"
            >
              <Icon name="shield" size={16} />
              No tracking cookies
            </Link>
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-border">
          <PaymentTrust tone="light" />
        </div>
        <div className="mt-6 pt-6 border-t border-border text-xs leading-relaxed text-ink/70 space-y-3">
          <p className="text-ink font-semibold">
            <EnrolmentNote />
          </p>
          <address className="not-italic space-y-0.5">
            <p className="uppercase tracking-wide text-ink font-display font-bold">
              {CONTACT.legalName}
            </p>
            <p>GSTIN {CONTACT.gstin}</p>
            <p>
              Reg. Address: {CONTACT.street}, {CONTACT.locality} — {CONTACT.postalCode}
            </p>
            <p>
              <a href={CALL_LINK} className="hover:text-brand">
                +91 9674479949
              </a>
            </p>
            <p>
              <a href={`mailto:${CONTACT.email}`} className="hover:text-brand">
                {CONTACT.email}
              </a>
            </p>
          </address>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-ink/70">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} Learn With Smile. All rights reserved.</p>
            {showDeveloper ? (
              <p>
                © Webify Bharat India. This site is fully managed and developed by Webify Bharat
                India, and solely owned by Webify Bharat India.
              </p>
            ) : null}
            <p className="flex flex-wrap gap-x-4 pt-1 sm:gap-y-1">
              <Link to="/privacy" className="inline-flex items-center hover:text-brand">
                Privacy
              </Link>
              <Link to="/terms" className="inline-flex items-center hover:text-brand">
                Terms
              </Link>
              <Link to="/refunds" className="inline-flex items-center hover:text-brand">
                Refunds
              </Link>
              <Link to="/child-protection" className="inline-flex items-center hover:text-brand">
                Child protection
              </Link>
              <Link
                to="/privacy"
                hash="grievance-officer"
                className="inline-flex items-center hover:text-brand"
              >
                Grievance Officer
              </Link>
            </p>
          </div>
          <p className="font-display font-semibold text-ink">Real teachers · Ask on WhatsApp</p>
        </div>
      </div>
    </footer>
  );
}

function EnrolmentNote() {
  return (
    <>
      Fees are in Indian rupees, inclusive of taxes. Courses are for learners in India only. The fee
      confirmed on WhatsApp is the contract price.
    </>
  );
}

function FooterCol({ title, items }: { title: string; items: { to: string; label: string }[] }) {
  return (
    <div>
      <div className="font-display font-bold text-ink text-sm uppercase tracking-wider mb-4">
        {title}
      </div>
      <ul className="grid grid-cols-2 gap-x-4 sm:block sm:space-y-2.5">
        {items.map((i) => (
          <li key={i.to}>
            {/* Phones: two columns, a ~40px touch row per link. */}
            <Link
              to={i.to}
              className="inline-block py-2.5 text-sm text-ink/80 hover:text-brand sm:py-0"
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
