import { Cairo, Outfit } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { routing } from "@/i18n/routing";
import { getBaseUrl } from "@/lib/site-url";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport = {
  width: "device-width" as const,
  initialScale: 1,
  themeColor: "#0f1b2d",
};

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const base = getBaseUrl();
  const path = `/${locale}`;
  const ogImage = {
    url: "/hero.jpg",
    width: 1200,
    height: 630,
    alt: t("ogImageAlt"),
  };

  return {
    metadataBase: new URL(base),
    title: {
      default: t("title"),
      template: "%s | Sky Construction",
    },
    description: t("description"),
    keywords: t("keywords"),
    alternates: {
      canonical: path,
      languages: {
        en: "/en",
        ar: "/ar",
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_EG"],
      url: path,
      siteName: "Sky Construction Real Estate",
      title: t("title"),
      description: t("description"),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["/hero.jpg"],
    },
    robots: {
      index: true,
      follow: true,
    },
    category: "business",
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";
  const fontClass = locale === "ar" ? cairo.className : outfit.className;
  const ta = await getTranslations({ locale, namespace: "a11y" });
  const base = getBaseUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Sky Construction Real Estate",
    url: `${base}/${locale}`,
    description:
      locale === "ar"
        ? "مقاولات عامة، تشطيبات، تسويق عقاري، وإشراف هندسي — القاهرة الجديدة ومصر."
        : "General contracting, finishing, real estate marketing, and project supervision — New Cairo and across Egypt.",
    areaServed: { "@type": "Place", name: "Egypt" },
  };

  return (
    <html lang={locale} dir={dir} className={`${outfit.variable} ${cairo.variable}`}>
      <body className={`${fontClass} min-h-screen antialiased`}>
        <a href="#main-content" className="skip-link">
          {ta("skipToMain")}
        </a>  
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
