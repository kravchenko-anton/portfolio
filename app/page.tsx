import { CONTACTS } from "./data";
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
        <div className="mt-6 flex flex-wrap gap-3">
          <TrackedLink
            href={CONTACTS.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            page="home"
            event="conversion"
            goal="telegram"
            className={ctaButtonClassName}
          >
            Message on Telegram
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
            Connect on LinkedIn
          </TrackedLink>
          <TrackedLink
            href={CONTACTS.booknextAppStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            page="home"
            event="conversion"
            goal="appstore"
            className={ctaSecondaryButtonClassName}
          >
            Booknext on App Store ↗
          </TrackedLink>
        </div>
      }
    />
  );
}
