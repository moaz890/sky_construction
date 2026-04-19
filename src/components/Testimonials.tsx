"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { FaStar } from "react-icons/fa";
import { Reveal } from "./Reveal";

const PHOTO = "/testimonial-1.jpg";

export function Testimonials() {
  const t = useTranslations("Testimonials");

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-neutral-warm px-4 py-20 sm:px-6 lg:px-8"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
              {t("eyebrow")}
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl"
            >
              {t("title")}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-charcoal/85">
              {t("subtitle")}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <figure className="relative mt-12 overflow-hidden rounded-2xl border border-charcoal/10 bg-white p-8 shadow-lg sm:p-10 md:p-12">
            <div className="flex items-center justify-center gap-1 text-secondary" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar key={i} className="h-5 w-5" />
              ))}
            </div>

            <blockquote className="mt-8 text-center">
              <span
                className="font-serif text-5xl leading-none text-secondary/40"
                aria-hidden
              >
                &ldquo;
              </span>
              <p className="mx-auto mt-2 max-w-2xl text-lg leading-relaxed text-charcoal md:text-xl">
                {t("items.a.quote")}
              </p>
            </blockquote>

            <figcaption className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-secondary/30">
                <Image
                  src={PHOTO}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div className="text-center sm:text-start">
                <p className="font-semibold text-primary">{t("items.a.name")}</p>
                <p className="text-sm text-charcoal/75">{t("items.a.role")}</p>
              </div>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
