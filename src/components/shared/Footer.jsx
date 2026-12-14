import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaRegClock,
  FaShieldAlt,
  FaTiktok,
  FaTruck,
  FaUndoAlt,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";

/* Existing business details — reused from the previous footer. */
const CONTACT = {
  phone: "+92 300 0000000",
  phoneHref: "tel:+923000000000",
  email: "hello@rangva.pk",
  hours: "Mon–Sat, 10am – 7pm (PKT)",
  location: "Karachi, Pakistan",
};

/*
 * WhatsApp reuses the number already wired in Contact / TrackOrder /
 * PaymentConfirmation. No Instagram, Facebook, TikTok or YouTube profile URL
 * exists anywhere in the project, so those stay inert (with an accessible
 * "coming soon" label) instead of being invented. Add a URL to `href` once a
 * profile exists.
 */
const SOCIALS = [
  { label: "Instagram", icon: FaInstagram, href: "" },
  { label: "Facebook", icon: FaFacebookF, href: "" },
  { label: "TikTok", icon: FaTiktok, href: "" },
  { label: "WhatsApp", icon: FaWhatsapp, href: "https://wa.me/923000000000" },
  { label: "YouTube", icon: FaYoutube, href: "" },
];

const SHOP_LINKS = [
  { label: "Women", to: "/products?category=Women" },
  { label: "Men", to: "/products?category=Men" },
  { label: "Skincare", to: "/products?department=BEAUTY&category=Skincare" },
  { label: "Makeup", to: "/products?department=BEAUTY&category=Makeup" },
  { label: "Footwear", to: "/products?category=Footwear" },
  { label: "Sale", to: "/products?sortby=asc" },
];

const HELP_LINKS = [
  { label: "About Rangva", to: "/about" },
  { label: "Contact Us", to: "/contact" },
  { label: "Track My Order", to: "/track-order" },
  { label: "Returns & Exchange", to: "/contact" },
  { label: "Shipping Policy", to: "/contact" },
  { label: "Size Guide", to: "/contact" },
];

const SERVICES = [
  { label: "Free Delivery Across Pakistan", icon: FaTruck },
  { label: "Secure Payments", icon: FaShieldAlt },
  { label: "Easy Returns", icon: FaUndoAlt },
];

/** Subtle line-art floral ornament for the footer corners. */
const CornerFlourish = ({ position }) => (
  <svg
    className={`rangva-footer__flourish rangva-footer__flourish--${position}`}
    viewBox="0 0 240 240"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <g stroke="currentColor" strokeWidth="1" strokeLinecap="round">
      <path d="M4 4c62 4 104 30 128 72 16 28 22 62 20 104" opacity=".9" />
      <path d="M22 22c44 8 74 30 92 62 12 22 17 48 16 78" opacity=".55" />
      <path d="M70 18c-6 20-4 38 6 54 8 13 20 23 34 30" opacity=".7" />
      <path d="M96 40c14 2 25 9 33 20" opacity=".5" />
      <path d="M40 74c18 0 33 6 45 17" opacity=".5" />
      <path d="M78 30c3 10 3 19 0 28" opacity=".4" />
      <path d="M30 90c10 2 18 7 24 15" opacity=".4" />
      <path d="M112 66c-8 6-12 14-12 24 0 8 3 15 8 21" opacity=".35" />
      <path d="M58 116c8-6 17-8 27-6" opacity=".3" />
    </g>
  </svg>
);

/** Thin gold wave decoration used at the top and above the copyright bar. */
const GoldWave = ({ className = "" }) => (
  <div className={`rangva-footer__wave ${className}`} aria-hidden="true">
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" fill="none">
      <path
        d="M0 52C180 18 340 78 520 56s340-44 520-20 260 34 400 12"
        stroke="rgba(214,173,89,0.35)"
        strokeWidth="1"
      />
      <path
        d="M0 66C200 34 360 88 560 64s340-40 520-16 240 30 360 14"
        stroke="rgba(214,173,89,0.16)"
        strokeWidth="1"
      />
      <path
        d="M0 78C220 52 380 96 600 72s320-34 500-10 220 24 340 12"
        stroke="rgba(214,173,89,0.08)"
        strokeWidth="1"
      />
    </svg>
  </div>
);

