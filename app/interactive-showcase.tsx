"use client";

import Image from "next/image";
import { useState } from "react";
import { BOOKNEXT_METRICS, BOOKNEXT_SCREENS, CONTACTS } from "./data";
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
    <div className="matte-card rounded-3xl p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10">
        {/* Left: Clean summary, metrics, compact stack, actions */}
        <div className="flex flex-col">
          <span className="w-fit rounded-full bg-ink px-3.5 py-1 text-xs font-semibold text-bg">
            Apple Store
          </span>

          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Booknext
          </h3>

          <p className="mt-2.5 text-[15px] leading-relaxed text-text sm:text-base">
            Offline-first mobile epub reader &amp; Focus Mode app built solo and
            published on the Apple App Store. Features Standard Ebooks classics,
            personal{" "}
            <code className="rounded border border-border bg-bg px-1.5 py-0.5 text-[13px] text-ink">
              .epub
            </code>{" "}
            import, 8 IDE-inspired themes, 5 fonts, and daily reading streaks.
          </p>

          <dl className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {BOOKNEXT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-border bg-bg px-3 py-2.5"
              >
                <dt className="text-[11px] text-muted">{metric.label}</dt>
                <dd className="mt-0.5 text-sm font-semibold text-ink sm:text-base">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 text-xs leading-relaxed text-muted">
            <strong className="font-medium text-text">Stack:</strong> Expo ·
            React Native · NestJS · Prisma · PostgreSQL · Next.js · Docker · AWS
            S3
          </p>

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
              Apple Store
            </TrackedLink>
            <TrackedLink
              href={CONTACTS.booknextSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              page={page}
              event="interaction"
              kind="project"
              name="booknext-website"
              className="inline-flex items-center gap-1 rounded-full border border-border bg-bg px-4 py-2.5 text-sm font-medium text-ink no-underline transition hover:border-border-strong"
            >
              Website ↗
            </TrackedLink>
            <TrackedLink
              href={CONTACTS.booknextRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              page={page}
              event="interaction"
              kind="project"
              name="booknext-github"
              className="inline-flex items-center gap-1 rounded-full border border-border bg-bg px-4 py-2.5 text-sm font-medium text-text no-underline transition hover:border-border-strong hover:text-ink"
            >
              GitHub ↗
            </TrackedLink>
          </div>
        </div>

        {/* Right: Minimal single-row tabs + App Store screenshot */}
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
                  className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium transition ${
                    isSelected
                      ? "bg-ink text-bg"
                      : "border border-border bg-bg text-text hover:border-border-strong hover:text-ink"
                  }`}
                >
                  {screen.label}
                </button>
              );
            })}
          </div>

          <div className="w-[232px] overflow-hidden rounded-2xl border border-border sm:w-[248px]">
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
        </div>
      </div>
    </div>
  );
}
