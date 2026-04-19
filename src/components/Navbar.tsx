"use client";

import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { Link, usePathname } from "@/i18n/navigation";

const navKeys = [
  { key: "home", hash: "hero" },
  { key: "about", hash: "about" },
  { key: "services", hash: "services" },
  { key: "projects", hash: "projects" },
  { key: "process", hash: "process" },
  { key: "contact", hash: "contact" },
] as const;

export function Navbar() {
  const t = useTranslations("Navbar");
  const pathname = usePathname();
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const otherLocale = locale === "en" ? "ar" : "en";
  const otherLabel = locale === "en" ? "العربية" : "English";

  const shell = scrolled
    ? "bg-primary/95 shadow-md backdrop-blur-md"
    : "bg-transparent";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${shell}`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
        aria-label={t("mainNav")}
      >
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-lg font-semibold tracking-tight text-white"
          onClick={() => setOpen(false)}
        >
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-md ring-1 ring-white/20">
            <Image
              src="/logo.jpg"
              alt={t("logoAlt")}
              width={36}
              height={36}
              className="object-cover"
              sizes="36px"
              priority
            />
          </span>
          <span className="hidden max-w-[11rem] truncate sm:inline md:max-w-none">
            {t("brandName")}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navKeys.map(({ key, hash }) => (
            <li key={key}>
              <Link
                href={`/#${hash}`}
                className="rounded-md px-3 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-white"
              >
                {t(key)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href={pathname}
            locale={otherLocale}
            className="rounded-md border border-white/25 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-secondary hover:text-secondary sm:text-sm"
            aria-label={otherLabel}
          >
            {otherLabel}
          </Link>

          <Link
            href="/#contact"
            className="hidden rounded-md bg-secondary px-4 py-2 text-sm font-semibold text-primary shadow-sm transition hover:bg-secondary/90 sm:inline-flex"
          >
            {t("cta")}
          </Link>

          <button
            type="button"
            className="inline-flex rounded-md p-2 text-white lg:hidden"
            aria-expanded={open}
            aria-label={open ? t("closeMenu") : t("openMenu")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <HiX className="h-7 w-7" /> : <HiMenuAlt3 className="h-7 w-7" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="border-t border-white/10 bg-primary/98 backdrop-blur-lg lg:hidden"
          >
            <ul className="flex flex-col px-4 py-4">
              {navKeys.map(({ key, hash }) => (
                <li key={key}>
                  <Link
                    href={`/#${hash}`}
                    className="block rounded-md px-3 py-3 text-base font-medium text-white"
                    onClick={() => setOpen(false)}
                  >
                    {t(key)}
                  </Link>
                </li>
              ))}
              <li className="mt-2 border-t border-white/10 pt-4">
                <Link
                  href="/#contact"
                  className="block rounded-md bg-secondary px-3 py-3 text-center text-base font-semibold text-primary"
                  onClick={() => setOpen(false)}
                >
                  {t("cta")}
                </Link>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