/** Centred gold lotus emblem for the signature footer bottom band. */
const LotusEmblem = () => (
  <svg
    className="rangva-footer__lotus"
    viewBox="0 0 64 44"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <g stroke="currentColor" strokeWidth="1" strokeLinecap="round">
      <path d="M32 39C26.2 31.6 26 22.4 32 11c6 11.4 5.8 20.6 0 28Z" />
      <path d="M32 39c-7.9-3.6-12.6-10.8-13.4-21.4 7 3.6 12.2 9.4 13.4 15.9" />
      <path d="M32 39c7.9-3.6 12.6-10.8 13.4-21.4-7 3.6-12.2 9.4-13.4 15.9" />
      <path d="M32 39C22.6 37.2 15 31.2 11 21c7.4.7 13.9 4.6 18.3 10.7" />
      <path d="M32 39c9.4-1.8 17-7.8 21-18-7.4.7-13.9 4.6-18.3 10.7" />
      <path d="M12 40.5c12.6 4.4 27.4 4.4 40 0" />
    </g>
  </svg>
);

const Footer = () => {
  return (
    <footer className="rangva-footer">
      <GoldWave className="rangva-footer__wave--top" />
      <CornerFlourish position="left" />
      <CornerFlourish position="right" />

      <div className="rangva-container rangva-footer__inner">
        <div className="rangva-footer__grid">
          {/* Brand */}
          <div className="rangva-footer__brand">
            <Link
              to="/"
              className="rangva-footer__logo"
              aria-label="Rangva home"
            >
              RANGVA
            </Link>
            <p className="rangva-footer__tagline" lang="ur" dir="rtl">
              فیشن اور خوبصورتی — ایک ہی جگہ
            </p>
            <p className="rangva-footer__desc">
              Pakistani fashion aur clean beauty ka ek curated store. Karachi se
              Pakistan bhar tak deliver karte hain — cash on delivery ke saath.
            </p>

            <ul className="rangva-footer__services">
              {SERVICES.map((service) => {
                const ServiceIcon = service.icon;
                return (
                  <li key={service.label} className="rangva-footer__service">
                    <span className="rangva-footer__service-icon">
                      <ServiceIcon aria-hidden="true" />
                    </span>
                    <span>{service.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Shop */}
          <nav className="rangva-footer__col" aria-label="Shop">
            <h3 className="rangva-footer__heading">Shop</h3>
            <ul className="rangva-footer__links">
              {SHOP_LINKS.map(({ label, to }) => (
                <li key={label}>
                  <Link className="rangva-footer__link" to={to}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Help */}
          <nav className="rangva-footer__col" aria-label="Help">
            <h3 className="rangva-footer__heading">Help</h3>
            <ul className="rangva-footer__links">
              {HELP_LINKS.map(({ label, to }) => (
                <li key={label}>
                  <Link className="rangva-footer__link" to={to}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="rangva-footer__col rangva-footer__contact">
            <h3 className="rangva-footer__heading">Contact</h3>
            <ul className="rangva-footer__contact-list">
              <li className="rangva-footer__contact-row">
                <FaPhoneAlt
                  className="rangva-footer__contact-icon"
                  aria-hidden="true"
                />
                <a className="rangva-footer__contact-link" href={CONTACT.phoneHref}>
                  {CONTACT.phone}
                </a>
              </li>
              <li className="rangva-footer__contact-row">
                <FaEnvelope
                  className="rangva-footer__contact-icon"
                  aria-hidden="true"
                />
                <a
                  className="rangva-footer__contact-link"
                  href={`mailto:${CONTACT.email}`}
                >
                  {CONTACT.email}
                </a>
              </li>
              <li className="rangva-footer__contact-row">
                <FaRegClock
                  className="rangva-footer__contact-icon"
                  aria-hidden="true"
                />
                <span>{CONTACT.hours}</span>
              </li>
              <li className="rangva-footer__contact-row">
                <FaMapMarkerAlt
                  className="rangva-footer__contact-icon"
                  aria-hidden="true"
                />
                <span>{CONTACT.location}</span>
              </li>
            </ul>

            <div className="rangva-footer__social">
              {SOCIALS.map((social) => {
                const SocialIcon = social.icon;
                return social.href ? (
                  <a
                    key={social.label}
                    className="rangva-footer__social-link"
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
                    className="rangva-footer__social-link is-disabled"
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
        </div>
      </div>

      <GoldWave />

      <div className="rangva-container">
        <div className="rangva-footer__bottom">
          <p className="rangva-footer__copy">
            © {new Date().getFullYear()} Rangva. All rights reserved.
          </p>

          <div className="rangva-footer__emblem" aria-hidden="true">
            <span className="rangva-footer__emblem-line" />
            <LotusEmblem />
            <span className="rangva-footer__emblem-line" />
          </div>

          <p className="rangva-footer__made">
            Made with <span className="rangva-footer__heart">❤</span> in
            Pakistan
            <span className="rangva-footer__dot" aria-hidden="true">
              ·
            </span>
            Prices in PKR
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
