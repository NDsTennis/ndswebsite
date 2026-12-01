"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// not-found pages receive no params, so the language comes from the URL.
const copy = {
  de: { title: "Diese Seite gibt es nicht.", body: "Vielleicht wurde sie verschoben – oder der Ball war knapp im Aus.", back: "Zur Startseite", contact: "Training anfragen" },
  en: { title: "This page doesn’t exist.", body: "Maybe it has moved – or the ball was just out.", back: "Back to home", contact: "Request training" },
};

export function NotFoundContent() {
  const pathname = usePathname() ?? "";
  const locale = pathname.startsWith("/en") ? "en" : "de";
  const t = copy[locale];

  return (
    <section className="flex min-h-svh items-center bg-green py-24 text-cream">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-12">
        <p className="font-display text-7xl italic text-lime sm:text-8xl">404</p>
        <h1 className="mt-6 font-display text-4xl sm:text-5xl">{t.title}</h1>
        <p className="mt-4 max-w-md text-cream/75">{t.body}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href={`/${locale}`} className="inline-flex items-center rounded-full bg-lime px-6 py-3 font-medium text-ink">
            {t.back}
          </Link>
          <Link href={`/${locale}#kontakt`} className="inline-flex items-center rounded-full border border-cream/40 px-6 py-3 font-medium text-cream">
            {t.contact}
          </Link>
        </div>
      </div>
    </section>
  );
}
