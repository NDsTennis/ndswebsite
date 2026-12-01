/**
 * Central, non-translated site configuration.
 * Translated copy lives in content/dictionaries/{de,en}.ts.
 */

export const siteConfig = {
  brand: "NDS",
  legalName: "Dumitrescu Vlad Andreeas",
  publicName: "Andy Dumitrescu",
  domain: "nds-game.com",
  siteUrl: "https://www.nds-game.com",
} as const;

/**
 * IMPORTANT: the final slogan has not been selected yet.
 * Edit these two lines only — every part of the site reads the slogan from here.
 */
export const heroSlogan = {
  de: "Schärfe dein Spiel.",
  en: "Sharpen your Game.",
} as const;

/**
 * Section/anchor ids used for in-page nav scrolling (locale-independent).
 * "about" and "experience" are two anchors inside the same editorial
 * About/Experience section (see components/sections/about-section.tsx),
 * matching the brief's 5-item nav (Über mich / Erfahrung / Training /
 * Bewertungen / Kontakt) without splitting it into two separate sections.
 */
export const sectionIds = {
  about: "ueber-mich",
  experience: "erfahrung",
  training: "training",
  reviews: "bewertungen",
  contact: "kontakt",
} as const;

/**
 * Contact configuration. The environment variable remains the deployment
 * source of truth, while this public fallback keeps local previews useful.
 */
export const contactConfig = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "andy.promatch@gmail.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "", // digits only, e.g. "491511234567"
} as const;

export const socialLinks = {
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
} as const;

/**
 * Legal / business details shown in the Impressum, privacy policy and
 * structured data. Leave a field empty until it is confirmed — empty fields
 * render a visible "wird ergänzt" note instead of invented data.
 *
 * OWNER TODO: fill in the postal address (required by § 5 DDG).
 */
export const legalConfig = {
  name: siteConfig.legalName,
  street: process.env.NEXT_PUBLIC_LEGAL_STREET ?? "",
  postalCodeCity: process.env.NEXT_PUBLIC_LEGAL_CITY ?? "",
  vatId: process.env.NEXT_PUBLIC_LEGAL_VAT_ID ?? "",
  region: "Köln & Bonn",
} as const;
