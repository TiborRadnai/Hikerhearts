"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import type { AboutPage, SanityImageField } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";

interface AboutJourneyMomentsProps {
  data: AboutPage;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

function getMomentUrl(
  img: SanityImageField | undefined,
  width: number,
  height: number
): string | null {
  if (!img?.asset) return null;
  return urlFor(img as never)
    .width(width)
    .height(height)
    .fit("crop")
    .url();
}

export function AboutJourneyMoments({ data }: AboutJourneyMomentsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const sideUrl = getMomentUrl(data.sideImage, 1000, 1350);
  const accentUrl = getMomentUrl(data.accentImage, 1280, 820);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const sideY = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const accentY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  if (!sideUrl && !accentUrl) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full max-w-6xl mx-auto py-20 lg:py-32 border-t border-ink/12"
    >
      {/* Top editorial statement */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 lg:mb-24 items-end">
        <div className="lg:col-span-7">
          <p className="text-[10px] uppercase tracking-[0.28em] text-muted">
            Between two horizons
          </p>
          <h2 className="mt-3 font-editorial italic text-4xl sm:text-5xl lg:text-[54px] leading-[1.03] text-ink font-normal">
            Where quiet mornings meet the runway
          </h2>
        </div>
        <div className="lg:col-span-5 lg:border-l lg:border-ink/12 lg:pl-8">
          <p className="font-editorial italic text-base sm:text-[17px] leading-[1.78] text-ink/78">
            Half of our compass points back to misty ridges, timbered roofs, and
            unhurried walks close to home; the other half looks toward departure
            gates, shifting skies, and whichever coastline calls next.
          </p>
        </div>
      </div>

      {/* Sharp, unframed editorial pair — no borders, no shadows, no cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
        {sideUrl && (
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.8, ease: easeEditorial }}
            style={{ y: sideY }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream-dark">
              <Image
                src={sideUrl}
                alt={data.sideImage?.alt || "Oberstaufen view"}
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 flex items-baseline gap-4 border-t border-ink/12 pt-3">
              <span className="text-[10px] uppercase tracking-[0.22em] text-muted shrink-0">
                01 / Base
              </span>
              <p className="font-editorial italic text-sm sm:text-[15px] leading-relaxed text-ink/75">
                {data.sideImage?.alt ||
                  "Steep green slopes, church spires in the valley mist, and the calm rhythm of life in the Allgäu."}
              </p>
            </figcaption>
          </motion.figure>
        )}

        {accentUrl && (
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.8, delay: 0.12, ease: easeEditorial }}
            style={{ y: accentY }}
            className="lg:col-span-7 lg:pt-28"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark">
              <Image
                src={accentUrl}
                alt={data.accentImage?.alt || "Departure view"}
                fill
                sizes="(max-width: 1024px) 100vw, 660px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 flex items-baseline gap-4 border-t border-ink/12 pt-3">
              <span className="text-[10px] uppercase tracking-[0.22em] text-muted shrink-0">
                02 / Next
              </span>
              <p className="font-editorial italic text-sm sm:text-[15px] leading-relaxed text-ink/75">
                {data.accentImage?.alt ||
                  "Rain-heavy clouds over the tarmac, wingtips catching the light, and that quiet spark right before takeoff."}
              </p>
            </figcaption>
          </motion.figure>
        )}
      </div>
    </section>
  );
}