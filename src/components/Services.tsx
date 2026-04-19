"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  FaClipboardCheck,
  FaDraftingCompass,
  FaFileContract,
  FaBullhorn,
  FaHardHat,
  FaHome,
  FaPaintRoller,
} from "react-icons/fa";

const SERVICE_KEYS = [
  "general",
  "consulting",
  "marketing",
  "finishing",
  "licensing",
  "planning",
  "supervision",
] as const;

const ICONS = [
  FaHardHat,
  FaDraftingCompass,
  FaBullhorn,
  FaPaintRoller,
  FaFileContract,
  FaHome,
  FaClipboardCheck,
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Services() {
  const t = useTranslations("Services");

  return (
    <section
      id="services"
      className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 lg:px-8"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            {t("eyebrow")}
          </p>
          <h2
            id="services-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl"
          >
            {t("title")}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-charcoal/85">
            {t("subtitle")}
          </p>
        </motion.div>

        <motion.ul
          className="mt-14 grid list-none grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px", amount: 0.2 }}
        >
          {SERVICE_KEYS.map((key, index) => {
            const Icon = ICONS[index];
            return (
              <motion.li key={key} variants={item}>
                <article className="group flex h-full flex-col rounded-2xl border border-charcoal/10 bg-neutral-warm p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-lg">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-secondary/15 group-hover:text-secondary">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="text-lg font-semibold text-primary">
                    {t(`${key}.title`)}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/80">
                    {t(`${key}.description`)}
                  </p>
                </article>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
