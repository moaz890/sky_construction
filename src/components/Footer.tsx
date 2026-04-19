"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";
import { HiArrowUp } from "react-icons/hi";

const QUICK_LINKS = [
  { hash: "services", key: "services" },
  { hash: "projects", key: "projects" },
  { hash: "about", key: "about" },
  { hash: "contact", key: "contact" },
] as const;

const SOCIAL = [
  {
    href: "https://www.facebook.com/",
    icon: FaFacebookF,
    key: "facebook",
  },
  {
    href: "https://www.instagram.com/",
    icon: FaInstagram,
    key: "instagram",
  },
  {
    href: "https://www.tiktok.com/",
    icon: FaTiktok,
    key: "tiktok",
  },
  {
    href: "https://wa.me/201055527262",
    icon: FaWhatsapp,
    key: "whatsapp",
  },
] as const;

export function Footer() {
  const t = useTranslations("Footer");

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="relative bg-deep-dark text-white/90">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-white"
            >
              <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-md ring-1 ring-white/20">
                <Image
                  src="/logo.jpg"
                  alt={t("logoAlt")}
                  width={36}
                  height={36}
                  className="object-cover"
                  sizes="36px"
                />
              </span>
              <span className="max-w-[12rem] leading-tight md:max-w-none">
                {t("brandName")}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {t("blurb")}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-secondary">
              {t("quickLinksTitle")}
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {QUICK_LINKS.map(({ hash, key }) => (
                <li key={hash}>
                  <Link
                    href={`/#${hash}`}
                    className="text-sm text-white/75 transition hover:text-secondary"
                  >
                    {t(`quickLinks.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-secondary">
              {t("contactTitle")}
            </h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-white/75">
              <li>{t("address")}</li>
              <li>
                <a
                  href={`tel:${t("phoneTel")}`}
                  className="transition hover:text-secondary"
                >
                  {t("phone")}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${t("phoneSecondaryTel")}`}
                  className="transition hover:text-secondary"
                >
                  {t("phoneSecondary")}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${t("emailAddress")}`}
                  className="break-all transition hover:text-secondary"
                >
                  {t("emailAddress")}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-secondary">
              {t("socialTitle")}
            </h3>
            <ul className="mt-5 flex flex-wrap gap-3">
              {SOCIAL.map(({ href, icon: Icon, key }) => (
                <li key={key}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/85 transition hover:border-secondary hover:bg-secondary/10 hover:text-secondary"
                    aria-label={t(`social.${key}`)}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center text-xs text-white/55 sm:flex-row sm:text-start">
          <p>{t("copyright", { year: new Date().getFullYear() })}</p>
          <p className="max-w-xl sm:text-end">{t("certifications")}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        className="fixed bottom-6 end-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary shadow-lg transition hover:bg-secondary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary md:bottom-8 md:end-8"
        aria-label={t("backToTop")}
      >
        <HiArrowUp className="h-6 w-6" />
      </button>
    </footer>
  );
}
