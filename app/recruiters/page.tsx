import type { Metadata } from "next";
import { CONTACTS } from "../data";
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
          <p className="mt-5 text-sm text-text">
            Actively open to{" "}
            <strong className="font-semibold text-ink">
              full-time or part-time Software Engineer roles
            </strong>{" "}
            — {CONTACTS.workModes}.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <TrackedLink
              href={CONTACTS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              page="recruiters"
              event="conversion"
              goal="linkedin"
              className={ctaButtonClassName}
            >
              Write me on LinkedIn
            </TrackedLink>
            <TrackedLink
              href={CONTACTS.emailHref}
              page="recruiters"
              event="conversion"
              goal="email"
              className={ctaSecondaryButtonClassName}
            >
              Email ({CONTACTS.email})
            </TrackedLink>
            <TrackedLink
              href={CONTACTS.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              page="recruiters"
              event="conversion"
              goal="telegram"
              className={ctaSecondaryButtonClassName}
            >
              Telegram ({CONTACTS.telegramHandle})
            </TrackedLink>
          </div>
        </>
      }
    />
  );
}
