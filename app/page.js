"use client";

import { useEffect, useState } from "react";
import {
  AGENDA,
  AUDIENCE_POINTS,
  CHALLENGES,
  CONTACT_EMAIL,
  DETAILS,
  FOCUS_AREAS,
  HERO_STATS,
  IMAGES,
  MERCH,
  NAV_LINKS,
  PARTNERS,
  PILLARS,
  STATS,
  TOPICS,
} from "./content";

const MAILTO = `mailto:${CONTACT_EMAIL}`;

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function ArrowRight({ className = "h-4 w-4" }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.25" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  );
}

function CheckIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

function Photo({ img, eager = false }) {
  return (
    <img
      src={img.src}
      alt={img.alt}
      className="h-full w-full object-cover"
      style={{ objectPosition: img.position }}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}

function Eyebrow({ children, dark = false }) {
  return (
    <p className={`eyebrow ${dark ? "text-white/75" : "text-brand-blue"}`}>
      <span className="h-2 w-2 rounded-full bg-brand-orange" aria-hidden />
      {children}
    </p>
  );
}

function SectionHeader({ eyebrow, title, intro, dark = false, align = "split" }) {
  if (align === "center") {
    return (
      <div className="mx-auto max-w-2xl text-center" data-reveal>
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h2 className={`heading-lg mt-5 ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
        {intro && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{intro}</p>}
      </div>
    );
  }
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
      <div className="lg:col-span-7">
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h2 className={`heading-lg mt-5 ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      </div>
      {intro && (
        <p className={`text-[17px] leading-relaxed lg:col-span-5 lg:pb-2 ${dark ? "text-white/70" : "text-muted"}`}>
          {intro}
        </p>
      )}
    </div>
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

/* ------------------------------------------------------------------ */
/* Navbar                                                              */
/* ------------------------------------------------------------------ */

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/90 shadow-[0_1px_0_#E3E9F2] backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="container-site flex h-20 items-center justify-between">
          <a href="#top" className="flex items-center" aria-label="Men Evolving Network — home">
            <img src="/brand/logo.png" alt="Men Evolving Network" className="h-11 w-auto sm:h-12" />
          </a>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-[15px] font-medium text-muted transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <a href={MAILTO} className="px-4 py-2.5 text-[15px] font-semibold text-ink transition-colors hover:text-brand-blue">
              Become a mentor
            </a>
            <a href="#join" className="btn-primary px-5 py-2.5 text-[14px]">
              Join the network
            </a>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] bg-brand-navy transition-opacity duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-blue/40 blur-3xl" />
        <div className="relative flex h-full flex-col">
          <div className="container-site flex h-20 items-center justify-between border-b border-white/10">
            <img src="/brand/logo-white.png" alt="Men Evolving Network" className="h-11 w-auto" />
            <button
              onClick={() => setOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white"
              aria-label="Close menu"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="container-site flex-1 overflow-y-auto pt-8" aria-label="Mobile">
            {NAV_LINKS.map((l, i) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between border-b border-white/10 py-5 font-display text-[28px] font-semibold tracking-tight text-white"
              >
                <span className="flex items-baseline gap-4">
                  <span className="w-6 text-sm font-medium text-brand-orange">0{i + 1}</span>
                  {l.label}
                </span>
                <ArrowRight className="h-5 w-5 text-white/30 transition group-hover:translate-x-1 group-hover:text-brand-orange" />
              </a>
            ))}
            <div className="mt-10 grid gap-3 pb-10">
              <a href="#join" onClick={() => setOpen(false)} className="btn-orange w-full">
                Join the network <ArrowRight />
              </a>
              <a href={MAILTO} onClick={() => setOpen(false)} className="btn-ghost-dark w-full">
                Become a mentor
              </a>
            </div>
          </nav>

          <div className="container-site flex items-center justify-between border-t border-white/10 py-6">
            <a href={MAILTO} className="text-sm font-medium text-white/70">
              {CONTACT_EMAIL}
            </a>
            <div className="flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pt-28 sm:pt-32 lg:pt-36">
      {/* Background texture */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#DCE4EF_1px,transparent_0)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_30%,black,transparent)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand-blue-soft blur-3xl" aria-hidden />

      <div className="container-site relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-medium text-muted shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-orange opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-orange" />
              </span>
              Applications open · Cohort 2026
            </div>

            <h1 className="heading-xl mt-7 text-[clamp(2.75rem,6vw,5rem)] text-ink">
              Building men
              <br />
              of{" "}
              <span className="relative whitespace-nowrap text-brand-blue">
                purpose.
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-brand-orange"
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path d="M3 9C55 3 140 2 197 7" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="mt-8 max-w-[30rem] text-lg leading-relaxed text-muted">
              A mentorship network for young men in Ghana, aged 18–30. Real mentors, honest conversations and a
              community that helps you grow.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#join" className="btn-primary group">
                Join the network
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="#program" className="btn-ghost">
                Explore the program
              </a>
            </div>

            <dl className="mt-12 flex gap-10 border-t border-line pt-8">
              {HERO_STATS.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl font-semibold tracking-tight text-ink">{s.value}</dd>
                  <p className="mt-1 text-[13px] font-medium text-muted">{s.label}</p>
                </div>
              ))}
            </dl>
          </div>

          {/* Composition — echoes the two figures in the logo */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-[10/11] w-full max-w-[480px] lg:ml-auto lg:mr-0 lg:max-w-[540px]">
              <div className="float-y absolute left-[3%] top-[3%] aspect-square w-[23%] rounded-full bg-brand-orange" aria-hidden />
              <div
                className="absolute bottom-0 left-0 h-[42%] w-[44%] rounded-t-full border-[16px] border-b-0 border-brand-blue sm:border-[22px]"
                aria-hidden
              />
              <div className="arch absolute bottom-0 right-0 h-[93%] w-[74%] overflow-hidden bg-brand-blue-soft shadow-[0_40px_80px_-30px_rgba(6,30,59,0.45)]">
                <Photo img={IMAGES.hero} eager />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-navy/40 to-transparent" />
              </div>

              <div className="absolute bottom-[7%] left-[4%] z-10 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/95 p-3 pr-5 shadow-[0_20px_40px_-15px_rgba(6,30,59,0.35)] backdrop-blur">
                <img src="/brand/mark.png" alt="" className="h-10 w-10 object-contain" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Next cohort</p>
                  <p className="font-display text-[15px] font-semibold text-ink">2026 · Accra, Ghana</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Details */}
        <dl
          className="relative mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-[0_1px_2px_rgba(6,30,59,0.04)] md:grid-cols-4 lg:mt-20"
         
        >
          {DETAILS.map((d) => (
            <div key={d.label} className="bg-white px-5 py-5 sm:px-7 sm:py-6">
              <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">{d.label}</dt>
              <dd className="mt-1.5 font-display text-[17px] font-semibold text-ink sm:text-lg">{d.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="h-20 lg:h-28" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About / the reality                                                 */
/* ------------------------------------------------------------------ */

function About() {
  return (
    <section id="about" className="bg-surface py-24 lg:py-32">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5" data-reveal>
          <div className="relative mx-auto max-w-[420px]">
            <div className="arch aspect-[4/5] overflow-hidden bg-line">
              <Photo img={IMAGES.about} />
            </div>
            <div className="absolute -bottom-5 -right-5 aspect-square w-24 rounded-full bg-brand-orange sm:w-28" aria-hidden />
          </div>
        </div>

        <div className="lg:col-span-7" data-reveal style={{ "--reveal-delay": "100ms" }}>
          <Eyebrow>About the network</Eyebrow>
          <blockquote className="mt-7 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-ink">
            “I don’t know who I’m supposed to be —{" "}
            <span className="text-brand-blue">only who I’m supposed to look like.”</span>
          </blockquote>
          <p className="mt-5 text-sm font-medium text-muted">— Field interview, Accra, 2025</p>

          <div className="mt-10 border-t border-line pt-8">
            <p className="max-w-xl text-[17px] leading-relaxed text-muted">
              Men Evolving Network exists for that question. We pair young men with mentors who’ve walked the road
              and create rooms where honest conversation is normal.
            </p>
            <a href="#program" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-blue hover:gap-3 transition-all">
              How the program works <ArrowRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Numbers                                                             */
/* ------------------------------------------------------------------ */

function Numbers() {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-24 lg:py-32">
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-blue/30 blur-3xl" aria-hidden />
      <div className="container-site relative">
        <SectionHeader
          dark
          eyebrow="The numbers"
          title="The numbers beneath the silence."
          intro="Young men are carrying more than they say. The data shows why a network like this matters."
        />

        <div className="mt-16 grid border-t border-white/10 md:grid-cols-3">
          {STATS.map((s, i) => (
            <div
              key={s.value}
              data-reveal
              style={{ "--reveal-delay": `${i * 100}ms` }}
              className={`py-10 md:py-12 ${i > 0 ? "border-t border-white/10 md:border-l md:border-t-0 md:pl-10" : "md:pr-10"}`}
            >
              <div className="mb-8 h-1 w-10 rounded-full bg-brand-orange" />
              <p className="font-display text-[clamp(3rem,5.5vw,4.25rem)] font-semibold leading-none tracking-[-0.03em] text-white">
                {s.value}
              </p>
              <p className="mt-6 max-w-xs text-[16px] leading-relaxed text-white/75">{s.body}</p>
              <p className="mt-6 text-[12px] font-medium uppercase tracking-[0.12em] text-white/40">{s.source}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Challenges                                                          */
/* ------------------------------------------------------------------ */

function Challenges() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="container-site">
        <SectionHeader
          eyebrow="The challenge"
          title="Pressure is high. Opportunity is narrow."
          intro="Three things we hear again and again from young men across Ghana."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {CHALLENGES.map((c, i) => (
            <article
              key={c.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` }}
              className="group relative overflow-hidden rounded-3xl border border-line bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/25 hover:shadow-[0_24px_50px_-28px_rgba(0,84,166,0.45)] lg:p-10"
            >
              <div
                className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-blue-soft transition-transform duration-500 group-hover:scale-125"
                aria-hidden
              />
              <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue text-sm font-semibold text-white">
                0{i + 1}
              </span>
              <h3 className="relative mt-10 font-display text-2xl font-semibold tracking-tight text-ink">{c.title}</h3>
              <p className="relative mt-3 text-[16px] leading-relaxed text-muted">{c.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Program                                                             */
/* ------------------------------------------------------------------ */

function Program() {
  return (
    <section id="program" className="bg-surface py-24 lg:py-32">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <div className="order-2 lg:order-1" data-reveal>
          <div className="relative mx-auto max-w-[460px]">
            <div className="absolute -left-5 -top-5 aspect-square w-24 rounded-full bg-brand-blue sm:w-28" aria-hidden />
            <div className="arch relative aspect-[4/5] overflow-hidden bg-line shadow-[0_40px_80px_-40px_rgba(6,30,59,0.5)]">
              <Photo img={IMAGES.program} />
            </div>
            <div className="absolute -bottom-6 right-4 rounded-2xl bg-white px-5 py-4 shadow-[0_20px_40px_-15px_rgba(6,30,59,0.3)] sm:right-[-1.5rem]">
              <p className="font-display text-2xl font-semibold text-ink">2 days</p>
              <p className="text-[13px] font-medium text-muted">of mentorship &amp; real talk</p>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2" data-reveal style={{ "--reveal-delay": "100ms" }}>
          <Eyebrow>The program</Eyebrow>
          <h2 className="heading-lg mt-5 text-ink">
            A place to land while you figure out <span className="text-brand-blue">where you’re going.</span>
          </h2>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted">
            Mentors who’ve walked the road. No lectures, no performance — just two days of honest conversation.
          </p>

          <ul className="mt-10 grid max-w-md grid-cols-2 gap-3">
            {FOCUS_AREAS.map((f) => (
              <li key={f} className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue-soft text-brand-blue">
                  <CheckIcon />
                </span>
                <span className="text-[15px] font-medium text-ink">{f}</span>
              </li>
            ))}
          </ul>

          <a href="#agenda" className="btn-primary group mt-10">
            See the agenda <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pillars                                                             */
/* ------------------------------------------------------------------ */

function Pillars() {
  return (
    <section className="relative overflow-hidden bg-brand-blue py-24 lg:py-32">
      {/* Oversized logo figures as texture */}
      <div className="pointer-events-none absolute -right-48 top-1/2 hidden -translate-y-1/2 opacity-[0.07] lg:block" aria-hidden>
        <div className="relative h-[520px] w-[560px]">
          <div className="absolute left-[8%] top-0 h-[38%] w-[38%] rounded-full bg-white" />
          <div className="absolute bottom-0 left-0 h-[55%] w-[56%] rounded-t-full border-[64px] border-b-0 border-white" />
          <div className="absolute right-[6%] top-[22%] h-[28%] w-[28%] rounded-full bg-white" />
          <div className="absolute bottom-0 right-0 h-[45%] w-[48%] rounded-t-full border-[56px] border-b-0 border-white" />
        </div>
      </div>

      <div className="container-site relative">
        <SectionHeader dark eyebrow="What we stand for" title="Three commitments, one purpose." />
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {PILLARS.map((p, i) => (
            <div key={p.title} data-reveal style={{ "--reveal-delay": `${i * 100}ms` }} className="border-t border-white/20 pt-8">
              <span className="font-display text-sm font-semibold text-brand-orange">0{i + 1}</span>
              <h3 className="mt-5 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
                {p.title}
              </h3>
              <p className="mt-4 max-w-xs text-[16px] leading-relaxed text-white/75">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Topics                                                              */
/* ------------------------------------------------------------------ */

function Topics() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="container-site">
        <SectionHeader
          eyebrow="The conversations"
          title="Eight conversations that don’t happen anywhere else."
          intro="Each session is led by mentors who speak from experience, not theory."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOPICS.map((t, i) => (
            <div
              key={t.name}
              data-reveal
              style={{ "--reveal-delay": `${(i % 4) * 70}ms` }}
              className="group relative rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-[0_20px_40px_-24px_rgba(0,84,166,0.45)] lg:p-7"
            >
              <span className="absolute right-6 top-6 text-[13px] font-semibold text-muted/50 transition-colors group-hover:text-brand-orange">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue transition-colors duration-300 group-hover:bg-brand-blue group-hover:text-white">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d={t.path} />
                </svg>
              </span>
              <h3 className="mt-8 font-display text-lg font-semibold tracking-tight text-ink">{t.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Agenda                                                              */
/* ------------------------------------------------------------------ */

function Agenda() {
  return (
    <section id="agenda" className="bg-surface py-24 lg:py-32">
      <div className="container-site">
        <SectionHeader
          eyebrow="The weekend"
          title="The shape of two days."
          intro="A focused weekend in Accra, built around mentorship blocks and real one-on-one time."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {AGENDA.map((d, di) => (
            <div
              key={d.day}
              data-reveal
              style={{ "--reveal-delay": `${di * 100}ms` }}
              className="rounded-3xl border border-line bg-white p-7 sm:p-9"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">{d.day}</h3>
                <span className="rounded-full bg-brand-orange-soft px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#B35F00]">
                  {d.weekday}
                </span>
              </div>
              <ol className="relative mt-8 ml-[5px] border-l border-line">
                {d.items.map((it) => (
                  <li key={it.time} className="relative pb-7 pl-7 last:pb-0">
                    <span className="absolute -left-[6px] top-1.5 h-[11px] w-[11px] rounded-full border-2 border-brand-blue bg-white" aria-hidden />
                    <p className="text-[13px] font-semibold tabular-nums text-brand-blue">{it.time}</p>
                    <p className="mt-1 text-[17px] font-medium text-ink">{it.title}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Audience                                                            */
/* ------------------------------------------------------------------ */

function Audience() {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-brand-blue/30 blur-3xl" aria-hidden />
      <div className="container-site relative grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <div data-reveal>
          <Eyebrow dark>Who it’s for</Eyebrow>
          <h2 className="heading-lg mt-5 text-white">
            If this is you, <span className="text-brand-orange">this is for you.</span>
          </h2>
          <ul className="mt-10 space-y-4">
            {AUDIENCE_POINTS.map((p) => (
              <li key={p} className="flex items-start gap-4">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-orange text-brand-navy">
                  <CheckIcon />
                </span>
                <span className="text-[17px] leading-relaxed text-white/85">{p}</span>
              </li>
            ))}
          </ul>
          <a href="#join" className="btn-orange group mt-12">
            Apply for the cohort <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <div data-reveal style={{ "--reveal-delay": "120ms" }}>
          <div className="relative mx-auto max-w-[440px] lg:mr-0">
            <div className="arch aspect-[4/5] overflow-hidden bg-brand-blue ring-1 ring-white/10">
              <Photo img={IMAGES.audience} />
            </div>
            <div className="absolute -left-4 top-10 rounded-2xl bg-brand-orange px-5 py-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] sm:-left-8">
              <p className="font-display text-3xl font-semibold text-brand-navy">18–30</p>
              <p className="text-[13px] font-semibold text-brand-navy/75">Young men across Ghana</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Merch                                                               */
/* ------------------------------------------------------------------ */

function MerchCard({ item, className = "" }) {
  return (
    <figure
      className={`group relative overflow-hidden rounded-3xl ${className}`}
      style={{ backgroundColor: item.bg }}
    >
      <img
        src={item.src}
        alt={`${item.name} — ${item.detail}`}
        className="absolute inset-0 h-full w-full object-contain p-4 transition-transform duration-700 group-hover:scale-[1.04]"
        loading="lazy"
      />
      <figcaption className="absolute bottom-3 left-3 right-3 rounded-2xl bg-white/95 px-4 py-2.5 shadow-sm backdrop-blur sm:bottom-4 sm:left-4 sm:right-auto">
        <span className="block font-display text-[14px] font-semibold leading-tight text-ink">{item.name}</span>
        <span className="mt-0.5 block text-[12px] font-medium leading-tight text-muted">{item.detail}</span>
      </figcaption>
    </figure>
  );
}

function Merch() {
  const [polo, tee, mug, cap] = MERCH;
  return (
    <section id="merch" className="bg-white py-24 lg:py-32">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
          <div className="lg:col-span-7">
            <Eyebrow>Merch</Eyebrow>
            <h2 className="heading-lg mt-5 text-ink">Wear the mission.</h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="text-[17px] leading-relaxed text-muted">
              Official Men Evolving Network apparel and accessories, available at cohort events.
            </p>
            <a href={`${MAILTO}?subject=Merch%20request`} className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-blue transition-all hover:gap-3">
              Request merch <ArrowRight />
            </a>
          </div>
        </div>

        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 sm:auto-rows-[280px] lg:grid-cols-4 lg:gap-5" data-reveal>
          <MerchCard item={polo} className="col-span-2 border border-line lg:row-span-2" />
          <MerchCard item={tee} className="row-span-2" />
          <MerchCard item={mug} />
          <MerchCard item={cap} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Partners                                                            */
/* ------------------------------------------------------------------ */

function Partners() {
  return (
    <section id="partners" className="border-t border-line bg-surface py-24 lg:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4" data-reveal>
          <Eyebrow>Partners</Eyebrow>
          <h2 className="heading-lg mt-5 text-ink">Built with people already doing the work.</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8" data-reveal style={{ "--reveal-delay": "100ms" }}>
          {PARTNERS.map((p) => (
            <div
              key={p}
              className="flex h-24 items-center justify-center rounded-2xl border border-line bg-white px-4 text-center font-display text-[15px] font-semibold text-muted transition-colors hover:text-ink sm:h-28 sm:text-base"
            >
              {p}
            </div>
          ))}
          <a
            href={`${MAILTO}?subject=Partnership`}
            className="group flex h-24 flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-brand-blue/40 bg-brand-blue-soft px-4 text-center font-display text-[15px] font-semibold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white sm:h-28 sm:text-base"
          >
            Become a partner
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* CTA                                                                 */
/* ------------------------------------------------------------------ */

function JoinCTA() {
  return (
    <section id="join" className="bg-white py-20 lg:py-28">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-[32px] bg-brand-blue px-7 py-16 sm:px-12 md:px-16 md:py-20" data-reveal>
          {/* Decorative figures */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-brand-orange md:right-16 md:top-12 md:h-32 md:w-32" aria-hidden />
          <div
            className="pointer-events-none absolute -bottom-2 right-[-60px] hidden h-64 w-80 rounded-t-full border-[48px] border-b-0 border-white/10 md:block"
            aria-hidden
          />

          <div className="relative max-w-2xl">
            <Eyebrow dark>Cohort 2026</Eyebrow>
            <h2 className="heading-xl mt-6 text-[clamp(2.25rem,5vw,4rem)] text-white">
              Real talk. Real growth.
              <br />
              <span className="text-brand-orange">Start here.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80">
              Join the next cohort of young men ready for the conversations that matter.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`${MAILTO}?subject=Mentee%20application`} className="btn-orange group">
                Apply as a mentee <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href={`${MAILTO}?subject=Mentor%20application`} className="btn-ghost-dark">
                Become a mentor
              </a>
              <a href={`${MAILTO}?subject=Partnership`} className="btn-ghost-dark">
                Partner with us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="container-site py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <img src="/brand/logo-white.png" alt="Men Evolving Network" className="h-14 w-auto" />
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-white/60">
              A mentorship network for young men in Ghana, aged 18–30.
            </p>
            <div className="mt-7 flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-brand-orange hover:bg-brand-orange hover:text-brand-navy"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/40">Explore</p>
            <ul className="mt-5 space-y-3 text-[15px]">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-white/70 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/40">Get involved</p>
            <ul className="mt-5 space-y-3 text-[15px]">
              {["Apply", "Mentor", "Partner", "Donate"].map((l) => (
                <li key={l}>
                  <a href={`${MAILTO}?subject=${l}`} className="text-white/70 transition-colors hover:text-white">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/40">Contact</p>
            <a href={MAILTO} className="mt-5 block font-display text-lg font-semibold text-white transition-colors hover:text-brand-orange">
              {CONTACT_EMAIL}
            </a>
            <p className="mt-2 text-[15px] text-white/60">Accra, Ghana</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/10 pt-8 text-[13px] text-white/45 sm:flex-row">
          <p>© 2026 Men Evolving Network. All rights reserved.</p>
          <p className="font-medium text-brand-orange">Building Men Of Purpose</p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  // Scroll-reveal: content stays visible if JS never runs.
  useEffect(() => {
    const root = document.documentElement;
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) return;
    root.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("js-reveal");
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-ink">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Numbers />
        <Challenges />
        <Program />
        <Pillars />
        <Topics />
        <Agenda />
        <Audience />
        <Merch />
        <Partners />
        <JoinCTA />
      </main>
      <Footer />
    </div>
  );
}
