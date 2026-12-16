"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Post, SiteSettings } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";

interface EditorialHeroProps {
  settings?: SiteSettings | null;
  fallbackPost?: Post;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function EditorialHero({ settings, fallbackPost }: EditorialHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  // Egér pozíció (-1 és 1 között a szekción belül)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 22, mass: 0.7 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 22, mass: 0.7 });

  // Finom elmozdulások az élő hullámvonalakhoz
  const primaryWaveX = useTransform(smoothX, [-1, 1], [-24, 24]);
  const primaryWaveY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const primaryWaveRotate = useTransform(smoothX, [-1, 1], [-1.4, 1.4]);

  const secondaryWaveX = useTransform(smoothX, [-1, 1], [18, -18]);
  const secondaryWaveY = useTransform(smoothY, [-1, 1], [10, -10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(Math.max(-1, Math.min(1, nx)));
    mouseY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const heroSource = settings?.heroImage?.asset
    ? settings.heroImage
    : fallbackPost?.mainImage?.asset
      ? fallbackPost.mainImage
      : null;

  const heroImageUrl = heroSource
    ? urlFor(heroSource).width(1200).height(1500).fit("crop").url()
    : null;

  const title = settings?.heroTitle || "Two hearts, endless trails";
  const subtitle =
    settings?.heroSubtitle ||
    "Mountain ridges, quiet pine valleys, and unhurried city streets — documented slowly, honestly, without the noise.";

  const titleWords = title.split(" ");

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-x-clip px-6 sm:px-10 lg:px-16 xl:px-24 pt-4 pb-16 md:pt-8 md:pb-24"
    >
      {/* Magazin-címlap keretvonalak */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-6 sm:inset-x-10 lg:inset-x-16 xl:inset-x-24 top-2 bottom-4 border-t border-b border-ink/[0.08] z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute top-2 bottom-4 left-[44%] w-px bg-ink/[0.06] z-0"
      />

      {/* Átívelő élő hullámvonalak a háttérben */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[340px] sm:h-[420px] z-0 overflow-hidden"
      >
        <motion.svg
          style={{
            x: primaryWaveX,
            y: primaryWaveY,
            rotate: primaryWaveRotate,
          }}
          viewBox="0 0 1440 360"
          fill="none"
          preserveAspectRatio="none"
          className="w-[106%] -ml-[3%] h-full"
        >
          <motion.path
            d="M-40 235 C 200 85, 440 305, 740 175 C 1030 45, 1250 265, 1480 135"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            className="text-sage-dark/45"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.35, delay: 0.15, ease: easeEditorial }}
          />
        </motion.svg>

        <motion.svg
          style={{
            x: secondaryWaveX,
            y: secondaryWaveY,
          }}
          viewBox="0 0 1440 360"
          fill="none"
          preserveAspectRatio="none"
          className="w-[106%] -ml-[3%] h-full absolute inset-0"
        >
          <motion.path
            d="M-40 160 C 260 285, 520 70, 820 215 C 1100 335, 1290 115, 1480 220"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            className="text-ink/12"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.25, ease: easeEditorial }}
          />
        </motion.svg>
      </div>

      <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center pt-4">
        {/* Bal oldal: állított címlapfotó + homok alátét + belső keret */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: easeEditorial }}
          className="md:col-span-5"
        >
          <div className="group relative w-full max-w-md mx-auto md:max-w-none">
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, x: 0, y: 0 }}
              animate={{ opacity: 1, x: 16, y: 16 }}
              transition={{ duration: 0.8, delay: 0.15, ease: easeEditorial }}
              className="absolute inset-0 bg-sand/90 transition-transform duration-500 ease-out group-hover:translate-x-5 group-hover:translate-y-5"
            />

            <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream-dark">
              {heroImageUrl ? (
                <Image
                  src={heroImageUrl}
                  alt={settings?.heroImage?.alt || title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs uppercase tracking-[0.2em] text-muted p-6 text-center">
                  Add a hero image in Sanity Studio
                </div>
              )}

              {/* Finom magazinos belső keretvonal */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 border border-cream/60 z-10"
              />
            </div>
          </div>
        </motion.div>

        {/* Jobb oldal: markáns magazin-címlap tipográfia */}
        <div className="relative md:col-span-7 md:pl-8 lg:pl-14 text-center md:text-left">
          {/* Nagy, arányos háttér-monogram */}
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: easeEditorial }}
            className="pointer-events-none select-none font-editorial italic text-[170px] sm:text-[230px] lg:text-[290px] xl:text-[330px] leading-[0.82] text-ink/[0.045] -top-12 sm:-top-16 right-4 md:-left-2 lg:left-2 absolute z-0"
          >
            H
          </motion.span>

          <div className="relative z-10 pt-4 md:pt-8 max-w-2xl mx-auto md:mx-0">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: easeEditorial }}
              className="flex items-center justify-center md:justify-start gap-3 mb-4"
            >
              <span className="h-px w-8 bg-sage-dark/55" />
              <p className="text-[11px] uppercase tracking-[0.26em] text-sage-dark font-medium">
                Field Journal · Trails &amp; City Walks
              </p>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.06,
                    delayChildren: 0.18,
                  },
                },
              }}
              className="font-editorial italic text-5xl sm:text-6xl lg:text-[74px] xl:text-[84px] leading-[0.98] tracking-[-0.015em] text-ink font-normal"
            >
              {titleWords.map((word, idx) => (
                <motion.span
                  key={`${word}-${idx}`}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.65, ease: easeEditorial },
                    },
                  }}
                  className="inline-block mr-[0.24em] last:mr-0"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.45, ease: easeEditorial }}
              className="origin-center md:origin-left h-px w-20 bg-sage-dark/50 mt-6 mx-auto md:mx-0"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: easeEditorial }}
              className="mt-5 max-w-lg mx-auto md:mx-0 text-sm sm:text-base leading-relaxed text-ink/75"
            >
              {subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.48, ease: easeEditorial }}
              className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-4"
            >
              <Link
                href="/hiking"
                className="px-7 py-3 bg-ink text-cream text-[11px] uppercase tracking-[0.22em] hover:bg-sage-dark transition-colors"
              >
                Explore Trails
              </Link>
              <Link
                href="/city-walks"
                className="px-7 py-3 bg-cream/80 border border-ink/25 text-ink text-[11px] uppercase tracking-[0.22em] hover:border-ink hover:bg-cream-dark transition-colors"
              >
                City Walks
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}