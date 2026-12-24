import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, useRef, type ReactNode } from "react";
import { Logo } from "./Logo";
import { Icon, type IconName } from "./Icon";
import { BrandIcon } from "./BrandIcon";
import { CHAT_CTA, CHAT_MSG, DEMO_CTA, waLink, withPageTag } from "@/lib/whatsapp";
import { CONSULTATION_PATH } from "@/lib/consultation";
import { LEVEL_TEST_PATH } from "@/lib/level-test";
import { pageLabel } from "@/lib/use-page-label";
import { LINEUP, LINEUP_ORDER, type CourseSlug } from "@/lib/fees";

type NavItem = {
  to: string;
  label: string;
  icon?: IconName;
  desc?: ReactNode;
  /** Phone menu only: left out of the desktop bar (still in the footer). */
  menuOnly?: boolean;
  /** Sits indented under the course above it. */
  sub?: boolean;
};

const MAIN: NavItem[] = [
  { to: "/", label: "Home" },
  // Sits right after the Courses menu in the desktop bar.
  { to: LEVEL_TEST_PATH, label: "Level test" },
  { to: "/why-us", label: "Why Us" },
  { to: "/bolo", label: "Bolo app" },
  { to: "/guides", label: "Guides" },
  { to: "/success-stories", label: "Stories", menuOnly: true },
  { to: "/educator", label: "Educator" },
  { to: "/blog", label: "Blog", menuOnly: true },
];

const COURSE_ICON: Record<CourseSlug, IconName> = {
  "spoken-english": "translate",
  "communication-fundamentals": "mic",
  "intermediate-english": "trend",
  "interactive-speaking": "headset",
  "gdpi-preparation": "messages",
};

/** The five courses in ladder order, with format and fee from src/lib/fees.ts. */
const ENGLISH_COURSES: { to: string; label: string; icon: IconName; inr: string }[] =
  LINEUP_ORDER.map((slug) => {
    const c = LINEUP[slug];
    const when = c.perWeek ? `${c.perWeek} classes a week` : "13 classes in 4 weeks";
    return { to: c.path, label: c.name, icon: COURSE_ICON[slug], inr: `${when} · ${c.monthly}` };
  });

/** Basic Spoken English by teaching language, listed under the course itself. */
const BASIC_LANGUAGES: NavItem[] = [
  {
    to: "/course-spoken-english-hindi",
    label: "Hindi to English",
    desc: "Basic, in a separate Hindi batch",
    sub: true,
  },
  {
    to: "/course-spoken-english-bengali",
    label: "Bengali to English",
    desc: "Basic, in a separate Bengali batch",
    sub: true,
  },
];

