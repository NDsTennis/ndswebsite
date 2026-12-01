import type { Metadata } from "next";
import { NotFoundContent } from "@/components/sections/not-found-content";
import { fraunces, inter } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 · NDS",
  robots: { index: false },
};

/** Rendered for URLs that match no route (e.g. /de/unbekannt). */
export default function GlobalNotFound() {
  return (
    <html lang="de" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="bg-cream text-ink antialiased">
        <main>
          <NotFoundContent />
        </main>
      </body>
    </html>
  );
}
