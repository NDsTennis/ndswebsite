/**
 * Impressum and privacy policy (DE + EN), as provided by the owner.
 * Business details come from `legalConfig` in content/site.ts.
 */
import { contactConfig, legalConfig } from "./site";
import type { LegalDictionary, Locale } from "./types";

const UPDATED = { de: "Stand: Dezember 2026", en: "Last updated: December 2026" };

const providers = [
  "IONOS: https://www.ionos.de/terms-gtc/datenschutzerklaerung",
  "Vercel: https://vercel.com/legal/privacy-policy",
  "Supabase: https://supabase.com/privacy",
];

function address(locale: Locale): string[] {
  return [
    legalConfig.street,
    legalConfig.postalCodeCity,
    locale === "de" ? "Deutschland" : "Germany",
  ];
}

export function impressum(locale: Locale): LegalDictionary {
  const email = contactConfig.email;

  if (locale === "en") {
    return {
      title: "Legal notice",
      description: `Legal notice for ${legalConfig.businessName} – personal tennis coaching in Cologne and Bonn.`,
      updated: UPDATED.en,
      sections: [
        {
          heading: "Information pursuant to § 5 DDG",
          paragraphs: [legalConfig.businessName, `Operator: ${legalConfig.name}`, ...address("en")],
        },
        { heading: "Contact", paragraphs: [`Email: ${email}`] },
        {
          heading: "Liability for content",
          paragraphs: [
            "The content of this website has been created with the greatest possible care. However, no guarantee is given for the accuracy, completeness and timeliness of the information provided.",
          ],
        },
        {
          heading: "Liability for external links",
          paragraphs: [
            "This website may contain links to external third-party websites. We have no influence on their content. The respective provider or operator is always responsible for the content of linked pages.",
          ],
        },
        {
          heading: "Copyright",
          paragraphs: [
            "The content and works created by the operator on this website are subject to German copyright law. Any reproduction, editing or distribution beyond the limits of copyright law requires the prior written consent of the respective rights holder.",
          ],
        },
      ],
    };
  }

  return {
    title: "Impressum",
    description: `Impressum von ${legalConfig.businessName} – Personal Tennis Coaching mit Andy Dumitrescu in Köln und Bonn.`,
    updated: UPDATED.de,
    sections: [
      {
        heading: "Angaben gemäß § 5 DDG",
        paragraphs: [legalConfig.businessName, `Betreiber: ${legalConfig.name}`, ...address("de")],
      },
      { heading: "Kontakt", paragraphs: [`E-Mail: ${email}`] },
      {
        heading: "Haftung für Inhalte",
        paragraphs: [
          "Die Inhalte dieser Website wurden mit größtmöglicher Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der bereitgestellten Informationen wird jedoch keine Gewähr übernommen.",
        ],
      },
      {
        heading: "Haftung für externe Links",
        paragraphs: [
          "Diese Website kann Links zu externen Websites Dritter enthalten. Auf deren Inhalte haben wir keinen Einfluss. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich.",
        ],
      },
      {
        heading: "Urheberrecht",
        paragraphs: [
          "Die durch den Betreiber erstellten Inhalte und Werke auf dieser Website unterliegen dem deutschen Urheberrecht. Eine Vervielfältigung, Bearbeitung oder Verbreitung außerhalb der Grenzen des Urheberrechts bedarf der vorherigen schriftlichen Zustimmung des jeweiligen Rechteinhabers.",
        ],
      },
    ],
  };
}

