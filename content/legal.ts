/**
 * Impressum and privacy policy (DE + EN).
 *
 * Business details come from `legalConfig` in content/site.ts. Missing
 * values render as "wird ergänzt" — nothing is invented. Have both texts
 * checked legally once the postal address is filled in.
 */
import { contactConfig, legalConfig, siteConfig } from "./site";
import type { LegalDictionary, Locale } from "./types";

const UPDATED = { de: "Stand: Dezember 2026", en: "Last updated: December 2026" };

function value(text: string, locale: Locale) {
  return text || (locale === "de" ? "[wird ergänzt]" : "[to be added]");
}

function address(locale: Locale): string[] {
  return [
    legalConfig.name,
    value(legalConfig.street, locale),
    value(legalConfig.postalCodeCity, locale),
    locale === "de" ? "Deutschland" : "Germany",
  ];
}

export function impressum(locale: Locale): LegalDictionary {
  const email = contactConfig.email;

  if (locale === "en") {
    return {
      title: "Legal notice",
      description: `Legal notice for ${siteConfig.brand} – personal tennis coaching with ${siteConfig.publicName}.`,
      updated: UPDATED.en,
      sections: [
        { heading: "Information pursuant to § 5 DDG", paragraphs: address("en") },
        {
          heading: "Contact",
          paragraphs: [`Email: ${email}`, "Phone and WhatsApp details are provided on request."],
        },
        ...(legalConfig.vatId
          ? [{ heading: "VAT ID", paragraphs: [`VAT identification number pursuant to § 27a UStG: ${legalConfig.vatId}`] }]
          : []),
        {
          heading: "Responsible for content pursuant to § 18 (2) MStV",
          paragraphs: [`${legalConfig.name}, address as above.`],
        },
        {
          heading: "Consumer dispute resolution",
          paragraphs: [
            "I am neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.",
          ],
        },
        {
          heading: "Liability for content and links",
          paragraphs: [
            "The content of this website has been prepared with great care. No guarantee can be given for its accuracy, completeness or timeliness. The operators of linked external websites are solely responsible for their content. Infringing content will be removed as soon as it becomes known.",
          ],
        },
        {
          heading: "Copyright and image rights",
          paragraphs: [
            `Texts and photographs on this website are owned by ${siteConfig.publicName} or used with the permission of the rights holders. People shown in photographs have consented to publication. Any use beyond private viewing requires prior written consent.`,
          ],
        },
      ],
    };
  }

  return {
    title: "Impressum",
    description: `Impressum von ${siteConfig.brand} – Personal Tennis Coaching mit ${siteConfig.publicName} in Köln und Bonn.`,
    updated: UPDATED.de,
    sections: [
      { heading: "Angaben gemäß § 5 DDG", paragraphs: address("de") },
      {
        heading: "Kontakt",
        paragraphs: [`E-Mail: ${email}`, "Telefon und WhatsApp auf Anfrage."],
      },
      ...(legalConfig.vatId
        ? [{ heading: "Umsatzsteuer", paragraphs: [`Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: ${legalConfig.vatId}`] }]
        : []),
      {
        heading: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
        paragraphs: [`${legalConfig.name}, Anschrift wie oben.`],
      },
      {
        heading: "Verbraucherstreitbeilegung",
        paragraphs: [
          "Ich bin nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
        ],
      },
      {
        heading: "Haftung für Inhalte und Links",
        paragraphs: [
          "Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität kann jedoch keine Gewähr übernommen werden. Für Inhalte verlinkter externer Seiten sind ausschließlich deren Betreiber verantwortlich. Bei Bekanntwerden von Rechtsverletzungen werden entsprechende Inhalte umgehend entfernt.",
        ],
      },
      {
        heading: "Urheber- und Bildrechte",
        paragraphs: [
          `Texte und Fotos auf dieser Website stammen von ${siteConfig.publicName} oder werden mit Erlaubnis der Rechteinhaber verwendet. Abgebildete Personen haben der Veröffentlichung zugestimmt. Eine Nutzung über die private Ansicht hinaus bedarf der vorherigen schriftlichen Zustimmung.`,
        ],
      },
    ],
  };
}

