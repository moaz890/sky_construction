"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  FaBuilding,
  FaCalendarAlt,
  FaTrophy,
  FaUsers,
} from "react-icons/fa";

type StatKey = "projects" | "years" | "clients" | "awards";

type StatDef = {
  key: StatKey;
  target: number;
  icon: typeof FaBuilding;
};

const STATS: StatDef[] = [
  { key: "projects", target: 100, icon: FaBuilding },
  { key: "years", target: 10, icon: FaCalendarAlt },
  { key: "clients", target: 50, icon: FaUsers },
  { key: "awards", target: 5, icon: FaTrophy },
];

function formatInt(value: number, locale: string): string {
  const loc = locale === "ar" ? "ar-EG" : "en-US";
  const n = Math.floor(value);
  return `+${n.toLocaleString(loc)}`;
}

function StatCell({
  def,
  active,
}: {
  def: StatDef;
  active: boolean;
}) {
  const t = useTranslations("TrustBar");
  const locale = useLocale();
  const [n, setN] = useState(0);
  const Icon = def.icon;

  useEffect(() => {
    if (!active) return;
    const controls = animate(0, def.target, {
      duration: 2.25,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setN(latest),
    });
    return () => controls.stop();
  }, [active, def.target]);

  return (
    <div className="flex flex-col items-center gap-3 px-4 py-6 text-center sm:px-6">
      <Icon className="h-8 w-8 text-secondary" aria-hidden />
      <p className="text-3xl font-bold tabular-nums tracking-tight text-white sm:text-4xl">
        {formatInt(n, locale)}
      </p>
      <p className="max-w-[12rem] text-sm font-medium leading-snug text-white/75">
        {t(def.key)}
      </p>
    </div>
  );
}

export function TrustBar() {
  const t = useTranslations("TrustBar");
  const ref = useRef<HTMLElement>(null);
  const active = useInView(ref, { once: true, amount: 0.35, margin: "-60px" });

  return (
    <section
      ref={ref}
      className="border-y border-white/10 bg-deep-dark"
      aria-labelledby="trust-heading"
    >
      <h2 id="trust-heading" className="sr-only">
        {t("sectionTitle")}
      </h2>
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-2 md:grid-cols-4 md:gap-y-0">
        {STATS.map((def) => (
          <StatCell key={def.key} def={def} active={active} />
        ))}
      </div>
    </section>
  );
}
