"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { HiChevronDown } from "react-icons/hi2";
import { Link } from "@/i18n/navigation";

export function Hero() {
  const t = useTranslations("Hero");
  const reduceMotion = useReducedMotion();

  const stagger = reduceMotion ? 0 : 0.12;
  const baseDelay = reduceMotion ? 0 : 0.15;

  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0">
        <Image
          src="/hero.jpg"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/70 to-deep-dark/90"
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col px-4 pb-28 pt-32 sm:px-6 lg:px-8 lg:pb-36 lg:pt-40">
        <motion.p
          className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-secondary"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: baseDelay }}
        >
          {t("brandLine")}
        </motion.p>

        <motion.h1
          id="hero-heading"
          className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: baseDelay + stagger }}
        >
          {t("headline")}
        </motion.h1>

        <motion.p
          className="mt-6 max-w-2xl text-lg text-white/85 sm:text-xl"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: baseDelay + stagger * 2 }}
        >
          {t("subheadline")}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-4"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: baseDelay + stagger * 3 }}
        >
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center rounded-md bg-secondary px-8 py-3.5 text-base font-semibold text-primary shadow-lg transition hover:bg-secondary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            {t("cta")}
          </Link>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-8 start-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-white/80"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        aria-label={t("scrollHint")}
      >
        <span className="text-xs font-medium uppercase tracking-widest">
          {t("scrollHint")}
        </span>
        <motion.span
          animate={
            reduceMotion
              ? undefined
              : {
                  y: [0, 6, 0],
                }
          }
          transition={{
            repeat: Infinity,
            duration: 1.8,
            ease: "easeInOut",
          }}
        >
          <HiChevronDown className="h-8 w-8" aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}
