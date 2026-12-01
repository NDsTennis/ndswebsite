import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/sections/legal-page";
import { siteConfig } from "@/content/site";
import { getDictionary, hasLocale } from "@/lib/i18n/get-dictionary";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const page = dict.legal.impressum;
  return {
    title: `${page.title} · ${siteConfig.brand}`,
    description: page.description,
    alternates: {
      canonical: `${siteConfig.siteUrl}/${locale}/impressum`,
      languages: { de: `${siteConfig.siteUrl}/de/impressum`, en: `${siteConfig.siteUrl}/en/impressum` },
    },
  };
}

export default async function ImpressumPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return <LegalPage legal={dict.legal.impressum} />;
}
