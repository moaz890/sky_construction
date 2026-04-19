"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function CtaBanner() {
  const t = useTranslations("CtaBanner");

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-primary via-[#152a45] to-deep-dark py-20 md:py-28"
      aria-labelledby="cta-banner-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, #fff 0, #fff 1px, transparent 1px, transparent 12px)",
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute -end-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-secondary/15 blur-3xl" />
      <div className="pointer-events-none absolute -start-32 bottom-0 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.p
          className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          {t("eyebrow")}
        </motion.p>
        <motion.h2
          id="cta-banner-heading"
          className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          {t("headline")}
        </motion.h2>
        <motion.p
          className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {t("subtext")}
        </motion.p>
        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <Link
            href="/#contact"
            className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-secondary px-10 py-3.5 text-base font-semibold text-primary shadow-lg transition hover:bg-secondary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            {t("cta")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
