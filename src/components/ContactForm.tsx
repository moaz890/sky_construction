"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect, useId, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaWhatsapp } from "react-icons/fa";

const PROJECT_TYPES = [
  "residential",
  "commercial",
  "infrastructure",
  "interior",
  "renovation",
  "other",
] as const;

const BUDGET_RANGES = [
  "under500k",
  "500k1_5m",
  "1_5m3m",
  "3m5m",
  "over5m",
  "undecided",
] as const;

/** New Cairo area — adjust coordinates in messages if you pin an exact office */
const MAP_EMBED =
  "https://maps.google.com/maps?q=30.0522,31.4784&z=13&hl=en&output=embed";

export function ContactForm() {
  const t = useTranslations("ContactForm");
  const formId = useId();
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const schema = useMemo(() => {
    const pick =
      <T extends readonly string[]>(arr: T, msg: string) =>
      z
        .string()
        .min(1, msg)
        .refine((s): s is T[number] => (arr as readonly string[]).includes(s), {
          message: msg,
        });

    return z.object({
      name: z.string().trim().min(2, t("errors.name")),
      phone: z.string().trim().min(8, t("errors.phone")),
      email: z.string().trim().email(t("errors.email")),
      projectType: pick(PROJECT_TYPES, t("errors.projectType")),
      budgetRange: pick(BUDGET_RANGES, t("errors.budgetRange")),
      message: z.string().trim().min(10, t("errors.message")),
    });
  }, [t]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      projectType: "",
      budgetRange: "",
      message: "",
    },
  });

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 6000);
    return () => window.clearTimeout(id);
  }, [toast]);

  async function onSubmit() {
    try {
      await new Promise((r) => setTimeout(r, 1400));
      setToast({ type: "success", message: t("toastSuccess") });
      reset();
    } catch {
      setToast({ type: "error", message: t("toastError") });
    }
  }

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-charcoal/15 bg-white px-4 py-3 text-charcoal shadow-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/25";

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 md:py-24 lg:px-8"
      aria-labelledby={`${formId}-heading`}
    >
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast.type + toast.message}
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className={`fixed bottom-6 start-6 z-[120] max-w-md rounded-lg px-5 py-4 text-sm font-medium shadow-xl ${
              toast.type === "success"
                ? "bg-primary text-white"
                : "bg-red-700 text-white"
            }`}
          >
            {toast.message}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            {t("eyebrow")}
          </p>
          <h2
            id={`${formId}-heading`}
            className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl"
          >
            {t("title")}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-charcoal/80">
            {t("subtitle")}
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <form
            className="flex flex-col gap-6"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <div>
              <label htmlFor={`${formId}-name`} className="text-sm font-semibold text-primary">
                {t("fields.name")}
              </label>
              <input
                id={`${formId}-name`}
                type="text"
                autoComplete="name"
                className={inputClass}
                {...register("name")}
              />
              {errors.name ? (
                <p className="mt-1.5 text-sm text-red-600" role="alert">
                  {errors.name.message}
                </p>
              ) : null}
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor={`${formId}-phone`} className="text-sm font-semibold text-primary">
                  {t("fields.phone")}
                </label>
                <input
                  id={`${formId}-phone`}
                  type="tel"
                  autoComplete="tel"
                  className={inputClass}
                  {...register("phone")}
                />
                {errors.phone ? (
                  <p className="mt-1.5 text-sm text-red-600" role="alert">
                    {errors.phone.message}
                  </p>
                ) : null}
              </div>
              <div>
                <label htmlFor={`${formId}-email`} className="text-sm font-semibold text-primary">
                  {t("fields.email")}
                </label>
                <input
                  id={`${formId}-email`}
                  type="email"
                  autoComplete="email"
                  className={inputClass}
                  {...register("email")}
                />
                {errors.email ? (
                  <p className="mt-1.5 text-sm text-red-600" role="alert">
                    {errors.email.message}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${formId}-project`}
                  className="text-sm font-semibold text-primary"
                >
                  {t("fields.projectType")}
                </label>
                <select
                  id={`${formId}-project`}
                  className={inputClass}
                  defaultValue=""
                  {...register("projectType")}
                >
                  <option value="" disabled>
                    {t("placeholders.select")}
                  </option>
                  {PROJECT_TYPES.map((key) => (
                    <option key={key} value={key}>
                      {t(`projectTypes.${key}`)}
                    </option>
                  ))}
                </select>
                {errors.projectType ? (
                  <p className="mt-1.5 text-sm text-red-600" role="alert">
                    {errors.projectType.message}
                  </p>
                ) : null}
              </div>
              <div>
                <label
                  htmlFor={`${formId}-budget`}
                  className="text-sm font-semibold text-primary"
                >
                  {t("fields.budgetRange")}
                </label>
                <select
                  id={`${formId}-budget`}
                  className={inputClass}
                  defaultValue=""
                  {...register("budgetRange")}
                >
                  <option value="" disabled>
                    {t("placeholders.select")}
                  </option>
                  {BUDGET_RANGES.map((key) => (
                    <option key={key} value={key}>
                      {t(`budgetRanges.${key}`)}
                    </option>
                  ))}
                </select>
                {errors.budgetRange ? (
                  <p className="mt-1.5 text-sm text-red-600" role="alert">
                    {errors.budgetRange.message}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label htmlFor={`${formId}-message`} className="text-sm font-semibold text-primary">
                {t("fields.message")}
              </label>
              <textarea
                id={`${formId}-message`}
                rows={5}
                className={`${inputClass} min-h-[120px] resize-y`}
                {...register("message")}
              />
              {errors.message ? (
                <p className="mt-1.5 text-sm text-red-600" role="alert">
                  {errors.message.message}
                </p>
              ) : null}
            </div>

            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-secondary px-8 py-3.5 text-base font-semibold text-primary shadow-md transition hover:bg-secondary/90 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span
                      className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent"
                      aria-hidden
                    />
                    {t("submitting")}
                  </span>
                ) : (
                  t("submit")
                )}
              </button>
            </div>
          </form>

          <div className="flex flex-col gap-8">
            <div className="rounded-2xl border border-charcoal/10 bg-neutral-warm/80 p-6 md:p-8">
              <h3 className="text-lg font-bold text-primary">{t("contactBlockTitle")}</h3>
              <ul className="mt-6 flex flex-col gap-5 text-charcoal/90">
                <li className="flex gap-3">
                  <FaPhone className="mt-1 h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  <div className="flex flex-col gap-1">
                    <a href={`tel:${t("phoneTel")}`} className="hover:text-primary">
                      {t("phone")}
                    </a>
                    <a
                      href={`tel:${t("phoneSecondaryTel")}`}
                      className="text-sm text-charcoal/80 hover:text-primary"
                    >
                      {t("phoneSecondary")}
                    </a>
                  </div>
                </li>
                <li>
                  <a
                    href={t("whatsappUrl")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full max-w-sm items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-base font-semibold text-white shadow-md transition hover:bg-[#20bd5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                  >
                    <FaWhatsapp className="h-6 w-6 shrink-0" aria-hidden />
                    {t("whatsappCta")}
                  </a>
                </li>
                <li className="flex gap-3">
                  <FaEnvelope className="mt-1 h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  <a
                    href={`mailto:${t("emailAddress")}`}
                    className="break-all hover:text-primary"
                  >
                    {t("emailAddress")}
                  </a>
                </li>
                <li className="flex gap-3">
                  <FaMapMarkerAlt className="mt-1 h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  <span>{t("address")}</span>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border border-charcoal/10 shadow-md">
              <iframe
                title={t("mapTitle")}
                src={MAP_EMBED}
                className="h-[min(360px,50vh)] w-full border-0 bg-charcoal/5"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
