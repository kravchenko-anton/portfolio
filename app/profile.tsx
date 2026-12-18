import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ACHIEVEMENTS, CONTACTS } from "./data";
import {
  BooknextShowcase,
  CopyEmailButton,
  ProjectCatalog,
} from "./interactive-showcase";
import { TrackedLink } from "./tracked-link";

export const ctaButtonClassName =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-bg no-underline transition hover:bg-text";

export const ctaSecondaryButtonClassName =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 text-sm font-medium text-ink no-underline transition hover:border-border-strong hover:bg-border";

export function Profile({
  cta,
  page,
}: {
  cta: ReactNode;
  page: "home" | "recruiters";
}) {
  return (
    <div className="min-h-screen bg-bg text-text antialiased">
      {/* Top navigation */}
      <header className="sticky top-0 z-30 border-b border-border bg-bg/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-semibold text-ink no-underline"
          >
            <Image
              src="/avatar.jpg"
              alt="Anton Kravchenko"
              width={28}
              height={28}
              className="size-7 rounded-full border border-border object-cover"
            />
            <span>Anton Kravchenko</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-xs font-medium text-muted md:flex"
          >
            <a
              href="#booknext"
              className="text-muted no-underline transition hover:text-ink"
            >
              Booknext
            </a>
            <a
              href="#achievements"
              className="text-muted no-underline transition hover:text-ink"
            >
              Proof &amp; Awards
            </a>
            <a
              href="#projects"
              className="text-muted no-underline transition hover:text-ink"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="text-muted no-underline transition hover:text-ink"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {page === "home" ? (
              <Link
                href="/recruiters"
                className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-text no-underline transition hover:border-border-strong hover:text-ink"
              >
                For Recruiters
              </Link>
            ) : (
              <Link
                href="/"
                className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-text no-underline transition hover:border-border-strong hover:text-ink"
              >
                Overview
              </Link>
            )}
            <TrackedLink
              href={CONTACTS.emailHref}
              page={page}
              event="conversion"
              goal="email"
              className="hidden rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-bg no-underline transition hover:bg-text sm:inline-flex"
            >
              Email me
            </TrackedLink>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        {/* Hero */}
        <section
          aria-labelledby="hero-heading"
          className="matte-card rounded-3xl p-6 sm:p-10"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
            <Image
              src="/avatar.jpg"
              alt="Anton Kravchenko — Software Engineer"
              width={112}
              height={112}
              priority
              className="size-24 shrink-0 rounded-full border-2 border-border-strong object-cover sm:size-28"
            />

            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                Software Engineer · {CONTACTS.location}
              </p>
              <h1
                id="hero-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl"
              >
                Anton Kravchenko
              </h1>
              <p className="mt-2.5 text-base font-medium text-text sm:text-lg">
                Computer Science student at{" "}
                <TrackedLink
                  href={CONTACTS.universityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  page={page}
                  event="interaction"
                  kind="school"
                  name="adam-mickiewicz-university"
                  className="text-ink underline decoration-border-strong underline-offset-4 hover:decoration-ink"
                >
                  Adam Mickiewicz University
                </TrackedLink>{" "}
                (GPA 4.2/5) · Creator of{" "}
                <TrackedLink
                  href={CONTACTS.booknextSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  page={page}
                  event="interaction"
                  kind="project"
                  name="booknext-hero-link"
                  className="text-ink underline decoration-border-strong underline-offset-4 hover:decoration-ink"
                >
                  Booknext
                </TrackedLink>
                .
              </p>

              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
                I build and ship complete software end to end — from consumer
                iOS apps published on the Apple App Store and production backend
                services to geospatial AI simulators, native mobile modules, and
                edge web platforms. I stay stack-agnostic and pick the right
                tools for every engineering problem.
              </p>

              {/* Verified highlight strip */}
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-ink px-3.5 py-1 text-xs font-semibold text-bg">
                  Booknext · Live on Apple App Store
                </span>
                <span className="rounded-full border border-border bg-bg px-3.5 py-1 text-xs font-medium text-text">
                  AMPPZ 2025 · #1 UAM / Top 2 Poznań
                </span>
                <span className="rounded-full border border-border bg-bg px-3.5 py-1 text-xs font-medium text-text">
                  NASA Space Apps · 5th Place
                </span>
                <span className="rounded-full border border-border bg-bg px-3.5 py-1 text-xs font-medium text-text">
                  Google AI Hackathon · Warsaw
                </span>
              </div>

              {/* Page-specific CTA */}
              {cta}

              {/* Direct visible contacts for humans, recruiters & search engines */}
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-5 text-xs text-muted">
                <TrackedLink
                  href={CONTACTS.emailHref}
                  page={page}
                  event="conversion"
                  goal="email"
                  className="font-medium text-ink underline decoration-border-strong underline-offset-4 hover:decoration-ink"
                >
                  {CONTACTS.email}
                </TrackedLink>
                <CopyEmailButton compact />
                <span aria-hidden="true" className="text-border-strong">
                  ·
                </span>
                <TrackedLink
                  href={CONTACTS.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  page={page}
                  event="interaction"
                  kind="profile"
                  name="linkedin-hero"
                  className="text-text no-underline transition hover:text-ink"
                >
                  LinkedIn ↗
                </TrackedLink>
                <TrackedLink
                  href={CONTACTS.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  page={page}
                  event="interaction"
                  kind="profile"
                  name="github-hero"
                  className="text-text no-underline transition hover:text-ink"
                >
                  GitHub ↗
                </TrackedLink>
                <TrackedLink
                  href={CONTACTS.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  page={page}
                  event="conversion"
                  goal="telegram"
                  className="text-text no-underline transition hover:text-ink"
                >
                  Telegram ({CONTACTS.telegramHandle}) ↗
                </TrackedLink>
              </div>
            </div>
          </div>
        </section>

        {/* Flagship Product: Booknext */}
        <section id="booknext" aria-labelledby="booknext-heading" className="mt-16">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                Flagship Shipped Product
              </p>
              <h2
                id="booknext-heading"
                className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
              >
                Booknext on the Apple App Store
              </h2>
            </div>
            <p className="text-xs text-muted">
              Click any tab below to inspect the live App Store screenshots
            </p>
          </div>

          <BooknextShowcase page={page} />
        </section>

        {/* Verified Achievements & Proof */}
        <section
          id="achievements"
          aria-labelledby="achievements-heading"
          className="mt-20"
        >
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Proof-Based Track Record
            </p>
            <h2
              id="achievements-heading"
              className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              Competitions, Hackathons &amp; Verified Standings
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {ACHIEVEMENTS.map((item) => (
              <article
                key={item.id}
                className="matte-card flex flex-col overflow-hidden rounded-3xl p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-muted">
                    {item.event}
                  </span>
                  <span className="rounded-full bg-ink px-3 py-0.5 text-[11px] font-semibold text-bg">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold leading-snug text-ink sm:text-xl">
                  {item.headline}
                </h3>

                <p className="mt-2 text-sm text-text">{item.summary}</p>

                {item.image && (
                  <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-bg">
                    <Image
                      src={item.image}
                      alt={item.imageAlt ?? item.headline}
                      width={1200}
                      height={740}
                      unoptimized
                      className="h-48 w-full object-cover"
                    />
                  </div>
                )}

                <ul className="mt-4 space-y-2 border-t border-border pt-4 text-xs leading-relaxed text-muted">
                  {item.proofDetails.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-text" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {item.proofLinks.map((proof, idx) => (
                    <TrackedLink
                      key={proof.href}
                      href={proof.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      page={page}
                      event="interaction"
                      kind="proof"
                      name={`${item.id}-${idx}`}
                      className={
                        idx === 0
                          ? "inline-flex items-center gap-1 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-bg no-underline transition hover:bg-text"
                          : "inline-flex items-center gap-1 rounded-full border border-border bg-bg px-4 py-2 text-xs font-medium text-text no-underline transition hover:border-border-strong hover:text-ink"
                      }
                    >
                      {proof.label} ↗
                    </TrackedLink>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive Filterable Projects */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="mt-20"
        >
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Selected Engineering Work
            </p>
            <h2
              id="projects-heading"
              className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              Projects &amp; Open Source
            </h2>
          </div>

          <ProjectCatalog page={page} />
        </section>

        {/* Education, Approach & Languages */}
        <section
          id="background"
          aria-labelledby="background-heading"
          className="mt-20"
        >
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Background
            </p>
            <h2
              id="background-heading"
              className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              Education &amp; How I Engineer
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="matte-card rounded-3xl p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Education
              </p>
              <h3 className="mt-2 text-lg font-semibold text-ink">
                Bachelor of Computer Science
              </h3>
              <p className="mt-1 text-sm text-text">
                <TrackedLink
                  href={CONTACTS.universityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  page={page}
                  event="interaction"
                  kind="school"
                  name="amu-education"
                  className="text-ink underline decoration-border-strong underline-offset-4 hover:decoration-ink"
                >
                  Adam Mickiewicz University, Poznań
                </TrackedLink>{" "}
                · Oct 2025 – 2028 (Expected) · GPA 4.2 / 5
              </p>
              <p className="mt-3 text-sm text-muted">
                Represented UAM at Poland&apos;s AMPPZ 2025 national ICPC finals
                as the university&apos;s #1 team. Fluent across{" "}
                <strong className="font-medium text-text">
                  {CONTACTS.languages}
                </strong>
                .
              </p>
            </div>

            <div className="matte-card rounded-3xl p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Stack-Agnostic Ownership
              </p>
              <h3 className="mt-2 text-lg font-semibold text-ink">
                Right tool for the problem, end to end
              </h3>
              <p className="mt-2 text-sm text-muted">
                Across shipped products and competitions I work comfortably
                across mobile clients, native platform modules, backend APIs,
                databases, AI/ML workflows, geospatial frontends, and cloud
                infrastructure — optimizing for reliability, speed, and real
                user outcomes rather than any single framework.
              </p>
              <p className="mt-3 text-xs font-medium text-text">
                Availability: {CONTACTS.workModes}
              </p>
            </div>
          </div>
        </section>

        {/* Contact Hub */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="mt-20"
        >
          <div className="matte-card rounded-3xl p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                  Direct Contact
                </p>
                <h2
                  id="contact-heading"
                  className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                >
                  Let&apos;s build something that ships.
                </h2>
                <p className="mt-2.5 text-sm text-muted sm:text-base">
                  Open to Software Engineer roles (full-time or part-time,
                  remote or hybrid in Poznań, Wrocław, or Warsaw) and focused
                  engineering collaborations.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <TrackedLink
                  href={CONTACTS.emailHref}
                  page={page}
                  event="conversion"
                  goal="email"
                  className={ctaButtonClassName}
                >
                  {CONTACTS.email}
                </TrackedLink>
                <CopyEmailButton compact />
              </div>
            </div>

            <div className="mt-7 grid gap-3 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
              <TrackedLink
                href={CONTACTS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                page={page}
                event="conversion"
                goal="linkedin"
                className="flex flex-col rounded-2xl border border-border bg-bg p-4 no-underline transition hover:border-border-strong"
              >
                <span className="text-xs text-muted">LinkedIn</span>
                <span className="mt-1 text-sm font-medium text-ink">
                  /in/anton-kravchenko- ↗
                </span>
              </TrackedLink>

              <TrackedLink
                href={CONTACTS.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                page={page}
                event="interaction"
                kind="profile"
                name="github-contact"
                className="flex flex-col rounded-2xl border border-border bg-bg p-4 no-underline transition hover:border-border-strong"
              >
                <span className="text-xs text-muted">GitHub</span>
                <span className="mt-1 text-sm font-medium text-ink">
                  @kravchenko-anton ↗
                </span>
              </TrackedLink>

              <TrackedLink
                href={CONTACTS.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                page={page}
                event="conversion"
                goal="telegram"
                className="flex flex-col rounded-2xl border border-border bg-bg p-4 no-underline transition hover:border-border-strong"
              >
                <span className="text-xs text-muted">Telegram</span>
                <span className="mt-1 text-sm font-medium text-ink">
                  {CONTACTS.telegramHandle} ↗
                </span>
              </TrackedLink>

              <TrackedLink
                href={CONTACTS.booknextSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                page={page}
                event="interaction"
                kind="project"
                name="booknext-contact"
                className="flex flex-col rounded-2xl border border-border bg-bg p-4 no-underline transition hover:border-border-strong"
              >
                <span className="text-xs text-muted">Flagship Product</span>
                <span className="mt-1 text-sm font-medium text-ink">
                  booknext.anton-kravchenko.com ↗
                </span>
              </TrackedLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-bg">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 px-5 py-8 text-xs text-muted sm:flex-row sm:items-center sm:px-8">
          <p>
            © {new Date().getFullYear()} Anton Kravchenko · Software Engineer ·
            Poznań, Poland
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/llms.txt"
              className="text-muted no-underline transition hover:text-ink"
            >
              llms.txt
            </a>
            <a
              href="/sitemap.xml"
              className="text-muted no-underline transition hover:text-ink"
            >
              sitemap.xml
            </a>
            <TrackedLink
              href={CONTACTS.booknextAppStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              page={page}
              event="conversion"
              goal="appstore"
              className="text-muted no-underline transition hover:text-ink"
            >
              Booknext on App Store ↗
            </TrackedLink>
          </div>
        </div>
      </footer>
    </div>
  );
}
