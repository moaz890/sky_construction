"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "./Reveal";

const ABOUT_IMAGE = "/project-2.jpg";

export function About() {
  const t = useTranslations("About");

  return (
    <section
      id="about"
      className="scroll-mt-24 bg-neutral-warm px-4 py-20 sm:px-6 lg:px-8"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl">
          <Image
            src={ABOUT_IMAGE}
            alt={t("imageAlt")}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"
            aria-hidden
          />
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
              {t("eyebrow")}
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl"
            >
              {t("title")}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-charcoal/90">
              {t("lead")}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-primary">
                {t("missionTitle")}
              </h3>
              <p className="mt-2 leading-relaxed text-charcoal/90">
                {t("missionBody")}
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-primary">
                {t("visionTitle")}
              </h3>
              <p className="mt-2 leading-relaxed text-charcoal/90">
                {t("visionBody")}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <Link
              href="/#services"
              className="inline-flex w-fit items-center rounded-md border-2 border-primary px-6 py-3 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {t("learnMore")}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