export function datenschutz(locale: Locale): LegalDictionary {
  const email = contactConfig.email;
  const controller = [...address(locale), `${locale === "de" ? "E-Mail" : "Email"}: ${email}`];

  if (locale === "en") {
    return {
      title: "Privacy policy",
      description: `How ${siteConfig.brand} processes personal data on nds-game.com.`,
      updated: UPDATED.en,
      sections: [
        { heading: "1. Controller", paragraphs: controller },
        {
          heading: "2. In short",
          paragraphs: [
            "This website uses no analytics, no tracking and no marketing cookies. Fonts are served from our own server; no connection to Google or other font providers is made. Personal data is only processed when you send it to us via a form or when it is technically necessary to deliver the website.",
          ],
        },
        {
          heading: "3. Hosting and server log files",
          paragraphs: [
            "The website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. When you visit, technically necessary data is processed (IP address, date and time, page requested, browser type) to deliver the website securely. Legal basis: Art. 6 (1) (f) GDPR. Data may be transferred to the USA; Vercel is certified under the EU-US Data Privacy Framework and standard contractual clauses apply.",
          ],
        },
        {
          heading: "4. Contact form and training enquiries",
          paragraphs: [
            "If you use the contact form, we process your name, email address, optionally your phone number, the type of enquiry and your message in order to answer your enquiry. Legal basis: Art. 6 (1) (b) GDPR (pre-contractual measures) and Art. 6 (1) (f) GDPR (legitimate interest in answering enquiries).",
            "The data is stored with Supabase Inc. (database hosted in the EU, region Ireland). Enquiries are deleted once they are no longer needed, unless statutory retention periods apply.",
          ],
        },
        {
          heading: "5. Reviews",
          paragraphs: [
            "If you submit a review, we process the name you enter, your star rating and your text. Every review is checked before publication. Publication is based on your consent (Art. 6 (1) (a) GDPR), which you can withdraw at any time by email — the review will then be removed. Please use only a first name or initials if you do not want to be identifiable.",
          ],
        },
        {
          heading: "6. Contact by email or WhatsApp",
          paragraphs: [
            "If you contact us by email or WhatsApp, we process your details to handle your request. WhatsApp is a service of WhatsApp Ireland Ltd. (Meta), whose privacy terms also apply. Using it is voluntary; the contact form and email are available as alternatives.",
          ],
        },
        {
          heading: "7. Cookies",
          paragraphs: [
            "The public website sets no cookies. Only the password-protected admin area uses a technically necessary session cookie.",
          ],
        },
        {
          heading: "8. Your rights",
          paragraphs: [
            "You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and to object (Art. 21). You can withdraw consent at any time (Art. 7 (3) GDPR). A short email is enough.",
            "You may also lodge a complaint with a supervisory authority, e.g. the State Commissioner for Data Protection and Freedom of Information of North Rhine-Westphalia (LDI NRW).",
          ],
        },
        {
          heading: "9. Encryption",
          paragraphs: ["This website uses TLS encryption (recognisable by “https://” in the address bar)."],
        },
      ],
    };
  }

  return {
    title: "Datenschutzerklärung",
    description: `Wie ${siteConfig.brand} auf nds-game.com personenbezogene Daten verarbeitet.`,
    updated: UPDATED.de,
    sections: [
      { heading: "1. Verantwortlicher", paragraphs: controller },
      {
        heading: "2. Das Wichtigste in Kürze",
        paragraphs: [
          "Diese Website verwendet keine Analyse-Tools, kein Tracking und keine Marketing-Cookies. Schriftarten werden vom eigenen Server geladen; es wird keine Verbindung zu Google oder anderen Schriftanbietern aufgebaut. Personenbezogene Daten werden nur verarbeitet, wenn du sie uns über ein Formular schickst oder wenn es für die technische Bereitstellung der Website nötig ist.",
        ],
      },
      {
        heading: "3. Hosting und Server-Logfiles",
        paragraphs: [
          "Die Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA gehostet. Beim Aufruf werden technisch notwendige Daten verarbeitet (IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browsertyp), um die Website sicher bereitzustellen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Eine Übermittlung in die USA ist möglich; Vercel ist nach dem EU-US Data Privacy Framework zertifiziert, zusätzlich gelten Standardvertragsklauseln.",
        ],
      },
      {
        heading: "4. Kontaktformular und Trainingsanfragen",
        paragraphs: [
          "Wenn du das Kontaktformular nutzt, verarbeiten wir Name, E-Mail-Adresse, optional Telefonnummer, Anfrageart und Nachricht, um deine Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) sowie Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen).",
          "Die Daten werden bei Supabase Inc. gespeichert (Datenbank in der EU, Region Irland). Anfragen werden gelöscht, sobald sie nicht mehr benötigt werden und keine gesetzlichen Aufbewahrungspflichten bestehen.",
        ],
      },
      {
        heading: "5. Bewertungen",
        paragraphs: [
          "Wenn du eine Bewertung abgibst, verarbeiten wir den angegebenen Namen, die Sternebewertung und deinen Text. Jede Bewertung wird vor der Veröffentlichung geprüft. Die Veröffentlichung beruht auf deiner Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die du jederzeit per E-Mail widerrufen kannst – die Bewertung wird dann entfernt. Verwende nur Vorname oder Initialen, wenn du nicht erkennbar sein möchtest.",
        ],
      },
      {
        heading: "6. Kontakt per E-Mail oder WhatsApp",
        paragraphs: [
          "Wenn du uns per E-Mail oder WhatsApp schreibst, verarbeiten wir deine Angaben zur Bearbeitung deines Anliegens. WhatsApp ist ein Dienst der WhatsApp Ireland Ltd. (Meta); es gelten zusätzlich deren Datenschutzbestimmungen. Die Nutzung ist freiwillig – Kontaktformular und E-Mail stehen als Alternative bereit.",
        ],
      },
      {
        heading: "7. Cookies",
        paragraphs: [
          "Die öffentliche Website setzt keine Cookies. Nur der passwortgeschützte Verwaltungsbereich verwendet ein technisch notwendiges Sitzungs-Cookie.",
        ],
      },
      {
        heading: "8. Deine Rechte",
        paragraphs: [
          "Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21). Eine Einwilligung kannst du jederzeit widerrufen (Art. 7 Abs. 3 DSGVO). Eine kurze E-Mail genügt.",
          "Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, z. B. bei der Landesbeauftragten für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW).",
        ],
      },
      {
        heading: "9. Verschlüsselung",
        paragraphs: ["Diese Website nutzt TLS-Verschlüsselung (erkennbar an „https://“ in der Adresszeile)."],
      },
    ],
  };
}
