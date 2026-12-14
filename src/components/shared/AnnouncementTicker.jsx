import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";
import { ANNOUNCEMENTS } from "../../utils/announcements";

/*
 * No public Instagram / Facebook / TikTok profile URL exists in the project,
 * so those icons stay inert (with an accessible "coming soon" label) instead of
 * pointing at a made-up handle. WhatsApp reuses the support number already used
 * by the footer and contact pages.
 */
const SOCIALS = [
  { label: "Instagram", icon: FaInstagram, href: "" },
  { label: "Facebook", icon: FaFacebookF, href: "" },
  { label: "TikTok", icon: FaTiktok, href: "" },
  { label: "WhatsApp", icon: FaWhatsapp, href: "https://wa.me/923000000000" },
];

/**
 * Premium announcement ticker.
 *
 * The list is rendered twice inside each of the two groups and the track slides
 * by exactly -50%, so the loop is seamless (the second group starts where the
 * first one ended) and the strip stays filled on very wide screens.
 *
 * Only the first group is exposed to assistive tech via the sr-only list; the
 * moving copies are aria-hidden so screen readers do not repeat the messages.
 */
const AnnouncementTicker = () => {
  // Repeat the configured messages so one group is wider than any viewport.
  const items = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];

  const group = (groupIndex) => (
    <ul className="rangva-ticker__group">
      {items.map((item, index) => {
        const AnnIcon = item.icon;
        return (
          <li key={`${groupIndex}-${index}-${item.text}`} className="rangva-ticker__item">
            <AnnIcon className="rangva-ticker__icon" aria-hidden="true" />
            <span>{item.text}</span>
            <span className="rangva-ticker__sep" aria-hidden="true">
              ✦
            </span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section className="rangva-ticker" aria-label="Store announcements">
      {/* Accessible, non-animated copy of the announcements. */}
      <ul className="sr-only">
        {ANNOUNCEMENTS.map(({ text }) => (
          <li key={text}>{text}</li>
        ))}
      </ul>

      <div className="rangva-ticker__bar">
        <div className="rangva-ticker__viewport" aria-hidden="true">
          <div className="rangva-ticker__track">
            {group(0)}
            {group(1)}
          </div>
        </div>

        <div className="rangva-ticker__follow">
          <span className="rangva-ticker__follow-label">Follow Us:</span>
          {SOCIALS.map((social) => {
            const SocialIcon = social.icon;
            return social.href ? (
              <a
                key={social.label}
                className="rangva-ticker__social"
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={social.label}
                title={social.label}
              >
                <SocialIcon aria-hidden="true" />
              </a>
            ) : (
              <span
                key={social.label}
                className="rangva-ticker__social is-disabled"
                role="img"
                aria-label={`${social.label} — link coming soon`}
                title={`${social.label} — link coming soon`}
              >
                <SocialIcon aria-hidden="true" />
              </span>
            );
          })}
        </div>
      </div>

      <div className="rangva-ticker__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 8" preserveAspectRatio="none" fill="none">
          <path
            d="M0 5C120 1 240 7 360 4s240-5 360-2 240 6 360 3 240-4 360-1"
            stroke="rgba(198,160,82,0.55)"
            strokeWidth="1"
          />
          <path
            d="M0 2.5C130 6 250 1 380 3.5s240 4 370 1.5 240-4 370-1.5 220 3 320 .5"
            stroke="rgba(198,160,82,0.22)"
            strokeWidth="0.8"
          />
        </svg>
      </div>
    </section>
  );
};

export default AnnouncementTicker;