/** On the home page, the logo and "Home" scroll back to the top instead of doing nothing. */
function toTopOnHome(e: React.MouseEvent) {
  if (window.location.pathname !== "/") return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  if (window.location.hash) window.history.replaceState(null, "", "/");
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const { location } = useRouterState();
  const chat = waLink(withPageTag(CHAT_MSG, pageLabel(location.pathname)));
  const dropRef = useRef<HTMLDivElement>(null);
  // Hover opens the Courses menu. A mouse user's click on the same button
  // lands a moment later — without this it toggled the menu straight back shut.
  const hoverOpenedAt = useRef(0);

  // close on route change & body lock
  useEffect(() => {
    setOpen(false);
    setCoursesOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // close dropdown on outside click
  useEffect(() => {
    if (!coursesOpen) return;
    const onClick = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setCoursesOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [coursesOpen]);

  const isActive = (to: string) => location.pathname === to;
  const coursesActive =
    location.pathname.startsWith("/course-") || location.pathname === "/english-career";

  const courses: NavItem[] = ENGLISH_COURSES.flatMap((c) => [
    { to: c.to, label: c.label, icon: c.icon, desc: c.inr },
    ...(c.to === LINEUP["spoken-english"].path ? BASIC_LANGUAGES : []),
  ]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white sm:bg-white/85 sm:backdrop-blur-xl border-b border-border/70 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
        <div className="container-x flex items-center justify-between h-16 lg:h-[72px] gap-3">
          {/* Brand */}
          <Link
            to="/"
            onClick={toTopOnHome}
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label="Learn With Smile home"
          >
            <span className="transition-transform group-hover:rotate-[-4deg]">
              <Logo size={38} />
            </span>
            <span className="font-display font-extrabold text-base md:text-xl text-ink leading-none whitespace-nowrap">
              Learn With <span className="grad-text">Smile</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <NavLinkPill to="/" active={isActive("/")} onClick={toTopOnHome}>
              Home
            </NavLinkPill>

            {/* Courses dropdown */}
            <div ref={dropRef} className="relative">
              <button
                onClick={() =>
                  setCoursesOpen((v) => (v && Date.now() - hoverOpenedAt.current < 600 ? true : !v))
                }
                onMouseEnter={() => {
                  if (!coursesOpen) hoverOpenedAt.current = Date.now();
                  setCoursesOpen(true);
                }}
                aria-expanded={coursesOpen}
                aria-haspopup="true"
                className={`px-2.5 xl:px-3.5 py-2 rounded-full text-sm font-display font-semibold transition inline-flex items-center gap-1.5 ${
                  coursesActive || coursesOpen
                    ? "bg-brand-soft text-brand-deep"
                    : "text-ink/90 hover:text-brand-deep hover:bg-brand-soft/60"
                }`}
              >
                Courses
                <svg
                  aria-hidden="true"
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  className={`transition ${coursesOpen ? "rotate-180" : ""}`}
                >
                  <path
                    d="M2 4l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {coursesOpen && (
                <div
                  onMouseLeave={() => setCoursesOpen(false)}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[420px] max-w-[92vw]"
                >
                  <div className="rounded-2xl bg-white border border-border shadow-2xl overflow-hidden grid grid-cols-1">
                    <CourseColumn
                      title="Courses by Goal"
                      tone="brand"
                      categoryHref="/english-career"
                      items={courses}
                      onPick={() => setCoursesOpen(false)}
                    />
                  </div>
                </div>
              )}
            </div>

            {MAIN.slice(1)
              .filter((l) => !l.menuOnly)
              .map((l) => (
                <NavLinkPill key={l.to} to={l.to} active={isActive(l.to)}>
                  {l.label}
                </NavLinkPill>
              ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Computers: Book a consultation sells, WhatsApp is the quieter
                second option. Phones use the sticky bar instead. */}
            <Link
              to={CONSULTATION_PATH}
              hash="level-test"
              className="hidden shrink-0 whitespace-nowrap xl:inline-flex btn btn-sun btn-sm"
              data-cta-goal="consultation"
            >
              <Icon name="compass" size={16} /> {DEMO_CTA}
            </Link>
            <a
              href={chat}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex btn btn-outline-wa btn-sm px-3 py-0"
              data-cta-goal="whatsapp_chat"
              aria-label={CHAT_CTA}
            >
              {/* Logo only, drawn in white on the green: the label is for screen readers (aria-label). */}
              <BrandIcon name="whatsapp" size={22} color="#ffffff" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="lg:hidden h-10 w-10 grid place-items-center rounded-full bg-white border border-border text-ink hover:bg-brand-soft active:scale-95 transition"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE SHEET */}
      {open && (
        <div
          className="fixed inset-0 z-[60] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-menu-title"
        >
          <div
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm animate-in fade-in"
            onClick={() => setOpen(false)}
          />
          <aside
            id="mobile-menu"
            className="absolute right-0 top-0 h-full w-[92%] max-w-sm bg-cream shadow-2xl flex flex-col overflow-y-auto animate-in slide-in-from-right"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-gradient-to-br from-brand-deep to-brand text-cream px-5 pt-5 pb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Logo size={34} />
                  <span id="mobile-menu-title" className="font-display font-extrabold text-lg">
                    Menu
                  </span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="h-10 w-10 grid place-items-center rounded-full bg-white/15 text-cream hover:bg-white/25 transition"
                >
                  <Icon name="close" />
                </button>
              </div>
              <div className="grid gap-2" data-cta-location="nav">
                <a
                  href={chat}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-wa justify-center px-3"
                  data-cta-goal="whatsapp_chat"
                >
                  <BrandIcon name="whatsapp" size={18} color="#053b1e" /> {CHAT_CTA}
                </a>
              </div>
              <p className="mt-2 text-center text-xs text-cream/85">
                Message anytime · WhatsApp replies 10am–midnight IST
              </p>
            </div>

            {/* Main links */}
            <div className="px-4 py-4">
              <SectionLabel>Browse</SectionLabel>
              <div className="grid grid-cols-1 gap-1">
                {MAIN.map((l) => (
                  <MobileLink
                    key={l.to}
                    to={l.to}
                    active={isActive(l.to)}
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </MobileLink>
                ))}
              </div>

              {/* Courses by goal */}
              <SectionLabel>All Courses</SectionLabel>
              <Link
                to="/english-career"
                onClick={() => setOpen(false)}
                className="block mb-2 px-4 py-2.5 rounded-xl bg-brand-soft text-brand-deep font-display font-semibold text-sm hover:bg-brand-soft/80"
              >
                View all courses →
              </Link>
              <div className="grid grid-cols-1 gap-1 pb-6">
                {courses.map((c) => (
                  <MobileCourseLink
                    key={c.to}
                    item={c}
                    active={isActive(c.to)}
                    tone="brand"
                    onClick={() => setOpen(false)}
                  />
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="mt-auto p-4 border-t border-border bg-white sticky bottom-0">
              <a
                href={chat}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa w-full justify-center"
                data-cta-goal="whatsapp_chat"
              >
                <BrandIcon name="whatsapp" size={18} color="#053b1e" /> {CHAT_CTA}
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

function NavLinkPill({
  to,
  active,
  children,
  className = "",
  onClick,
}: {
  to: string;
  active: boolean;
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`relative px-2.5 xl:px-3.5 py-2 rounded-full text-sm font-display font-semibold transition whitespace-nowrap ${className} ${
        active
          ? "bg-brand-soft text-brand-deep"
          : "text-ink/90 hover:text-brand-deep hover:bg-brand-soft/60"
      }`}
    >
      {children}
    </Link>
  );
}

function CourseColumn({
  title,
  tone,
  categoryHref,
  items,
  onPick,
}: {
  title: string;
  tone: "brand" | "indigo";
  categoryHref: string;
  items: NavItem[];
  onPick: () => void;
}) {
  const headBg =
    tone === "brand" ? "bg-brand-soft text-brand-deep" : "bg-[#E3E9F1] text-indigo-pop";
  const iconBg =
    tone === "brand" ? "bg-brand-soft text-brand-deep" : "bg-[#E3E9F1] text-indigo-pop";
  return (
    <div className="p-3">
      <Link
        to={categoryHref}
        onClick={onPick}
        className={`flex items-center justify-between px-3 py-2 rounded-xl ${headBg} font-display font-bold text-xs uppercase tracking-wide`}
      >
        <span>{title}</span>
        <span className="text-[10px] font-bold opacity-80">View all →</span>
      </Link>
      <div className="mt-2 grid gap-1">
        {items.map((c) => (
          <Link
            key={c.to}
            to={c.to}
            onClick={onPick}
            className={`group flex items-start gap-3 rounded-xl px-3 transition hover:bg-brand-soft/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 ${c.sub ? "ml-11 rounded-l-none border-l-2 border-brand/25 py-1.5" : "py-2.5"}`}
          >
            {c.icon && (
              <span className={`h-8 w-8 shrink-0 rounded-lg ${iconBg} grid place-items-center`}>
                <Icon name={c.icon} size={16} />
              </span>
            )}
            <span className="min-w-0">
              <span className="block font-display font-semibold text-sm text-ink truncate group-hover:text-brand-deep">
                {c.label}
              </span>
              {c.desc && <span className="block text-xs text-ink/75">{c.desc}</span>}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-5 mb-2 px-2 text-[11px] font-display font-bold uppercase tracking-[0.12em] text-ink/75">
      {children}
    </div>
  );
}

function MobileLink({
  to,
  active,
  onClick,
  children,
}: {
  to: string;
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-display font-semibold transition ${
        active ? "bg-brand-soft text-brand-deep" : "text-ink hover:bg-brand-soft/60"
      }`}
    >
      <span>{children}</span>
      <Icon name="arrow-right" size={14} className="opacity-40" />
    </Link>
  );
}

function MobileCourseLink({
  item,
  active,
  tone,
  onClick,
}: {
  item: NavItem;
  active: boolean;
  tone: "brand" | "indigo";
  onClick: () => void;
}) {
  const iconBg =
    tone === "brand" ? "bg-brand-soft text-brand-deep" : "bg-[#E3E9F1] text-indigo-pop";
  return (
    <Link
      to={item.to}
      onClick={onClick}
      className={`flex min-w-0 items-center gap-3 rounded-xl px-3 py-2.5 ${item.sub ? "ml-12 rounded-l-none border-l-2 border-brand/25" : ""} transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 ${active ? "bg-brand-soft/70" : "hover:bg-white"}`}
    >
      {item.icon && (
        <span className={`h-9 w-9 shrink-0 rounded-lg ${iconBg} grid place-items-center`}>
          <Icon name={item.icon} size={16} />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block font-display font-semibold text-sm leading-snug text-ink">
          {item.label}
        </span>
        {item.desc && <span className="block text-xs text-ink/75">{item.desc}</span>}
      </span>
      <Icon name="arrow-right" size={14} className="shrink-0 opacity-30" />
    </Link>
  );
}
