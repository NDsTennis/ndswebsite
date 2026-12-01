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
  const page = dict.legal.datenschutz;
  return {
    title: `${page.title} · ${siteConfig.brand}`,
    description: page.description,
    alternates: {
      canonical: `${siteConfig.siteUrl}/${locale}/datenschutz`,
      languages: { de: `${siteConfig.siteUrl}/de/datenschutz`, en: `${siteConfig.siteUrl}/en/datenschutz` },
    },
  };
}

export default async function DatenschutzPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return <LegalPage legal={dict.legal.datenschutz} />;
}
