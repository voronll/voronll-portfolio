import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { locales, type Locale } from "@/i18n/routing";
import { SiteHeader } from "@/components/SiteHeader";

const SITE_URL = "https://voronll-portfolio.vercel.app";

function isLocale(value: string): value is Locale {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (locales as readonly any[]).includes(value);
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const messages = (await import(`../../messages/${locale}.json`)).default as {
    meta?: { title?: string; description?: string };
  };

  const title = messages.meta?.title ?? "Portfolio";
  const description = messages.meta?.description;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        "pt-BR": "/pt-BR",
        "en-US": "/en-US",
      },
    },
    // og:image vem de ./opengraph-image.tsx (convenção de arquivo do Next)
    openGraph: {
      type: "website",
      url: `/${locale}`,
      siteName: "Eduardo Bachosky",
      title,
      description,
      locale: locale.replace("-", "_"),
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => l.replace("-", "_")),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <SiteHeader />
      {children}
    </NextIntlClientProvider>
  );
}

