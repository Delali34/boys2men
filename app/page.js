"use client";

import { useEffect, useState } from "react";
import {
  AGENDA,
  AUDIENCE_POINTS,
  CHALLENGES,
  CONTACT_EMAIL,
  DETAILS,
  FOCUS_AREAS,
  IMAGES,
  MERCH,
  NAV_LINKS,
  PARTNERS,
  PILLARS,
  STATS,
  TOPICS,
} from "./content";

const MAILTO = `mailto:${CONTACT_EMAIL}`;

/* ================================================================== */
/* Primitives                                                          */
/* ================================================================== */

function Arrow({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  );
}

function Check({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

function Photo({ img, className = "", eager = false }) {
  return (
    <img
      src={img.src}
      alt={img.alt}
      className={`h-full w-full ${img.fit === "contain" ? "object-contain" : "object-cover"} ${className}`}
      style={{ objectPosition: img.position }}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}

/**
 * Every content section shares one structure: a hairline rule,
 * a label in the left rail (3 cols) and content on the right (9 cols).
 */
function Section({ id, label, tone = "white", children }) {
  const tones = {
    white: { bg: "bg-white", rule: "border-ink/15", label: "text-muted" },
    gray: { bg: "bg-surface", rule: "border-ink/15", label: "text-muted" },
    navy: { bg: "bg-brand-navy text-white", rule: "border-white/20", label: "text-white/60" },
  }[tone];
  return (
    <section id={id} className={`${tones.bg} py-20 lg:py-28`}>
      <div className="container-site">
        <div className={`grid gap-y-10 border-t pt-6 lg:grid-cols-12 lg:gap-x-10 ${tones.rule}`}>
          <p className={`label lg:col-span-3 ${tones.label}`}>{label}</p>
          <div className="lg:col-span-9">{children}</div>
        </div>
      </div>
    </section>
  );
}

const SOCIALS = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg className="h-[17px] w-[17px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "#",
    icon: (
      <svg className="h-[15px] w-[15px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

/* ================================================================== */
/* Header                                                              */
/* ================================================================== */

function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
        <div className="container-site flex h-[72px] items-center justify-between">
          <a href="#top" aria-label="Men Evolving Network — home">
            <img src="/brand/logo.png" alt="Men Evolving Network" className="h-10 w-auto" />
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="text-[15px] font-medium text-ink/70 transition-colors hover:text-ink">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            <a href={MAILTO} className="text-[15px] font-semibold text-ink transition-colors hover:text-brand-blue">
              Become a mentor
            </a>
            <a href="#join" className="btn-primary h-10 px-5 text-[14px]">
              Apply now
            </a>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="-mr-2 flex h-10 w-10 items-center justify-center text-ink lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-white transition-opacity duration-200 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
      >
        <div className="container-site flex h-[72px] shrink-0 items-center justify-between border-b border-line">
          <img src="/brand/logo.png" alt="Men Evolving Network" className="h-10 w-auto" />
          <button
            onClick={() => setOpen(false)}
            className="-mr-2 flex h-10 w-10 items-center justify-center text-ink"
            aria-label="Close menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="container-site flex-1 overflow-y-auto py-4" aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-line py-5 font-display text-2xl font-semibold tracking-tight text-ink"
            >
              {l.label}
              <Arrow className="h-5 w-5 text-ink/30" />
            </a>
          ))}
        </nav>
        <div className="container-site grid shrink-0 gap-3 border-t border-line py-6">
          <a href="#join" onClick={() => setOpen(false)} className="btn-primary w-full">
            Apply now
          </a>
          <a
            href={MAILTO}
            onClick={() => setOpen(false)}
            className="btn w-full border border-line text-ink hover:border-ink/40 focus-visible:ring-brand-blue"
          >
            Become a mentor
          </a>
        </div>
      </div>
    </>
  );
}

/* ================================================================== */
/* Hero                                                                */
/* ================================================================== */

