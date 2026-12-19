"use client";

import Image from "next/image";
import { useState } from "react";
import { BOOKNEXT_METRICS, BOOKNEXT_SCREENS, CONTACTS } from "./data";
import { TrackedLink } from "./tracked-link";

type Page = "home" | "recruiters";

export const btnBase =
  "inline-flex h-9 items-center justify-center gap-1.5 rounded border px-3 text-sm font-semibold no-underline transition-colors";

export const btnPrimary = `${btnBase} border-ink bg-ink text-bg hover:bg-ink/90`;

export const btnSecondary = `${btnBase} border-border bg-surface text-ink hover:bg-surface-hover`;

export function EmailButton({
  page,
  showAddress = false,
}: {
  page: Page;
  showAddress?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(CONTACTS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = CONTACTS.emailHref;
    }
  }

  return (
    <div className="inline-flex h-9 items-center overflow-hidden rounded border border-border bg-surface">
      <TrackedLink
        href={CONTACTS.emailHref}
        page={page}
        event="conversion"
        goal="email"
        className="inline-flex h-full items-center px-3 text-sm font-semibold text-ink no-underline transition-colors hover:bg-surface-hover"
      >
        {showAddress ? CONTACTS.email : "Email"}
      </TrackedLink>
      <span aria-hidden="true" className="h-4 w-px bg-border" />
      <button
        id="copy-email-btn"
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${CONTACTS.email}`}
        title={copied ? "Copied" : `Copy ${CONTACTS.email}`}
        className="inline-flex h-full cursor-pointer items-center gap-1 px-2.5 text-xs font-medium text-text transition-colors hover:bg-surface-hover hover:text-ink"
      >
        {copied ? (
          <span className="text-ink">Copied</span>
        ) : (
          <svg
            aria-hidden="true"
            className="size-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.9}
            viewBox="0 0 24 24"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        )}
      </button>
    </div>
  );
}

export function BooknextShowcase({ page }: { page: Page }) {
  const [activeId, setActiveId] = useState(BOOKNEXT_SCREENS[0].id);
  const active =
    BOOKNEXT_SCREENS.find((s) => s.id === activeId) ?? BOOKNEXT_SCREENS[0];

  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
      {/* Left: Booknext-style editorial text directly on canvas */}
      <div className="flex flex-col">
        <p className="text-sm font-medium text-muted">
          Flagship Product · Apple App Store
        </p>

        <h2
          id="booknext-heading"
          className="mt-2 text-2xl font-semibold tracking-tight text-ink md:text-3xl"
        >
          Booknext
        </h2>

        <p className="mt-4 text-base font-medium leading-relaxed text-text md:text-lg">
          Offline-first mobile epub reader &amp; Focus Mode app built solo.
          Public-domain Standard Ebooks classics, personal{" "}
          <code className="rounded border border-border bg-surface px-1.5 py-0.5 text-sm text-ink">
            .epub
          </code>{" "}
          imports, 8 IDE themes, and daily reading streaks.
        </p>

        <dl className="mt-6 flex flex-wrap gap-x-7 gap-y-3 border-y border-border/80 py-4">
          {BOOKNEXT_METRICS.map((metric) => (
            <div key={metric.label} className="whitespace-nowrap">
              <dd className="text-base font-semibold text-ink">
                {metric.value}
              </dd>
              <dt className="text-xs font-medium text-muted">{metric.label}</dt>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-xs font-medium text-muted">
          React Native · NestJS · PostgreSQL · Next.js · Docker · AWS S3
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <TrackedLink
            href={CONTACTS.booknextAppStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            page={page}
            event="conversion"
            goal="appstore"
            className={btnPrimary}
          >
            App Store
          </TrackedLink>
          <TrackedLink
            href={CONTACTS.booknextSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            page={page}
            event="interaction"
            kind="project"
            name="booknext-website"
            className={btnSecondary}
          >
            Website
          </TrackedLink>
          <TrackedLink
            href={CONTACTS.booknextRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            page={page}
            event="interaction"
            kind="project"
            name="booknext-github"
            className={btnSecondary}
          >
            GitHub
          </TrackedLink>
        </div>
      </div>

      {/* Right: Clean Booknext-style bordered screen + sharp 4px tabs */}
      <div className="flex flex-col items-center md:items-end">
        <div className="flex flex-col items-center">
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
                  className={`cursor-pointer rounded border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "border-ink bg-ink text-bg"
                      : "border-border bg-surface text-text hover:bg-surface-hover hover:text-ink"
                  }`}
                >
                  {screen.label}
                </button>
              );
            })}
          </div>

          <div className="media-frame w-[240px] sm:w-[256px]">
            <Image
              key={active.id}
              src={active.image}
              alt={active.alt}
              width={300}
              height={650}
              unoptimized
              className="animate-soft-fade h-auto w-full object-cover"
              priority={active.id === "catalog"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
