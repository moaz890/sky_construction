"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { FaPlay } from "react-icons/fa";
import { Reveal } from "./Reveal";

const VIDEOS = [
  { id: "v1", href: "https://fb.watch/GAnhwbbiAM/" },
  { id: "v2", href: "https://fb.watch/GAnjfuriQc/" },
  { id: "v3", href: "https://fb.watch/GAnkUYmu6R/" },
] as const;

function embedSrc(href: string) {
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(href)}&show_text=false&width=560&height=315`;
}

export function VideoShowcase() {
  const t = useTranslations("Videos");
  const [active, setActive] = useState<string | null>(null);

  return (
    <section
      id="videos"
      className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 lg:px-8"
      aria-labelledby="videos-heading"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
              {t("eyebrow")}
            </p>
            <h2
              id="videos-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl"
            >
              {t("title")}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-charcoal/85">
              {t("subtitle")}
            </p>
          </div>
        </Reveal>

        <ul className="mt-14 grid list-none grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          {VIDEOS.map((video, index) => {
            const isOn = active === video.id;
            return (
              <Reveal key={video.id} delay={index * 0.06}>
                <li className="h-full">
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-charcoal/10 bg-deep-dark shadow-lg">
                    {isOn ? (
                      <iframe
                        title={t("iframeTitle", { n: index + 1 })}
                        src={`${embedSrc(video.href)}&autoplay=true`}
                        className="absolute inset-0 h-full w-full border-0"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                      />
                    ) : (
                      <button
                        type="button"
                        className="group absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary via-[#152a45] to-deep-dark transition hover:from-primary/95"
                        onClick={() => setActive(video.id)}
                      >
                        <span className="sr-only">
                          {t("playButton")} — {t("videoLabel", { n: index + 1 })}
                        </span>
                        <motion.span
                          className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-primary shadow-xl md:h-20 md:w-20"
                          whileHover={{ scale: 1.06 }}
                          whileTap={{ scale: 0.98 }}
                          aria-hidden
                        >
                          <FaPlay className="ms-1 h-7 w-7 md:h-8 md:w-8" />
                        </motion.span>
                        <span className="mt-4 max-w-[14rem] text-center text-sm font-semibold text-white/90">
                          {t("playButton")}
                        </span>
                      </button>
                    )}
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
