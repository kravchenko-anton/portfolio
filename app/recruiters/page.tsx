import type { Metadata } from "next";
import { CONTACTS } from "../data";
import { EmailButton } from "../interactive-showcase";
import {
  ctaButtonClassName,
  ctaSecondaryButtonClassName,
  Profile,
} from "../profile";
import { TrackedLink } from "../tracked-link";

export const metadata: Metadata = {
  title: "For Recruiters & Engineering Teams",
  description:
    "Hire Anton Kravchenko — Software Engineer & Computer Science student at Adam Mickiewicz University (Poznań). Open to Remote or Hybrid (Poznań, Wrocław, Warsaw) roles. Email antkra3@st.amu.edu.pl or connect on LinkedIn.",
  alternates: {
    canonical: "/recruiters",
  },
};

export default function RecruitersPage() {
  return (
    <Profile
      page="recruiters"
      cta={
        <>
          <p className="mt-3 text-sm font-medium text-muted">
            Open to{" "}
            <span className="text-ink">
              full-time &amp; part-time Software Engineer roles
            </span>{" "}
            — {CONTACTS.workModes}.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <TrackedLink
              href={CONTACTS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              page="recruiters"
              event="conversion"
              goal="linkedin"
              className={ctaButtonClassName}
            >
              LinkedIn
            </TrackedLink>

            <EmailButton page="recruiters" showAddress />

            <TrackedLink
              href={CONTACTS.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              page="recruiters"
              event="conversion"
              goal="telegram"
              className={ctaSecondaryButtonClassName}
            >
              Telegram
            </TrackedLink>

            <TrackedLink
              href={CONTACTS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              page="recruiters"
              event="interaction"
              kind="profile"
              name="github-hero"
              className={ctaSecondaryButtonClassName}
            >
              GitHub
            </TrackedLink>
          </div>
        </>
      }
    />
  );
}
