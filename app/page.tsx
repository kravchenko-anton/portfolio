import { CONTACTS } from "./data";
import { EmailButton } from "./interactive-showcase";
import {
  ctaButtonClassName,
  ctaSecondaryButtonClassName,
  Profile,
} from "./profile";
import { TrackedLink } from "./tracked-link";

export default function Home() {
  return (
    <Profile
      page="home"
      cta={
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <TrackedLink
            href={CONTACTS.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            page="home"
            event="conversion"
            goal="telegram"
            className={ctaButtonClassName}
          >
            Telegram
          </TrackedLink>

          <TrackedLink
            href={CONTACTS.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            page="home"
            event="conversion"
            goal="linkedin"
            className={ctaSecondaryButtonClassName}
          >
            LinkedIn
          </TrackedLink>

          <TrackedLink
            href={CONTACTS.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            page="home"
            event="interaction"
            kind="profile"
            name="github-hero"
            className={ctaSecondaryButtonClassName}
          >
            GitHub
          </TrackedLink>

          <EmailButton page="home" showAddress />
        </div>
      }
    />
  );
}
