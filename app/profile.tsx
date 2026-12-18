import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { CONTACTS, HIGHLIGHTS } from "./data";
import { BooknextShowcase, CopyEmailButton } from "./interactive-showcase";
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
              href="#highlights"
              className="text-muted no-underline transition hover:text-ink"
            >
              Highlights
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
              Email
            </TrackedLink>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        {/* Hero */}
        <section
          aria-labelledby="hero-heading"
          className="matte-card rounded-3xl p-6 sm:p-9"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
            <Image
              src="/avatar.jpg"
              alt="Anton Kravchenko — Software Engineer"
              width={104}
              height={104}
              priority
              className="size-24 shrink-0 rounded-full border border-border-strong object-cover sm:size-26"
            />

            <div className="flex-1">
              <p className="text-xs font-medium text-muted">
                Software Engineer · Available in Poznań (Hybrid Warsaw / Wrocław
                · Remote)
              </p>
              <h1
                id="hero-heading"
                className="mt-1.5 text-3xl font-bold tracking-tight text-ink sm:text-5xl"
              >
                Anton Kravchenko
              </h1>
              <p className="mt-2.5 text-base text-text sm:text-lg">
                Computer Science @{" "}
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
                (Poznań, GPA 4.2/5). Creator of{" "}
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
                </TrackedLink>{" "}
                on the Apple App Store.
              </p>

              {/* Page-specific CTA */}
              {cta}

              {/* Direct contacts */}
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
                  className="whitespace-nowrap text-text no-underline transition hover:text-ink"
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
                  className="whitespace-nowrap text-text no-underline transition hover:text-ink"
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
                  className="whitespace-nowrap text-text no-underline transition hover:text-ink"
                >
                  Telegram ↗
                </TrackedLink>
              </div>
            </div>
          </div>
        </section>

        {/* Booknext */}
        <section
          id="booknext"
          aria-labelledby="booknext-heading"
          className="mt-14"
        >
          <h2
            id="booknext-heading"
            className="mb-5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
          >
            Flagship Product
          </h2>
          <BooknextShowcase page={page} />
        </section>

        {/* Highlights */}
        <section
          id="highlights"
          aria-labelledby="highlights-heading"
          className="mt-16"
        >
          <h2
            id="highlights-heading"
            className="mb-5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
          >
            Highlights
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            {HIGHLIGHTS.map((item, idx) => (
              <article
                key={item.id}
                className={`matte-card flex flex-col overflow-hidden rounded-3xl p-6 ${
                  idx === 0 ? "md:col-span-2" : ""
                }`}
              >
                <div
                  className={
                    item.image
                      ? "grid gap-6 md:grid-cols-[1.05fr_0.95fr] md:items-center"
                      : "flex h-full flex-col"
                  }
                >
                  <div className="flex h-full flex-col">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-ink px-3 py-0.5 text-[11px] font-semibold text-bg">
                        {item.badge}
                      </span>
                      <span className="text-xs text-muted">{item.event}</span>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold leading-snug text-ink sm:text-xl">
                      {item.headline}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-text">
                      {item.summary}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {item.links.map((link, linkIdx) => (
                        <TrackedLink
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          page={page}
                          event="interaction"
                          kind="project"
                          name={`${item.id}-${linkIdx}`}
                          className={
                            linkIdx === 0
                              ? "inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-xs font-semibold text-bg no-underline transition hover:bg-text"
                              : "inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-border bg-bg px-4 py-2 text-xs font-medium text-text no-underline transition hover:border-border-strong hover:text-ink"
                          }
                        >
                          {link.label} ↗
                        </TrackedLink>
                      ))}
                    </div>
                  </div>

                  {item.image && (
                    <div className="overflow-hidden rounded-2xl border border-border bg-bg">
                      <Image
                        src={item.image}
                        alt={item.imageAlt ?? item.headline}
                        width={1200}
                        height={740}
                        unoptimized
                        className="h-56 w-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Availability & Education */}
        <section
          aria-label="Availability and Education"
          className="mt-16 grid gap-5 md:grid-cols-2"
        >
          <div className="matte-card rounded-3xl p-6">
            <p className="text-xs font-medium text-muted">Availability</p>
            <h2 className="mt-1.5 text-lg font-semibold text-ink">
              Available in Poznań
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text">
              Open to full-time and part-time Software Engineer roles. Based in{" "}
              <strong className="font-medium text-ink">Poznań</strong>, open to{" "}
              <strong className="font-medium text-ink">
                Hybrid in Poznań, Warsaw, and Wrocław
              </strong>
              , or <strong className="font-medium text-ink">100% Remote</strong>
              .
            </p>
          </div>

          <div className="matte-card rounded-3xl p-6">
            <p className="text-xs font-medium text-muted">Education</p>
            <h2 className="mt-1.5 text-lg font-semibold text-ink">
              Bachelor of Computer Science
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text">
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
              (2025 – 2028 · GPA 4.2/5).
            </p>
            <p className="mt-2 text-xs text-muted">{CONTACTS.languages}</p>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="mt-16"
        >
          <div className="matte-card rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div>
                <h2
                  id="contact-heading"
                  className="text-2xl font-semibold tracking-tight text-ink"
                >
                  Get in touch
                </h2>
                <p className="mt-1.5 text-sm text-muted">
                  Available in Poznań · Hybrid in Warsaw &amp; Wrocław · Remote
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

            <div className="mt-6 grid gap-3 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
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
                <span className="mt-1 inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-ink">
                  <span>Anton Kravchenko</span>
                  <span aria-hidden="true">↗</span>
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
                <span className="mt-1 inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-ink">
                  <span>kravchenko-anton</span>
                  <span aria-hidden="true">↗</span>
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
                <span className="mt-1 inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-ink">
                  <span>{CONTACTS.telegramHandle}</span>
                  <span aria-hidden="true">↗</span>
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
                <span className="text-xs text-muted">Booknext</span>
                <span className="mt-1 inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-ink">
                  <span>booknext website</span>
                  <span aria-hidden="true">↗</span>
                </span>
              </TrackedLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-bg">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-7 text-xs text-muted sm:px-8">
          <p>© {new Date().getFullYear()} Anton Kravchenko · Poznań, Poland</p>
          <TrackedLink
            href={CONTACTS.booknextAppStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            page={page}
            event="conversion"
            goal="appstore"
            className="whitespace-nowrap text-muted no-underline transition hover:text-ink"
          >
            Booknext on Apple Store ↗
          </TrackedLink>
        </div>
      </footer>
    </div>
  );
}
