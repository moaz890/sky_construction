"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  FaClipboardCheck,
  FaComments,
  FaDraftingCompass,
  FaHardHat,
  FaKey,
} from "react-icons/fa";

const STEP_KEYS = [
  "consult",
  "design",
  "build",
  "quality",
  "handover",
] as const;

const ICONS = [
  FaComments,
  FaDraftingCompass,
  FaHardHat,
  FaClipboardCheck,
  FaKey,
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.04 },
  },
};

const row = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/** Tailwind `start-*` for vertical rail center: half of rail width */
const RAIL_W = "w-20 sm:w-24 md:w-28";
const LINE_START = "start-10 sm:start-12 md:start-14";

export function Process() {
  const t = useTranslations("Process");

  return (
    <section
      id="process"
      className="scroll-mt-24 bg-gradient-to-b from-neutral-warm/70 via-white to-white px-4 py-24 sm:px-6 md:py-28 lg:px-8"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-3xl lg:max-w-6xl">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            {t("eyebrow")}
          </p>
          <h2
            id="process-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-[2.5rem] md:leading-tight"
          >
            {t("title")}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-charcoal/80 md:text-xl">
            {t("subtitle")}
          </p>
        </motion.div>

        <div className="relative mt-20 md:mt-24">
          <div
            className={`absolute ${LINE_START} top-8 bottom-8 hidden w-px bg-charcoal/12 sm:block`}
            aria-hidden
          />
          <motion.div
            className={`absolute ${LINE_START} top-8 hidden w-px origin-top bg-gradient-to-b from-secondary via-secondary to-secondary/30 sm:block`}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] as const }}
            style={{ bottom: "2rem" }}
            aria-hidden
          />

          <motion.ol
            className="relative flex list-none flex-col"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px", amount: 0.12 }}
          >
            {STEP_KEYS.map((key, index) => {
              const Icon = ICONS[index];
              const stepNum = index + 1;

              return (
                <motion.li
                  key={key}
                  variants={row}
                  className="flex flex-col gap-8 pb-20 last:pb-0 sm:flex-row sm:items-start sm:gap-10 md:gap-14"
                >
                  {/* Left rail: dedicated column — text never shares this horizontal space */}
                  <div
                    className={`relative mx-auto flex shrink-0 flex-col items-center sm:mx-0 ${RAIL_W}`}
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div
                        className="relative z-[2] flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-secondary bg-white text-base font-bold text-primary shadow-[0_4px_14px_rgba(15,27,45,0.12)] ring-4 ring-white md:h-14 md:w-14 md:text-lg"
                        aria-hidden
                      >
                        {stepNum}
                      </div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-secondary shadow-md md:h-14 md:w-14">
                        <Icon className="h-6 w-6 md:h-7 md:w-7" aria-hidden />
                      </div>
                    </div>
                  </div>

                  <article className="min-w-0 flex-1 rounded-2xl border border-primary/[0.08] bg-white p-7 shadow-[0_8px_40px_-12px_rgba(15,27,45,0.12)] sm:rounded-3xl sm:p-9 md:p-10 md:shadow-[0_16px_56px_-20px_rgba(15,27,45,0.15)]">
                    <h3 className="text-2xl font-bold tracking-tight text-primary md:text-3xl">
                      {t(`${key}.title`)}
                    </h3>
                    <p className="mt-5 text-base leading-[1.8] text-charcoal/80 md:text-lg md:leading-relaxed">
                      {t(`${key}.description`)}
                    </p>
                  </article>
                </motion.li>
              );
            })}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
