"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import type { AboutPage } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";

interface AboutHeroCollageProps {
  data: AboutPage;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function AboutHeroCollage({ data }: AboutHeroCollageProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const mainUrl = data.mainImage?.asset
    ? urlFor(data.mainImage as never)
        .width(1200)
        .height(1500)
        .fit("crop")
        .url()
    : null;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-12, 14]);
  const paragraphs = (data.introParagraphs ?? []).filter(Boolean);

  return (
    <section
      ref={sectionRef}
      className="relative w-full max-w-7xl mx-auto pt-6 pb-20 lg:pb-28"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left column: clean photo without overlap or card clutter */}
        {mainUrl && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: easeEditorial }}
            style={{ y: imageY }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream-dark">
              <Image
                src={mainUrl}
                alt={data.mainImage?.alt || data.title || "Tibor and Zsófi"}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover object-top"
              />
            </div>
          </motion.div>
        )}

        {/* Right column: dedicated editorial intro with clean separation */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: easeEditorial }}
          className={mainUrl ? "lg:col-span-6" : "lg:col-span-8 lg:col-start-3"}
        >
          <div className="max-w-xl">
            {data.kicker && (
              <p className="text-[10px] uppercase tracking-[0.28em] text-muted">
                {data.kicker}
              </p>
            )}

            <h1 className="mt-3 font-editorial italic text-4xl sm:text-5xl lg:text-[58px] leading-[1.04] text-ink font-normal">
              {data.title || "Discover life on the go!"}
            </h1>

            <div className="mt-6 h-px w-16 bg-sage-dark/45" />

            {paragraphs.length > 0 && (
              <div className="mt-6 space-y-5 font-editorial italic text-base sm:text-[18px] leading-[1.8] text-ink/82">
                {paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}