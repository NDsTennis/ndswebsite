import { datenschutz, impressum } from "../legal";
import type { Dictionary } from "../types";

export const de: Dictionary = {
  locale: "de",
  htmlLang: "de",
  meta: {
    title: "NDS – Personal Tennis Coaching mit Andy Dumitrescu",
    description:
      "Individuelles Tennistraining in Köln und Bonn mit Andy Dumitrescu. Erfahrung aus dem Leistungssport, kombiniert mit einem persönlichen, modernen Trainingsansatz.",
  },
  nav: {
    about: "Über mich",
    experience: "Erfahrung",
    training: "Training",
    reviews: "Bewertungen",
    contact: "Kontakt",
    cta: "Training anfragen",
    languageLabel: "Sprache",
    skipToContent: "Zum Inhalt springen",
  },
  hero: {
    eyebrow: "Personal Tennis Coaching",
    name: "Andy Dumitrescu",
    subline:
      "Individuelles Tennistraining mit Andy Dumitrescu. Erfahrung aus dem Leistungssport, kombiniert mit einem persönlichen und modernen Trainingsansatz.",
    ctaPrimary: "Training anfragen",
    ctaSecondary: "Mehr erfahren",
    photoPlaceholderLabel: "Professionelles Portraitfoto folgt",
    metrics: [
      { value: "5.000+", label: "betreute Spieler in 10 Jahren" },
      { value: "10+", label: "Jahre Trainererfahrung" },
      { value: "5", label: "aktuelle Vereinsstandorte" },
      { value: "20+", label: "Trainer im professionellen Netzwerk" },
    ],
  },
  about: {
    eyebrow: "Über mich",
    heading: "Vom Leistungssport zur individuellen Förderung",
    intro: [
      "Andy Dumitrescu begann im Alter von etwa fünf Jahren mit dem Tennissport. Als Spieler erreichte er die nationale Top 10 in Rumänien und qualifizierte sich mit etwa 18 Jahren für internationale Turniere auf Future- und Challenger-Niveau. In Deutschland spielte er zuletzt mit LK 1.",
      "Seit über zehn Jahren gibt er diese Erfahrung als Trainer weiter. Bevor er NDS ins Leben rief, war er mehrere Jahre lang für den Betrieb von Tennisschulen verantwortlich – Erfahrung, die heute in seine persönliche Arbeit einfließt.",
    ],
    playerHeading: "Spielerlaufbahn & Trainererfahrung",
    playerParagraphs: [
      "Seine Schützlinge reichen vom vierjährigen Einsteiger bis zur 90-jährigen Freizeitspielerin – Andy hat mit Anfängern, Freizeit- und Wettkampfspielern ebenso gearbeitet wie mit leistungsstarken Junioren und Spielern auf fortgeschrittenem Niveau.",
      "Während seiner eigenen Laufbahn trainierte und arbeitete er mit Profispielern, darunter Spieler mit einer Platzierung von etwa Top 350 und teilweise Top 100 der ATP-Weltrangliste, sowie mit deutschen Nachwuchsspielern, die national in ihrer Altersklasse etwa Top 50–100 platziert waren.",
      "Als Trainer eines U18-Juniorenteams führte er die Mannschaft zwei Jahre in Folge zur TVM-Meisterschaft.",
    ],
    philosophyHeading: "Trainingsphilosophie",
    philosophyQuote:
      "Jeder Spieler soll jedes Training besser verlassen, als er es betreten hat.",
    philosophyParagraphs: [
      "Andy arbeitet sehr individuell. Sein Ziel ist es, die eigentlichen Ursachen technischer und bewegungstechnischer Probleme schnell zu erkennen – nicht nur die Symptome zu behandeln.",
      "Sein Ansatz berücksichtigt Körpermechanik und kinematische Bewegungsketten, statt sich ausschließlich auf generische Technik-Cues zu verlassen. Klassische technische Anweisungen setzt er dort ein, wo sie sinnvoll sind.",
      "Das Training orientiert sich an modernen Prinzipien des heutigen Leistungstennis.",
    ],
    proofHeading: "Belege",
    proofLk1Caption: "Meldeliste Herren Regionalliga, Tennis-Verband Mittelrhein (Stand 12.03.2019): Andy an Position 4 mit LK 1.",
    proofLk1Alt: "Ausschnitt der Meldeliste: Dumitrescu, Vlad Andreeas, LK1",
    proofPhotoAlt: "Andy Dumitrescu bei einem Turnier auf einer Sandplatzanlage",
    proofPhotoCaption: "Auf der Turnieranlage – im Austausch mit Profis und Trainerkollegen.",
    clubsHeading: "Stationen",
    clubsNote:
      "Andy war in verschiedenen Vereinen und Leistungszentren im Raum Köln/Bonn als Trainer tätig, unter anderem:",
    photoPlaceholderLabel: "Trainingsfoto folgt",
  },
  training: {
    eyebrow: "Training",
    heading: "Trainingsformate",
    intro:
      "Vom ersten Schläger in der Hand bis zum Turnierspieler: Jedes Training wird individuell an Alter, Niveau und Ziel angepasst – es gibt keine festen Pakete, sondern ein auf dich zugeschnittenes Angebot.",
    services: [
      {
        key: "einzeltraining",
        label: "Einzeltraining",
        description:
          "1:1-Coaching mit voller Aufmerksamkeit auf deine Technik, Taktik und Ziele.",
      },
      {
        key: "kleingruppen",
        label: "Kleingruppen",
        description:
          "Training zu zweit oder zu dritt – intensiv, aber mit Trainingspartnern.",
      },
      {
        key: "gruppentraining",
        label: "Gruppentraining",
        description:
          "Gemeinsames Training in der Gruppe, ideal für Motivation und Matchsituationen.",
      },
      {
        key: "kinderJugend",
        label: "Kinder- & Jugendtraining",
        description:
          "Altersgerechter Einstieg und gezielte Förderung für junge Spieler:innen.",
      },
      {
        key: "leistungstraining",
        label: "Leistungstraining",
        description:
          "Struktur und Intensität für ambitionierte, wettkampforientierte Spieler:innen.",
      },
      {
        key: "matchcoaching",
        label: "Turnier- & Matchcoaching",
        description:
          "Begleitung bei Wettkämpfen und gezielte Analyse deiner Matches.",
      },
      {
        key: "camps",
        label: "Feriencamps & Intensivtraining",
        description:
          "Konzentrierte Trainingsblöcke in den Ferien, sommers wie winters.",
      },
      {
        key: "onlineCoaching",
        label: "Online Coaching",
        description: "Videoanalyse und Trainingsplanung, ortsunabhängig.",
      },
    ],
    onlineNote:
      "Online Coaching soll künftig auch direkt online buchbar sein – aktuell läuft die Anfrage wie gewohnt persönlich.",
    ctaIndividual: "Individuelles Angebot anfragen",
    ctaClubs: "Anfrage für Vereine",
    noPricingNote:
      "Es gibt bewusst keine festen Preislisten – jede Anfrage bekommt ein individuelles Angebot.",
  },
  gallery: {
    eyebrow: "Auf dem Platz",
    heading: "Tennis in Bewegung",
    intro:
      "Training, Wettkampf und gemeinsame Momente auf dem Platz – ein Einblick in Andys Arbeit mit Spielerinnen und Spielern.",
    items: [
      { src: "/images/nds/andy-portrait.jpg", alt: "Andy Dumitrescu auf dem Tennisplatz" },
      { src: "/images/nds/trophy-event.jpg", alt: "Andy Dumitrescu bei der Tennis-Trophy 2024" },
      { src: "/images/nds/backhand-action.jpg", alt: "Tennisspieler in der Ausholbewegung auf Sand" },
      { src: "/images/nds/forehand-action.jpg", alt: "Aufschlag auf einem Sandplatz" },
      { src: "/images/nds/group-camp.jpg", alt: "Tenniscamp mit Kindern und Jugendlichen" },
      { src: "/images/nds/junior-training.jpg", alt: "Kindertraining auf dem Tennisplatz" },
      { src: "/images/nds/junior-trophy.jpg", alt: "Junger Tennisspieler mit Pokal" },
      { src: "/images/nds/team-indoor.jpg", alt: "Andy Dumitrescu mit einer Jugendmannschaft in der Tennishalle" },
    ],
  },
  reviews: {
    eyebrow: "Bewertungen",
    heading: "Stimmen von Spielerinnen und Spielern",
    intro:
      "Echte Erfahrungsberichte von Spielerinnen und Spielern, die mit Andy trainieren.",
    emptyStateHeading: "Die ersten Bewertungen folgen in Kürze",
    emptyStateBody:
      "Hier erscheinen bald echte Erfahrungsberichte. Du hast bereits mit Andy trainiert? Teile deine Erfahrung.",
    averageLabel: "Durchschnittliche Bewertung",
    countOne: "1 Bewertung",
    countOther: "{count} Bewertungen",
    formHeading: "Bewertung abgeben",
    formName: "Name",
    formNamePlaceholder: "Dein Name",
    formRating: "Bewertung",
    formMessage: "Deine Erfahrung",
    formMessagePlaceholder: "Erzähl kurz von deinem Training mit Andy…",
    formSubmit: "Bewertung absenden",
    formPendingNotice:
      "Neue Bewertungen werden vor der Veröffentlichung geprüft.",
    formPrivacyPrefix: "Mit dem Absenden stimmst du der Veröffentlichung von Name und Bewertung zu. Mehr in der ",
    formPrivacyLinkLabel: "Datenschutzerklärung",
    formSuccessHeading: "Danke für deine Bewertung!",
    formSuccessBody: "Sie wird nach kurzer Prüfung veröffentlicht.",
    formErrorBody:
      "Das hat leider nicht geklappt. Bitte versuche es später erneut.",
    formUnavailable: "Bewertungen sind aktuell nicht verfügbar.",
  },
  contact: {
    eyebrow: "Kontakt",
    heading: "Training anfragen",
    intro:
      "Schreib kurz, worum es geht – du bekommst zeitnah eine persönliche Rückmeldung mit einem individuellen Angebot.",
    formName: "Name",
    formEmail: "E-Mail",
    formPhone: "Telefon",
    formPhoneOptional: "optional",
    formIntent: "Anfrageart",
    formIntents: [
      { value: "privattraining", label: "Privattraining" },
      { value: "gruppentraining", label: "Gruppentraining" },
      { value: "leistungstraining", label: "Leistungstraining" },
      { value: "matchcoaching", label: "Matchcoaching" },
      { value: "online-coaching", label: "Online Coaching" },
      { value: "vereinsanfrage", label: "Vereinsanfrage" },
      { value: "sonstiges", label: "Sonstiges" },
    ],
    formMessage: "Nachricht",
    formMessagePlaceholder:
      "Erzähl kurz von deinem Anliegen, deinem Niveau und deiner Verfügbarkeit.",
    formConsentPrefix: "Ich habe die ",
    formConsentLinkLabel: "Datenschutzerklärung",
    formConsentSuffix:
      " gelesen und bin mit der Verarbeitung meiner Angaben einverstanden.",
    formSubmit: "Anfrage senden",
    formSuccessHeading: "Danke für deine Anfrage!",
    formSuccessBody: "Andy meldet sich zeitnah persönlich bei dir zurück.",
    formErrorBody:
      "Das hat leider nicht geklappt. Bitte versuche es erneut oder schreib direkt eine E-Mail.",
    formUnavailable:
      "Das Formular ist aktuell nicht verfügbar – schreib gerne direkt per E-Mail oder WhatsApp.",
    directHeading: "Oder direkt schreiben",
    emailLabel: "E-Mail",
    whatsappLabel: "WhatsApp",
  },
  footer: {
    tagline: "Personal Tennis Coaching mit Andy Dumitrescu.",
    navHeading: "Navigation",
    legalHeading: "Rechtliches",
    impressum: "Impressum",
    datenschutz: "Datenschutz",
    rights: "Alle Rechte vorbehalten.",
  },
  legal: {
    impressum: impressum("de"),
    datenschutz: datenschutz("de"),
  },
  stickyCta: {
    label: "Training anfragen",
    whatsapp: "WhatsApp",
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Häufige Fragen",
    items: [
      {
        question: "Wo findet das Training statt?",
        answer:
          "Auf Vereinsanlagen in Köln und Bonn. Den passenden Platz stimmen wir nach deiner Anfrage gemeinsam ab – je nach Wohnort, Zeiten und Trainingsformat.",
      },
      {
        question: "Was kostet eine Trainingsstunde?",
        answer:
          "Es gibt bewusst keine feste Preisliste. Der Preis hängt von Format, Gruppengröße, Häufigkeit und Platzkosten ab. Nach deiner Anfrage bekommst du ein konkretes, individuelles Angebot.",
      },
      {
        question: "Für wen ist das Training geeignet?",
        answer:
          "Für Kinder ab etwa vier Jahren, Jugendliche, Erwachsene und Senioren – vom ersten Schlag bis zum Turnierspieler. Das Training wird an Alter, Niveau und Ziel angepasst.",
      },
      {
        question: "Wie läuft die erste Stunde ab?",
        answer:
          "Zuerst schauen wir uns dein Spiel an: Technik, Bewegung und Ziele. Daraus entsteht ein klarer Plan, an dem wir ab der ersten Stunde gezielt arbeiten.",
      },
      {
        question: "Gibt es Training auch im Winter?",
        answer:
          "Ja. Im Sommer wird draußen auf Sand trainiert, im Winter in der Halle. Zusätzlich gibt es Feriencamps und Intensivtraining.",
      },
      {
        question: "Was muss ich mitbringen?",
        answer:
          "Sportkleidung, Tennisschuhe (für Sand bzw. Halle) und Wasser.",
      },
      {
        question: "Können Vereine Andy anfragen?",
        answer:
          "Ja. Für Mannschaftstraining, Jugendprogramme, Camps oder Trainerunterstützung einfach im Formular „Vereinsanfrage“ wählen.",
      },
    ],
  },
};
