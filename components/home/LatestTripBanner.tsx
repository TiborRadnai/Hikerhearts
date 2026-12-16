"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  MotionConfig,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { Post } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";

interface LatestTripBannerProps {
  trip?: Post | null;
  fallbackPost?: Post;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;
const easeRouteDraw = [0.33, 0, 0.2, 1] as const;

const MAIN_S_ROUTE_PATH =
  "M0 78 C 280 25, 490 245, 880 205 C 1190 175, 1440 275, 1440 385 C 1440 505, 1080 570, 720 535 C 380 502, 180 615, 0 740";

const SECONDARY_S_ROUTE_PATH =
  "M0 96 C 280 43, 490 263, 880 223 C 1190 193, 1440 293, 1440 403 C 1440 523, 1080 588, 720 553 C 380 520, 180 633, 0 758";

export function LatestTripBanner({ trip, fallbackPost }: LatestTripBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const activeTrip = trip ?? fallbackPost;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Görgetésre reagáló vízjel és belső kép-parallax
  const watermarkShiftX = useTransform(scrollYProgress, [0, 1], [-48, 48]);
  const photoParallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  // Finom egérmozgás kizárólag a fotó-keret körül
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22, mass: 0.65 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22, mass: 0.65 });

  const matOffsetX = useTransform(smoothX, [-1, 1], [8, 18]);
  const matOffsetY = useTransform(smoothY, [-1, 1], [8, 18]);
  const glowLeft = useTransform(smoothX, [-1, 1], ["15%", "85%"]);
  const glowTop = useTransform(smoothY, [-1, 1], ["20%", "80%"]);

  const handleFrameMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleFrameMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  if (!activeTrip) return null;

  const imageUrl = activeTrip.mainImage?.asset
    ? urlFor(activeTrip.mainImage).width(1400).height(820).fit("crop").url()
    : null;

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className="relative w-full overflow-x-clip px-6 sm:px-10 lg:px-16 xl:px-24 py-10 md:py-14"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.75, ease: easeEditorial }}
          className="relative w-full bg-sage/55 border border-sage-dark/25 px-6 sm:px-10 lg:px-16 py-10 sm:py-14 lg:py-16 text-center overflow-hidden"
        >
          {/* EGÉSZ BOXON VÉGIGFUTÓ S-ÚTVONAL — lassú, jól követhető kirajzolás */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
          >
            <svg
              viewBox="0 0 1440 760"
              fill="none"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              <motion.path
                d={MAIN_S_ROUTE_PATH}
                stroke="currentColor"
                strokeWidth="1.65"
                initial={{ pathLength: 0, opacity: 0.25 }}
                whileInView={{ pathLength: 1, opacity: 0.9 }}
                viewport={{ once: false, amount: 0.6 }}
                transition={{ duration: 2.8, delay: 0.15, ease: easeRouteDraw }}
                className="text-sage-dark/50"
              />

              <motion.path
                d={SECONDARY_S_ROUTE_PATH}
                stroke="currentColor"
                strokeWidth="0.95"
                initial={{ pathLength: 0, opacity: 0.2 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: false, amount: 0.6 }}
                transition={{ duration: 3.2, delay: 0.3, ease: easeRouteDraw }}
                className="text-ink/[0.13]"
              />
            </svg>
          </div>

          {/* Stabil felső és alsó szerkesztői vonalak */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-6 top-6 h-px bg-sage-dark/35 z-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-6 bottom-6 h-px bg-sage-dark/35 z-0"
          />

          {/* Óriás háttér shadow / secondary vízjel + nagyméretű főcím */}
          <div className="relative z-10">
            <motion.span
              style={{ x: watermarkShiftX }}
              aria-hidden="true"
              className="pointer-events-none select-none font-editorial italic text-7xl sm:text-9xl lg:text-[150px] xl:text-[184px] leading-[0.88] text-ink/[0.05] whitespace-nowrap block -mb-8 sm:-mb-12 lg:-mb-16 xl:-mb-20"
            >
              Latest Trip
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.1, ease: easeEditorial }}
              className="relative z-10 font-editorial italic text-5xl sm:text-7xl lg:text-8xl xl:text-[104px] leading-[0.98] text-ink font-normal tracking-tight max-w-5xl mx-auto"
            >
              {activeTrip.title}
            </motion.h2>

            <p className="relative z-10 mt-3 text-[11px] uppercase tracking-[0.28em] text-sage-dark font-medium">
              {activeTrip.youtubeUrl ? "Featured Film & Trail Note" : "Featured Journey"}
            </p>
          </div>

          {/* Feszesebb fotó-keret + interaktív krém alátét */}
          <div
            ref={frameRef}
            onMouseMove={handleFrameMouseMove}
            onMouseLeave={handleFrameMouseLeave}
            className="relative z-10 mt-7 sm:mt-9 max-w-3xl mx-auto"
          >
            <motion.div
              style={{ x: matOffsetX, y: matOffsetY }}
              aria-hidden="true"
              className="hidden sm:block absolute inset-0 bg-cream/90 z-0"
            />

            <motion.div
              initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.95, delay: 0.12, ease: easeEditorial }}
              className="relative z-10"
            >
              <Link
                href={`/posts/${activeTrip.slug}`}
                className="group relative block aspect-[16/9] w-full overflow-hidden bg-cream-dark"
              >
                <motion.div
                  style={{ y: photoParallaxY }}
                  className="relative w-full h-[110%] -top-[5%]"
                >
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={activeTrip.mainImage?.alt || activeTrip.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 768px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs uppercase tracking-[0.2em] text-muted p-6">
                      Add a cover image for this trip
                    </div>
                  )}
                </motion.div>

                <motion.div
                  aria-hidden="true"
                  style={{ left: glowLeft, top: glowTop }}
                  className="pointer-events-none hidden sm:block absolute -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-cream/25 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-cream/65 opacity-80 group-hover:opacity-100 transition-opacity duration-300 z-10"
                />

                {activeTrip.youtubeUrl && (
                  <span className="absolute bottom-4 right-4 z-20 bg-cream/95 px-4 py-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-ink shadow-xs transition-transform duration-300 group-hover:-translate-y-0.5">
                    Watch Video Note ↗
                  </span>
                )}
              </Link>
            </motion.div>
          </div>

          {activeTrip.excerpt && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.2, ease: easeEditorial }}
              className="relative z-10 mt-6 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-ink/75"
            >
              {activeTrip.excerpt}
            </motion.p>
          )}

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.26, ease: easeEditorial }}
            className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-6"
          >
            <Link
              href={`/posts/${activeTrip.slug}`}
              className="px-8 py-3 bg-ink text-cream text-[11px] uppercase tracking-[0.22em] hover:bg-sage-dark transition-colors"
            >
              Read Story
            </Link>

            {activeTrip.youtubeUrl && (
              <a
                href={activeTrip.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] uppercase tracking-[0.22em] text-ink border-b border-ink/35 pb-1 hover:border-ink transition-colors"
              >
                Open on YouTube
              </a>
            )}
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}