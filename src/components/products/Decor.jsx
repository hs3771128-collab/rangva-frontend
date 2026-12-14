/**
 * Decorative gold line-art used by the products discovery canvas.
 *
 * Everything is inline SVG so it scales with the layout, inherits the gold
 * stroke colour from CSS, and never shows up as a separate "pasted" image.
 */

/** One botanical spray; mirror it for the opposite edge. */
export const BotanicalSpray = ({ className = "" }) => (
  <svg
    className={`rangva-botanical ${className}`}
    viewBox="0 0 320 560"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <g
      stroke="currentColor"
      strokeWidth="1.05"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 556C58 486 84 424 110 356s54-130 106-188" />
      <path d="M64 470c22-8 40-24 52-46-22 2-40 16-52 46Z" />
      <path d="M52 470c-20-8-34-26-38-50 22 2 38 16 46 42" />
      <path d="M84 410c24-10 42-28 52-52-24 4-42 18-54 48Z" />
      <path d="M74 412c-22-6-38-24-44-48 24 4 40 18 48 44" />
      <path d="M108 344c24-10 40-28 48-50-22 2-40 16-50 44Z" />
      <path d="M98 346c-22-8-38-26-42-48 22 4 38 18 46 44" />
      <path d="M132 288c22-10 38-26 46-46-22 2-38 14-48 42Z" />
      <path d="M124 290c-20-8-34-24-38-46 22 4 36 16 42 42" />
      <path d="M158 232c20-8 34-24 42-44-20 2-36 14-44 38Z" />
      <path d="M150 234c-18-8-32-24-36-42 20 4 34 16 40 38" />
      <path d="M186 184c18-8 30-22 38-40-20 2-32 12-40 34Z" />
      <path d="M178 186c-16-8-28-22-32-38 18 4 30 14 36 34" />
      <path d="M212 148c14-8 24-18 30-32-16 2-28 10-34 28Z" />
      <path d="M206 150c-14-6-24-18-28-32 16 4 26 12 32 28" />
      <path d="M144 300c-8 24-6 46 4 66" />
      <path d="M148 302c10 22 10 44 2 64" />
      <path d="M90 414c-4 18-2 34 6 48" />
      <path d="M56 498c-2 14 0 26 6 36" />
      <path d="M226 156c6 14 6 28 0 40" />
      <path d="M104 350c6 16 6 30 0 44" />
    </g>
    <g fill="currentColor" opacity="0.16">
      <circle cx="222" cy="126" r="3.2" />
      <circle cx="234" cy="136" r="2.2" />
      <circle cx="212" cy="138" r="1.8" />
      <circle cx="150" cy="206" r="2.6" />
      <circle cx="160" cy="198" r="1.6" />
      <circle cx="96" cy="470" r="2.2" />
      <circle cx="44" cy="538" r="1.8" />
    </g>
  </svg>
);

/**
 * Flowing gold underline for the "Style Your Way" script lockup.
 * Two strokes of different weight give it the hand-drawn campaign feel.
 */
export const GoldSwoosh = ({ className = "" }) => (
  <svg
    className={`rangva-swoosh ${className}`}
    viewBox="0 0 260 42"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient id="rangva-swoosh-gold" x1="0" y1="0" x2="260" y2="0">
        <stop offset="0" stopColor="#C6A052" stopOpacity="0.3" />
        <stop offset="0.25" stopColor="#A98236" />
        <stop offset="0.7" stopColor="#C6A052" />
        <stop offset="1" stopColor="#C6A052" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path
      d="M4 27C48 15 104 9 172 12c28 1 56 4 84 9"
      stroke="url(#rangva-swoosh-gold)"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M18 34C64 23 120 17 188 20"
      stroke="#A98236"
      strokeOpacity="0.42"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

export default BotanicalSpray;