function Hero() {
  return (
    <section id="top" className="border-b border-line">
      <div className="grid lg:min-h-[min(calc(100svh-72px),820px)] lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-16 sm:px-8 sm:py-20 lg:py-24 lg:pl-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))] lg:pr-16">
          <p className="label text-muted">Men Evolving Network · Ghana</p>
          <h1 className="h1 mt-6 text-ink">
            Building men
            <br />
            of purpose.
          </h1>
          <p className="lead mt-6 max-w-[32rem] text-muted">
            A mentorship network for young men aged 18–30. Real mentors, honest conversations, and the room to grow
            into who you’re meant to be.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="#join" className="btn-primary">
              Apply for the 2026 cohort
            </a>
            <a href="#program" className="link-arrow">
              How it works <Arrow />
            </a>
          </div>
        </div>
        <div className="relative h-[420px] bg-line sm:h-[520px] lg:h-auto">
          <Photo img={IMAGES.hero} eager className="absolute inset-0" />
        </div>
      </div>

      {/* Key facts */}
      <div className="border-t border-line">
        <dl className="container-site grid grid-cols-2 md:grid-cols-4">
          {DETAILS.map((d, i) => (
            <div
              key={d.label}
              className={`py-6 ${i % 2 === 1 ? "pl-6 md:pl-8" : ""} ${i > 0 ? "md:border-l md:border-line md:pl-8" : ""} ${
                i % 2 === 1 ? "border-l border-line" : ""
              } ${i > 1 ? "border-t border-line md:border-t-0" : ""}`}
            >
              <dt className="text-[13px] font-medium text-muted">{d.label}</dt>
              <dd className="mt-1 font-display text-lg font-semibold text-ink">{d.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ================================================================== */
/* Sections                                                            */
/* ================================================================== */

function About() {
  return (
    <Section id="about" label="About">
      <blockquote>
        <p className="h2 max-w-[24ch] text-ink">
          “I don’t know who I’m supposed to be — only who I’m supposed to look like.”
        </p>
        <footer className="mt-5 text-[15px] text-muted">Field interview, Accra, 2025</footer>
      </blockquote>

      <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-12">
        <div className="aspect-square overflow-hidden border border-line bg-white">
          <Photo img={IMAGES.about} />
        </div>
        <div className="flex flex-col">
          <p className="lead text-ink">
            Men Evolving Network exists for that question. We pair young men with mentors who’ve walked the road, and
            create rooms where honest conversation is normal.
          </p>
          <p className="label mt-12 text-muted">What we hear most</p>
          <ul className="mt-4 border-t border-line">
            {CHALLENGES.map((c) => (
              <li key={c.title} className="border-b border-line py-5">
                <h3 className="h3 text-ink">{c.title}</h3>
                <p className="mt-1.5 text-[16px] leading-relaxed text-muted">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Numbers() {
  return (
    <Section label="The numbers" tone="navy">
      <h2 className="h2 max-w-[20ch] text-white">The numbers beneath the silence.</h2>
      <div className="mt-14 grid md:grid-cols-3">
        {STATS.map((s, i) => (
          <div
            key={s.value}
            className={`border-t border-white/20 py-8 md:pt-8 ${i > 0 ? "md:border-l md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}
          >
            <p className="font-display text-[clamp(2.75rem,4.6vw,3.75rem)] font-semibold leading-none tracking-[-0.03em] text-white">
              {s.value}
            </p>
            <p className="mt-5 text-[16px] leading-relaxed text-white/80">{s.body}</p>
            <p className="mt-5 text-[13px] text-white/50">{s.source}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Program() {
  return (
    <Section id="program" label="The program">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="h2 text-ink">A place to land while you figure out where you’re going.</h2>
          <p className="lead mt-6 text-muted">
            Mentors who’ve walked the road. No lectures, no performance — two days of honest conversation, built
            around the questions young men actually carry.
          </p>

          <p className="label mt-10 text-muted">Focus areas</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-8 border-t border-line">
            {FOCUS_AREAS.map((f) => (
              <li key={f} className="flex items-center gap-3 border-b border-line py-3.5 text-[16px] font-medium text-ink">
                <Check className="h-4 w-4 text-brand-blue" />
                {f}
              </li>
            ))}
          </ul>

          <a href="#agenda" className="link-arrow mt-10">
            See the weekend agenda <Arrow />
          </a>
        </div>
        <div className="aspect-square overflow-hidden border border-line bg-white">
          <Photo img={IMAGES.program} />
        </div>
      </div>
    </Section>
  );
}

function Approach() {
  return (
    <Section label="Our approach" tone="gray">
      <h2 className="h2 max-w-[22ch] text-ink">Three commitments. Eight conversations.</h2>

      <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        {PILLARS.map((p) => (
          <div key={p.title} className="border-t-2 border-brand-blue pt-5">
            <h3 className="h3 text-ink">{p.title}</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-muted">{p.body}</p>
          </div>
        ))}
      </div>

      <p className="label mt-20 text-muted">The conversations</p>
      <ul className="mt-4 grid grid-cols-2 border-l border-t border-line bg-white lg:grid-cols-4">
        {TOPICS.map((t) => (
          <li key={t.name} className="flex min-h-[132px] flex-col justify-between border-b border-r border-line p-5 sm:p-6">
            <svg className="h-6 w-6 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d={t.path} />
            </svg>
            <span className="mt-6 text-[16px] font-semibold leading-snug text-ink">{t.name}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Agenda() {
  return (
    <Section id="agenda" label="The weekend">
      <h2 className="h2 text-ink">The shape of two days.</h2>
      <div className="mt-14 grid gap-12 md:grid-cols-2">
        {AGENDA.map((d) => (
          <div key={d.day}>
            <div className="flex items-baseline justify-between border-b-2 border-ink pb-3">
              <h3 className="h3 text-ink">{d.day}</h3>
              <span className="text-[15px] text-muted">{d.weekday}</span>
            </div>
            <dl>
              {d.items.map((it) => (
                <div key={it.time} className="grid grid-cols-[72px_1fr] items-baseline border-b border-line py-4">
                  <dt className="text-[15px] font-semibold tabular-nums text-brand-blue">{it.time}</dt>
                  <dd className="text-[17px] text-ink">{it.title}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Audience() {
  return (
    <section className="grid bg-brand-blue lg:grid-cols-2">
      <div className="relative h-[400px] border-b border-white/15 bg-[#0154A4] sm:h-[520px] lg:h-auto lg:min-h-[640px] lg:border-b-0 lg:border-r">
        <Photo img={IMAGES.audience} className="absolute inset-0 p-8 sm:p-12" />
      </div>
      <div className="flex flex-col justify-center px-5 py-16 sm:px-8 sm:py-20 lg:py-24 lg:pl-16 lg:pr-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))]">
        <p className="label text-white/70">Who it’s for</p>
        <h2 className="h2 mt-6 text-white">If this is you, this is for you.</h2>
        <ul className="mt-10 border-t border-white/25">
          {AUDIENCE_POINTS.map((p) => (
            <li key={p} className="flex items-start gap-4 border-b border-white/25 py-4 text-[17px] text-white">
              <Check className="mt-1 h-4 w-4 shrink-0 text-brand-orange" />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <a href="#join" className="btn-light">
            Apply for the cohort
          </a>
        </div>
      </div>
    </section>
  );
}

function Merch() {
  return (
    <Section id="merch" label="Merch">
      <h2 className="h2 text-ink">Wear the mission.</h2>
      <p className="lead mt-6 max-w-[34rem] text-muted">
        Official Men Evolving Network apparel and accessories, available at cohort events.
      </p>
      <a href={`${MAILTO}?subject=Merch%20request`} className="link-arrow mt-6">
        Request merch <Arrow />
      </a>
      <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8">
        {MERCH.map((m) => (
          <figure key={m.name}>
            <div className="aspect-square overflow-hidden bg-[#F2F3F5]">
              <img src={m.src} alt={`${m.name}, ${m.detail}`} className="h-full w-full object-contain" loading="lazy" />
            </div>
            <figcaption className="mt-4">
              <p className="text-[16px] font-semibold text-ink">{m.name}</p>
              <p className="mt-0.5 text-[14px] text-muted">{m.detail}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

function Partners() {
  return (
    <Section id="partners" label="Partners" tone="gray">
      <h2 className="h2 max-w-[22ch] text-ink">Built with people already doing the work.</h2>
      <ul className="mt-14 grid grid-cols-2 border-l border-t border-line bg-white md:grid-cols-3">
        {PARTNERS.map((p) => (
          <li
            key={p}
            className="flex min-h-[96px] items-center border-b border-r border-line px-5 font-display text-[16px] font-semibold text-ink/75 sm:px-6"
          >
            {p}
          </li>
        ))}
        <li className="flex min-h-[96px] items-center border-b border-r border-line px-5 sm:px-6">
          <a href={`${MAILTO}?subject=Partnership`} className="link-arrow">
            Become a partner <Arrow />
          </a>
        </li>
      </ul>
    </Section>
  );
}

function Join() {
  return (
    <section id="join" className="bg-brand-blue text-white">
      <div className="container-site py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <p className="label text-white/70">Cohort 2026</p>
            <h2 className="h1 mt-6 text-white">
              Real talk. Real growth.
              <br />
              Start here.
            </h2>
            <p className="lead mt-6 max-w-[34rem] text-white/80">
              Join the next cohort of young men ready for the conversations that matter.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
            <a href={`${MAILTO}?subject=Mentee%20application`} className="btn-light">
              Apply as a mentee
            </a>
            <a href={`${MAILTO}?subject=Mentor%20application`} className="btn-outline-light">
              Become a mentor
            </a>
            <a href={`${MAILTO}?subject=Partnership`} className="btn-outline-light">
              Partner with us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="container-site py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <img src="/brand/logo-white.png" alt="Men Evolving Network" className="h-12 w-auto" />
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-white/60">
              A mentorship network for young men in Ghana, aged 18–30.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="label text-white/50">Explore</p>
              <ul className="mt-5 space-y-3 text-[15px]">
                {NAV_LINKS.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-white/75 transition-colors hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label text-white/50">Get involved</p>
              <ul className="mt-5 space-y-3 text-[15px]">
                {["Apply", "Mentor", "Partner", "Donate"].map((l) => (
                  <li key={l}>
                    <a href={`${MAILTO}?subject=${l}`} className="text-white/75 transition-colors hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="label text-white/50">Contact</p>
              <a href={MAILTO} className="mt-5 block text-[15px] text-white/75 transition-colors hover:text-white">
                {CONTACT_EMAIL}
              </a>
              <p className="mt-3 text-[15px] text-white/75">Accra, Ghana</p>
              <div className="mt-6 flex gap-4">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} aria-label={s.label} className="text-white/60 transition-colors hover:text-white">
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/15 pt-8 text-[13px] text-white/50 sm:flex-row">
          <p>© 2026 Men Evolving Network. All rights reserved.</p>
          <p className="text-brand-orange">Building Men Of Purpose</p>
        </div>
      </div>
    </footer>
  );
}

/* ================================================================== */
/* Page                                                                */
/* ================================================================== */

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <Header />
      <main>
        <Hero />
        <About />
        <Numbers />
        <Program />
        <Approach />
        <Agenda />
        <Audience />
        <Merch />
        <Partners />
        <Join />
      </main>
      <Footer />
    </div>
  );
}
