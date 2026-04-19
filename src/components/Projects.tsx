"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useId, useState } from "react";
import { HiX } from "react-icons/hi";
import { Reveal } from "./Reveal";

const ARTICLES = [
  { id: "article1", image: "/project-1.jpg" },
  { id: "article2", image: "/project-2.jpg" },
  { id: "article3", image: "/project-3.jpeg" },
] as const;

export function Projects() {
  const t = useTranslations("Projects");
  const reduceMotion = useReducedMotion();
  const dialogTitleId = useId();
  const [activeId, setActiveId] = useState<string | null>(null);

  const active = activeId
    ? ARTICLES.find((a) => a.id === activeId)
    : null;

  const closeModal = useCallback(() => setActiveId(null), []);

  useEffect(() => {
    if (!activeId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId, closeModal]);

  useEffect(() => {
    if (!activeId) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [activeId]);

  return (
    <section
      id="projects"
      className="scroll-mt-24 bg-neutral-warm px-4 py-20 sm:px-6 lg:px-8"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
              {t("eyebrow")}
            </p>
            <h2
              id="projects-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl"
            >
              {t("title")}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-charcoal/85">
              {t("subtitle")}
            </p>
          </div>
        </Reveal>

        <ul className="mt-14 grid list-none grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((article, index) => (
            <Reveal key={article.id} delay={index * 0.05}>
              <li>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white shadow-md transition hover:shadow-lg">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-bold text-primary md:text-xl">
                      {t(`items.${article.id}.title`)}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/80">
                      {t(`items.${article.id}.excerpt`)}
                    </p>
                    <button
                      type="button"
                      className="mt-5 inline-flex w-fit items-center rounded-md border-2 border-primary px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      onClick={() => setActiveId(article.id)}
                    >
                      {t("readMore")}
                    </button>
                  </div>
                </article>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-primary/80 backdrop-blur-sm"
              aria-label={t("close")}
              onClick={closeModal}
            />
            <motion.div
              key={activeId}
              role="dialog"
              aria-modal="true"
              aria-labelledby={dialogTitleId}
              className="relative z-[101] max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
              initial={
                reduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 16 }
              }
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative aspect-[21/9] w-full min-h-[160px] sm:aspect-[2/1]">
                <Image
                  src={active.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 48rem, 100vw"
                />
                <button
                  type="button"
                  className="absolute end-3 top-3 rounded-full bg-white/95 p-2 text-primary shadow-md transition hover:bg-white"
                  onClick={closeModal}
                  aria-label={t("close")}
                >
                  <HiX className="h-6 w-6" />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <h3
                  id={dialogTitleId}
                  className="text-2xl font-bold text-primary md:text-3xl"
                >
                  {t(`items.${active.id}.title`)}
                </h3>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal/90">
                  {t(`items.${active.id}.fullText`)
                    .split("\n\n")
                    .map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
