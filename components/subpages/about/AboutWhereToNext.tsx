"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { AboutPage } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";

interface AboutWhereToNextProps {
  data: AboutPage;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function AboutWhereToNext({ data }: AboutWhereToNextProps) {
  const highlights = (data.highlights ?? []).filter(Boolean);
  const nextImageUrl = data.nextImage?.asset
    ? urlFor(data.nextImage as never)
        .width(860)
        .height(1080)
        .fit("crop")
        .url()
    : null;

  if (!data.nextTitle && !data.nextIntro && highlights.length === 0 && !nextImageUrl) {
    return null;
  }

  return (
    <section className="relative w-full max-w-6xl mx-auto py-20 lg:py-24 border-t border-ink/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left: Numbered editorial field-note list */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: easeEditorial }}
          className="lg:col-span-7"
        >
          {data.nextKicker && (
            <p className="text-[10px] uppercase tracking-[0.26em] text-muted">
              {data.nextKicker}
            </p>
          )}

          {data.nextTitle && (
            <h2 className="mt-3 font-editorial italic text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] text-ink font-normal">
              {data.nextTitle}
            </h2>
          )}

          {data.nextIntro && (
            <p className="mt-5 font-editorial italic text-base sm:text-[18.5px] leading-[1.78] text-ink/78 max-w-xl">
              {data.nextIntro}
            </p>
          )}

          {highlights.length > 0 && (
            <ol className="mt-9 divide-y divide-dashed divide-ink/15 border-y border-dashed border-ink/15 max-w-xl">
              {highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="py-3.5 flex items-baseline gap-4 group"
                >
                  <span className="text-[11px] font-medium tracking-[0.18em] text-sage-dark tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-editorial italic text-base sm:text-[17.5px] text-ink/85 group-hover:text-ink transition-colors">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </motion.div>

        {/* Right: Single statement Polaroid */}
        {nextImageUrl && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, delay: 0.1, ease: easeEditorial }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="group relative w-full max-w-[340px] bg-[#fdfcfa] p-4 pb-12 border border-ink/10 shadow-[0_18px_40px_-18px_rgba(30,30,25,0.25)] rotate-[1.5deg] hover:rotate-0 transition-transform duration-500">
              {/* Two corner tape strips */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 -left-4 h-5 w-14 bg-sage/35 -rotate-12 border border-ink/5"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -right-4 h-5 w-14 bg-[#dfd5cc]/75 -rotate-12 border border-ink/5"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream-dark">
                <Image
                  src={nextImageUrl}
                  alt={data.nextImage?.alt || data.nextTitle || "Next destination"}
                  fill
                  sizes="(max-width: 1024px) 85vw, 340px"
                  className="object-cover"
                />
              </div>
              <p className="mt-4 text-center font-editorial italic text-sm text-ink/60">
                {data.nextImage?.alt || "Chasing the next horizon"}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}