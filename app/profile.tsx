import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { CONTACTS, HIGHLIGHTS } from "./data";
import {
  BooknextShowcase,
  btnPrimary,
  btnSecondary,
} from "./interactive-showcase";
import { TrackedLink } from "./tracked-link";

export { btnPrimary as ctaButtonClassName, btnSecondary as ctaSecondaryButtonClassName };

export function Profile({
  cta,
  page,
}: {
  cta: ReactNode;
  page: "home" | "recruiters";
}) {
  return (
    <div id="top" className="min-h-screen bg-bg text-text antialiased">
      {/* Minimal Booknext-style header */}
      <header className="sticky top-0 z-30 border-b border-border/60 bg-bg/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-base font-bold text-ink no-underline"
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
            className="flex items-center gap-5 text-sm font-medium"
          >
            <a
              href="#booknext"
              className="hidden text-text no-underline transition-colors hover:text-ink sm:inline"
            >
              Booknext
            </a>
            <a
              href="#highlights"
              className="hidden text-text no-underline transition-colors hover:text-ink sm:inline"
            >
              Highlights
            </a>
            <a
              href="#about"
              className="hidden text-text no-underline transition-colors hover:text-ink sm:inline"
            >
              About
            </a>
            {page === "home" ? (
              <Link
                href="/recruiters"
                className="text-ink no-underline transition-opacity hover:opacity-80"
              >
                For Recruiters
              </Link>
            ) : (
              <Link
                href="/"
                className="text-ink no-underline transition-opacity hover:opacity-80"
              >
                Overview
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main>
        {/* Full-bleed elevated hero band (matching Booknext #main surface) */}
        <section
          aria-labelledby="hero-heading"
          className="border-b border-border/60 bg-surface"
        >
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-8 sm:py-16">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
              <Image
                src="/avatar.jpg"
                alt="Anton Kravchenko — Software Engineer in Poznań, Poland"
                width={120}
                height={120}
                priority
                className="size-24 shrink-0 rounded-full border-2 border-border object-cover sm:size-[116px]"
              />

              <div className="min-w-0 flex-1">
                <h1
                  id="hero-heading"
                  className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
                >
                  Anton Kravchenko
                </h1>

                <p className="mt-2.5 max-w-xl text-base font-medium leading-relaxed text-text sm:text-lg">
                  Software Engineer &amp; Computer Science student at{" "}
                  <TrackedLink
                    href={CONTACTS.universityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    page={page}
                    event="interaction"
                    kind="school"
                    name="adam-mickiewicz-university"
                    className="text-ink underline decoration-border-strong underline-offset-4 transition-opacity hover:opacity-80"
                  >
                    Adam Mickiewicz University
                  </TrackedLink>{" "}
                  in Poznań. Creator of{" "}
                  <TrackedLink
                    href={CONTACTS.booknextSiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    page={page}
                    event="interaction"
                    kind="project"
                    name="booknext-hero-link"
                    className="text-ink underline decoration-border-strong underline-offset-4 transition-opacity hover:opacity-80"
                  >
                    Booknext
                  </TrackedLink>
                  .
                </p>

                {/* Single unified row of sharp 4px Booknext buttons */}
                {cta}
              </div>
            </div>
          </div>
        </section>

        {/* Booknext flagship showcase — open directly on #111113 canvas */}
        <section
          id="booknext"
          aria-labelledby="booknext-heading"
          className="mx-auto max-w-4xl px-4 py-16 sm:px-8 md:py-20"
        >
          <BooknextShowcase page={page} />
        </section>

        {/* Alternating open editorial Highlights — zero boxy cards */}
        <section
          id="highlights"
          aria-labelledby="highlights-heading"
          className="border-t border-border/60"
        >
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-8 md:py-20">
            <h2
              id="highlights-heading"
              className="text-sm font-medium text-muted"
            >
              Highlights
            </h2>

            <div className="mt-10 space-y-16 md:space-y-20">
              {HIGHLIGHTS.map((item, idx) => {
                const mediaFirst = idx % 2 === 0;
                return (
                  <article
                    key={item.id}
                    className="group grid items-center gap-8 md:grid-cols-2 md:gap-12"
                  >
                    {/* Visual */}
                    <div
                      className={
                        mediaFirst ? "md:order-1" : "md:order-2"
                      }
                    >
                      <div className="media-frame relative aspect-[16/10] w-full">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          unoptimized
                          sizes="(max-width: 768px) 100vw, 420px"
                          className={
                            item.imageClassName ?? "object-cover object-center"
                          }
                        />
                      </div>
                    </div>

                    {/* Text */}
                    <div
                      className={
                        mediaFirst ? "md:order-2" : "md:order-1"
                      }
                    >
                      <p className="text-xs font-medium text-muted">
                        <span className="text-ink">{item.badge}</span>
                        <span aria-hidden="true" className="mx-2 text-border-strong">
                          ·
                        </span>
                        <span>{item.event}</span>
                      </p>

                      <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-ink md:text-2xl">
                        {item.headline}
                      </h3>

                      <p className="mt-3 text-base font-medium leading-relaxed text-text">
                        {item.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.links.map((link) => (
                          <TrackedLink
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            page={page}
                            event="interaction"
                            kind="project"
                            name={`${item.id}-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                            className={btnSecondary}
                          >
                            {link.label}
                          </TrackedLink>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Editorial Location & Education — open layout, zero e-commerce tiles */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-t border-border/60"
        >
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-8 md:py-20">
            <h2 id="about-heading" className="sr-only">
              Location and Education
            </h2>

            <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
              {/* Left: Calm typographic Location + compact Education emblem */}
              <div className="flex flex-col">
                <div>
                  <p className="text-xs font-medium text-muted">Location</p>
                  <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-ink md:text-2xl">
                    Based in Poznań, Poland
                  </h3>
                  <p className="mt-2.5 text-base font-medium leading-relaxed text-text">
                    Open to full-time &amp; part-time Software Engineer roles —{" "}
                    <span className="text-ink">
                      Hybrid in Poznań, Warsaw &amp; Wrocław
                    </span>{" "}
                    or <span className="text-ink">Remote</span>.
                  </p>
                  <p className="mt-2.5 text-sm font-medium text-muted">
                    {CONTACTS.languages}
                  </p>
                </div>

                <div className="mt-8 border-t border-border/80 pt-7">
                  <p className="text-xs font-medium text-muted">Education</p>
                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                    <TrackedLink
                      href={CONTACTS.universityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      page={page}
                      event="interaction"
                      kind="school"
                      name="amu-logo"
                      className="w-fit shrink-0 overflow-hidden rounded border border-border transition-opacity hover:opacity-90"
                    >
                      <Image
                        src="/projects/uam-wmi-logo.png"
                        alt="Wydział Matematyki i Informatyki UAM"
                        width={160}
                        height={50}
                        unoptimized
                        className="h-11 w-auto object-contain"
                      />
                    </TrackedLink>
                    <div className="min-w-0">
                      <p className="text-base font-semibold leading-snug text-ink">
                        B.Sc. Computer Science
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-text">
                        <TrackedLink
                          href={CONTACTS.universityUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          page={page}
                          event="interaction"
                          kind="school"
                          name="amu-education"
                          className="text-text underline decoration-border-strong underline-offset-4 transition-colors hover:text-ink"
                        >
                          Adam Mickiewicz University
                        </TrackedLink>
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-muted">
                        Poznań · 2025 – 2028
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Clean framed Poland / Poznań map */}
              <div className="group">
                <div className="media-frame relative aspect-[16/10] w-full">
                  <Image
                    src="/projects/poznan-map.jpg"
                    alt="Map of Poland highlighting Poznań, Warsaw, and Wrocław"
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover object-center brightness-[0.9] contrast-[1.04]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Booknext-style quiet full-bleed surface footer */}
      <footer className="border-t border-border/60 bg-surface">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-7 text-sm font-medium text-muted sm:px-8">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Anton Kravchenko · Poznań, Poland
          </p>
          <a
            href="#top"
            className="text-sm text-text no-underline transition-colors hover:text-ink"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
