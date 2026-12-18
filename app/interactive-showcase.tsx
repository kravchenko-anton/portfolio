"use client";

import Image from "next/image";
import { useState } from "react";
import {
  BOOKNEXT_METRICS,
  BOOKNEXT_SCREENS,
  CONTACTS,
  PROJECTS,
  type ProjectCategory,
} from "./data";
import { TrackedLink } from "./tracked-link";

type Page = "home" | "recruiters";

export function CopyEmailButton({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(CONTACTS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = CONTACTS.emailHref;
    }
  }

  return (
    <button
      id={compact ? "copy-email-compact" : "copy-email-btn"}
      type="button"
      onClick={handleCopy}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-text transition hover:border-border-strong hover:text-ink ${className}`}
      aria-label={`Copy email address ${CONTACTS.email}`}
    >
      {copied ? (
        <>
          <svg
            aria-hidden="true"
            className="size-3.5 text-ink"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span className="text-ink">Copied</span>
        </>
      ) : (
        <>
          <svg
            aria-hidden="true"
            className="size-3.5 text-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.9}
            viewBox="0 0 24 24"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          <span>{compact ? "Copy email" : CONTACTS.email}</span>
        </>
      )}
    </button>
  );
}

export function BooknextShowcase({ page }: { page: Page }) {
  const [activeId, setActiveId] = useState(BOOKNEXT_SCREENS[0].id);
  const active =
    BOOKNEXT_SCREENS.find((s) => s.id === activeId) ?? BOOKNEXT_SCREENS[0];

  return (
    <div className="matte-card overflow-hidden rounded-3xl">
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10">
        {/* Left: Product narrative, proof metrics, architecture & CTAs */}
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-ink px-3.5 py-1 text-xs font-semibold text-bg">
              Live on Apple App Store
            </span>
            <span className="rounded-full border border-border bg-bg px-3 py-1 text-xs font-medium text-text">
              Founder &amp; Solo Engineer
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Booknext — Book Reader &amp; Focus Mode
          </h3>

          <p className="mt-3 text-[15px] text-text sm:text-base">
            An offline-first mobile epub reading platform I designed,
            engineered, and shipped solo to the Apple App Store. Combines
            curated public-domain classics from Standard Ebooks, personal{" "}
            <code className="rounded border border-border bg-bg px-1.5 py-0.5 text-[13px] text-ink">
              .epub
            </code>{" "}
            file import, 8 customizable themes, 5 fonts, and Focus Mode with
            daily reading streaks.
          </p>

          {/* Verified metrics */}
          <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {BOOKNEXT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-border bg-bg px-3.5 py-3"
              >
                <dt className="text-[11px] text-muted">{metric.label}</dt>
                <dd className="mt-0.5 text-base font-semibold tracking-tight text-ink">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Production architecture */}
          <div className="mt-5 rounded-2xl border border-border bg-bg p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              Production Monorepo Architecture
            </p>
            <ul className="mt-2.5 space-y-1.5 text-sm text-text">
              <li>
                <strong className="font-medium text-ink">Mobile:</strong> Expo
                &amp; React Native (iOS/Android), offline epub cache, Apple
                &amp; Google Sign-In, EAS Build &amp; OTA updates.
              </li>
              <li>
                <strong className="font-medium text-ink">Backend:</strong>{" "}
                NestJS, Prisma, PostgreSQL, OpenAPI, AWS S3, Docker on VPS,
                Sentry, PostHog &amp; Prometheus.
              </li>
              <li>
                <strong className="font-medium text-ink">Web:</strong> Next.js
                product portal deployed at{" "}
                <TrackedLink
                  href={CONTACTS.booknextSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  page={page}
                  event="interaction"
                  kind="project"
                  name="booknext-website-inline"
                  className="font-medium text-ink underline decoration-border-strong underline-offset-4 hover:decoration-ink"
                >
                  booknext.anton-kravchenko.com
                </TrackedLink>
                .
              </li>
            </ul>
          </div>

          {/* Proof CTAs */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <TrackedLink
              href={CONTACTS.booknextAppStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              page={page}
              event="conversion"
              goal="appstore"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-bg no-underline transition hover:bg-text"
            >
              <svg
                aria-hidden="true"
                className="size-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.61.7-.114 1.85-1 2.95 1.07.08 2.16-.52 2.82-1.33" />
              </svg>
              Apple App Store
            </TrackedLink>
            <TrackedLink
              href={CONTACTS.booknextSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              page={page}
              event="interaction"
              kind="project"
              name="booknext-website"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-4 py-2.5 text-sm font-medium text-ink no-underline transition hover:border-border-strong hover:bg-border"
            >
              Product Website ↗
            </TrackedLink>
            <TrackedLink
              href={CONTACTS.booknextRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              page={page}
              event="interaction"
              kind="project"
              name="booknext-github"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-4 py-2.5 text-sm font-medium text-text no-underline transition hover:border-border-strong hover:text-ink"
            >
              Source Code (GitHub) ↗
            </TrackedLink>
          </div>
        </div>

        {/* Right: Interactive Apple App Store screenshot viewer */}
        <div className="flex flex-col items-center rounded-2xl border border-border bg-bg p-5">
          <div
            role="tablist"
            aria-label="Booknext Apple App Store screenshots"
            className="mb-4 flex flex-wrap justify-center gap-1.5"
          >
            {BOOKNEXT_SCREENS.map((screen) => {
              const isSelected = screen.id === active.id;
              return (
                <button
                  key={screen.id}
                  id={`booknext-tab-${screen.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(screen.id)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                    isSelected
                      ? "bg-ink text-bg"
                      : "border border-border bg-surface text-text hover:border-border-strong hover:text-ink"
                  }`}
                >
                  {screen.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-[240px] overflow-hidden rounded-2xl border border-border sm:w-[260px]">
            <Image
              key={active.id}
              src={active.image}
              alt={active.alt}
              width={300}
              height={650}
              unoptimized
              className="h-auto w-full object-cover"
              priority={active.id === "catalog"}
            />
          </div>

          <div className="mt-4 text-center">
            <p className="text-sm font-medium text-ink">{active.title}</p>
            <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted">
              {active.caption}
            </p>
          </div>
        </div>
      </div>

      {/* Compact strip of all 4 App Store screenshots for quick visual scanning */}
      <div className="border-t border-border bg-bg/60 px-6 py-4 sm:px-8">
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
          {BOOKNEXT_SCREENS.map((screen) => {
            const isSelected = screen.id === active.id;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => setActiveId(screen.id)}
                className={`group flex cursor-pointer items-center gap-2 rounded-xl border p-2 text-left transition ${
                  isSelected
                    ? "border-ink bg-surface text-ink"
                    : "border-border bg-bg text-muted hover:border-border-strong hover:text-text"
                }`}
              >
                <Image
                  src={screen.image}
                  alt={screen.label}
                  width={36}
                  height={78}
                  unoptimized
                  className="hidden h-10 w-auto shrink-0 rounded-md object-cover sm:block"
                />
                <span className="truncate text-xs font-medium">
                  {screen.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "products", label: "Shipped Products" },
  { id: "hackathons", label: "Hackathons & AI" },
  { id: "opensource", label: "Open Source & APIs" },
];

export function ProjectCatalog({ page }: { page: Page }) {
  const [filter, setFilter] = useState<ProjectCategory>("all");

  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-6 flex flex-wrap gap-2"
      >
        {FILTER_TABS.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              id={`project-filter-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setFilter(tab.id)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${
                active
                  ? "bg-ink text-bg"
                  : "border border-border bg-surface text-text hover:border-border-strong hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="matte-card flex h-full flex-col rounded-2xl p-5"
          >
            <span className="w-fit rounded-full border border-border bg-bg px-2.5 py-0.5 text-[11px] font-medium text-text">
              {project.badge}
            </span>

            <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-ink">
              {project.name}
            </h3>

            <p className="mt-1 text-xs font-medium text-muted">
              {project.tagline}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-text">
              {project.description}
            </p>

            <ul className="mt-3 space-y-1.5 border-t border-border pt-3 text-xs text-muted">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-text" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              {project.links.map((link) => (
                <TrackedLink
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  page={page}
                  event="interaction"
                  kind="project"
                  name={`${project.id}-${link.label.toLowerCase()}`}
                  className={
                    link.primary
                      ? "inline-flex items-center gap-1 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-bg no-underline transition hover:bg-text"
                      : "inline-flex items-center gap-1 rounded-full border border-border bg-bg px-3 py-1.5 text-xs font-medium text-text no-underline transition hover:border-border-strong hover:text-ink"
                  }
                >
                  {link.label} ↗
                </TrackedLink>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