export function datenschutz(locale: Locale): LegalDictionary {
  const email = contactConfig.email;
  const controller = [legalConfig.name, legalConfig.businessName, ...address(locale)];

  if (locale === "en") {
    return {
      title: "Privacy policy",
      description: `How ${legalConfig.businessName} processes personal data on nds-game.com.`,
      updated: UPDATED.en,
      sections: [
        {
          heading: "1. Controller",
          paragraphs: [
            "The controller responsible for processing personal data on this website is:",
            ...controller,
            `Email: ${email}`,
          ],
        },
        {
          heading: "2. General information on data processing",
          paragraphs: [
            "Protecting your personal data is important to us. We process personal data confidentially and in accordance with the applicable data protection regulations, in particular the General Data Protection Regulation (GDPR).",
            "This privacy policy explains which data is processed when you visit our website and use its features.",
          ],
        },
        {
          heading: "3. Hosting and technical service providers",
          paragraphs: [
            "The following service providers are used to operate the website:",
            "IONOS is used for domain registration and domain management.",
            "Vercel provides and hosts the website. When the website is accessed, technical access data may be processed, in particular IP addresses, times and information about the browser used.",
            "Supabase is used as a database service. Information from contact forms and reviews in particular may be stored and processed there.",
            "Processing takes place for the technical provision, administration and functionality of the website. The legal basis is Art. 6 (1) (f) GDPR (legitimate interest in a secure and functional website) and, where applicable, Art. 6 (1) (b) GDPR.",
            "Further information on the providers' privacy policies:",
            ...providers,
          ],
        },
        {
          heading: "4. Server log files",
          paragraphs: [
            "When you visit our website, technical information may be recorded automatically, in particular: IP address, date and time of access, pages accessed, browser type and version, operating system used and referrer URL.",
            "This data is used for the technical provision, security and error analysis of the website. The legal basis is Art. 6 (1) (f) GDPR.",
          ],
        },
        {
          heading: "5. Contact form",
          paragraphs: [
            "You can contact us via a contact form on our website. The following data may be processed: name, email address, content of the message and any other information provided voluntarily.",
            "The data is used exclusively to process the enquiry and for subsequent communication. The legal basis is Art. 6 (1) (b) GDPR if the enquiry is aimed at entering into a contract, otherwise Art. 6 (1) (f) GDPR.",
            "The data is deleted once the enquiry has been fully processed, unless statutory retention obligations or other legitimate reasons require further storage.",
          ],
        },
        {
          heading: "6. Reviews",
          paragraphs: [
            "Visitors can submit reviews of the tennis lessons and training services offered on our website. The following data may be processed: name or chosen username, review text, star rating and time of submission.",
            "Submitted reviews are checked first and only published after approval by the operator. The information is used to manage and display reviews on the website.",
            "The legal basis is Art. 6 (1) (a) GDPR where consent has been obtained. Consent can be withdrawn at any time with effect for the future. Personal information is only published within the scope of the consent given.",
          ],
        },
        {
          heading: "7. Cookies and tracking",
          paragraphs: [
            "Our website does not use any analytics or tracking services to evaluate user behaviour. No tracking cookies are used and no personal data is collected for advertising or analytics purposes.",
            "Technically necessary cookies or similar technologies may be used where they are required for the operation and basic functions of the website.",
          ],
        },
        {
          heading: "8. Disclosure of data",
          paragraphs: [
            "Personal data is only passed on to third parties if this is necessary for the technical operation of the website, if there is a legal obligation or if another legal basis applies. The technical service providers used include in particular Vercel and Supabase.",
          ],
        },
        {
          heading: "9. Storage period",
          paragraphs: [
            "Personal data is only stored for as long as necessary for the respective purpose. Once the purpose no longer applies, the data is deleted unless statutory retention obligations or other legal reasons prevent this.",
          ],
        },
        {
          heading: "10. Your rights",
          paragraphs: [
            "Under the GDPR you have in particular the right of access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20), objection to certain processing (Art. 21) and withdrawal of consent given (Art. 7 (3) GDPR).",
            `To exercise your rights, you can contact us at any time at: ${email}`,
          ],
        },
        {
          heading: "11. Right to lodge a complaint",
          paragraphs: [
            "You have the right to lodge a complaint with a competent data protection supervisory authority about the processing of your personal data.",
          ],
        },
        {
          heading: "12. Data security",
          paragraphs: [
            "We take appropriate technical and organisational measures to protect personal data against loss, manipulation, unauthorised access or other unlawful processing.",
          ],
        },
        {
          heading: "13. Changes to this privacy policy",
          paragraphs: [
            "We reserve the right to adapt this privacy policy if technical circumstances, website features or legal requirements change.",
          ],
        },
      ],
    };
  }

  return {
    title: "Datenschutzerklärung",
    description: `Wie ${legalConfig.businessName} auf nds-game.com personenbezogene Daten verarbeitet.`,
    updated: UPDATED.de,
    sections: [
      {
        heading: "1. Verantwortlicher",
        paragraphs: [
          "Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Website ist:",
          ...controller,
          `E-Mail: ${email}`,
        ],
      },
      {
        heading: "2. Allgemeine Hinweise zur Datenverarbeitung",
        paragraphs: [
          "Der Schutz deiner personenbezogenen Daten ist uns wichtig. Wir verarbeiten personenbezogene Daten vertraulich und entsprechend den geltenden Datenschutzvorschriften, insbesondere der Datenschutz-Grundverordnung (DSGVO).",
          "Diese Datenschutzerklärung informiert darüber, welche Daten beim Besuch unserer Website und bei der Nutzung unserer Funktionen verarbeitet werden.",
        ],
      },
      {
        heading: "3. Hosting und technische Dienstleister",
        paragraphs: [
          "Für den Betrieb der Website werden folgende Dienstleister eingesetzt:",
          "IONOS wird für die Domainregistrierung und Domainverwaltung eingesetzt.",
          "Vercel: Die Website wird über Vercel bereitgestellt und gehostet. Beim Aufruf der Website können technische Zugriffsdaten, insbesondere IP-Adressen, Zeitpunkte und Informationen zum verwendeten Browser, verarbeitet werden.",
          "Supabase wird als Datenbankdienst eingesetzt. Dort können insbesondere Informationen aus Kontaktformularen und Bewertungen gespeichert und verarbeitet werden.",
          "Die Verarbeitung erfolgt zur technischen Bereitstellung, Verwaltung und Funktionalität der Website. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren und funktionsfähigen Internetauftritt) sowie gegebenenfalls Art. 6 Abs. 1 lit. b DSGVO.",
          "Weitere Informationen zu den Datenschutzbestimmungen der Dienstleister:",
          ...providers,
        ],
      },
      {
        heading: "4. Server-Log-Dateien",
        paragraphs: [
          "Beim Besuch unserer Website können automatisch technische Informationen erfasst werden. Hierzu gehören insbesondere: IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seiten, Browsertyp und Browserversion, verwendetes Betriebssystem und Referrer-URL.",
          "Diese Daten dienen der technischen Bereitstellung, Sicherheit und Fehleranalyse der Website. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.",
        ],
      },
      {
        heading: "5. Kontaktformular",
        paragraphs: [
          "Auf unserer Website besteht die Möglichkeit, über ein Kontaktformular mit uns in Verbindung zu treten. Dabei können folgende Daten verarbeitet werden: Name, E-Mail-Adresse, Inhalt der Nachricht und weitere freiwillig angegebene Informationen.",
          "Die Daten werden ausschließlich zur Bearbeitung der Anfrage und zur anschließenden Kommunikation verwendet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, sofern die Anfrage auf die Anbahnung eines Vertrags gerichtet ist, ansonsten Art. 6 Abs. 1 lit. f DSGVO.",
          "Die Daten werden gelöscht, sobald die Anfrage abschließend bearbeitet wurde und keine gesetzlichen Aufbewahrungspflichten oder sonstigen berechtigten Gründe für eine weitere Speicherung bestehen.",
        ],
      },
      {
        heading: "6. Bewertungen",
        paragraphs: [
          "Auf unserer Website können Besucher Bewertungen zu den angebotenen Tennisstunden und Trainingsleistungen abgeben. Dabei können folgende Daten verarbeitet werden: Name oder angegebener Nutzername, Bewertungstext, Sternebewertung beziehungsweise Bewertungspunkte und Zeitpunkt der Abgabe.",
          "Prüfung und Veröffentlichung: Eingereichte Bewertungen werden zunächst geprüft. Eine Veröffentlichung erfolgt erst nach entsprechender Freigabe durch den Betreiber. Die Angaben werden zur Verwaltung und Darstellung der Bewertungen auf der Website verwendet.",
          "Rechtsgrundlage für die Verarbeitung ist Art. 6 Abs. 1 lit. a DSGVO, sofern eine entsprechende Einwilligung eingeholt wird. Eine erteilte Einwilligung kann jederzeit mit Wirkung für die Zukunft widerrufen werden. Personenbezogene Angaben werden nur im Rahmen der hierfür vorgesehenen Einwilligung veröffentlicht.",
        ],
      },
      {
        heading: "7. Cookies und Tracking",
        paragraphs: [
          "Unsere Website verwendet keine Analyse- oder Tracking-Dienste zur Auswertung des Nutzerverhaltens. Es werden keine Tracking-Cookies eingesetzt und keine personenbezogenen Daten zu Werbe- oder Analysezwecken gesammelt.",
          "Technisch notwendige Cookies oder vergleichbare Technologien können eingesetzt werden, sofern diese für den Betrieb und die grundlegenden Funktionen der Website erforderlich sind.",
        ],
      },
      {
        heading: "8. Weitergabe von Daten",
        paragraphs: [
          "Personenbezogene Daten werden nur dann an Dritte weitergegeben, wenn dies für den technischen Betrieb der Website erforderlich ist, eine gesetzliche Verpflichtung besteht oder eine entsprechende Rechtsgrundlage vorliegt. Zu den eingesetzten technischen Dienstleistern gehören insbesondere Vercel und Supabase.",
        ],
      },
      {
        heading: "9. Speicherdauer",
        paragraphs: [
          "Personenbezogene Daten werden nur so lange gespeichert, wie dies für den jeweiligen Verarbeitungszweck erforderlich ist. Nach Wegfall des Verarbeitungszwecks werden die Daten gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten oder sonstigen rechtlichen Gründe entgegenstehen.",
        ],
      },
      {
        heading: "10. Deine Rechte",
        paragraphs: [
          "Du hast nach der DSGVO insbesondere folgende Rechte: Auskunft über deine gespeicherten personenbezogenen Daten (Art. 15 DSGVO), Berichtigung unrichtiger Daten (Art. 16 DSGVO), Löschung deiner personenbezogenen Daten (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO), Widerspruch gegen bestimmte Verarbeitungen (Art. 21 DSGVO) und Widerruf erteilter Einwilligungen (Art. 7 Abs. 3 DSGVO).",
          `Zur Ausübung deiner Rechte kannst du dich jederzeit an folgende E-Mail-Adresse wenden: ${email}`,
        ],
      },
      {
        heading: "11. Beschwerderecht",
        paragraphs: [
          "Du hast das Recht, dich bei einer zuständigen Datenschutzaufsichtsbehörde über die Verarbeitung deiner personenbezogenen Daten zu beschweren.",
        ],
      },
      {
        heading: "12. Datensicherheit",
        paragraphs: [
          "Wir treffen angemessene technische und organisatorische Maßnahmen, um personenbezogene Daten vor Verlust, Manipulation, unberechtigtem Zugriff oder sonstiger unrechtmäßiger Verarbeitung zu schützen.",
        ],
      },
      {
        heading: "13. Änderungen dieser Datenschutzerklärung",
        paragraphs: [
          "Wir behalten uns vor, diese Datenschutzerklärung anzupassen, wenn sich technische Gegebenheiten, Funktionen der Website oder gesetzliche Anforderungen ändern.",
        ],
      },
    ],
  };
}
