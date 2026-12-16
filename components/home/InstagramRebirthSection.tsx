"use client";

import { useRef } from "react";
import { motion, MotionConfig, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

interface InstagramRebirthSectionProps {
  instagramUrl?: string;
  handleLabel?: string;
  followersCount?: number;
  postsCount?: number;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function InstagramRebirthSection({
  instagramUrl = "https://www.instagram.com/hikerhearts/",
  handleLabel = "@hikerhearts",
  followersCount = 1083,
  postsCount = 109,
}: InstagramRebirthSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const markY = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  const formattedFollowers = new Intl.NumberFormat("en-US").format(
    followersCount
  );
  const formattedPosts = new Intl.NumberFormat("en-US").format(postsCount);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className="relative w-full overflow-x-clip px-6 sm:px-10 lg:px-16 xl:px-24 pt-6 pb-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.75, ease: easeEditorial }}
          className="relative max-w-6xl mx-auto overflow-hidden bg-sage/25 border border-sage-dark/15 px-7 sm:px-12 lg:px-16 py-12 sm:py-16"
        >
          {/* Nagy, halvány, vastagabb körvonalú Instagram-logó zsályás tónusban */}
          <motion.div
            style={{ y: markY }}
            aria-hidden="true"
            className="pointer-events-none select-none hidden md:flex items-center justify-center absolute right-8 lg:right-14 top-1/2 -translate-y-1/2 w-[320px] h-[320px] lg:w-[370px] lg:h-[370px] z-0"
          >
            <svg
              viewBox="0 0 320 320"
              fill="none"
              className="w-full h-full text-sage-dark/[0.085]"
            >
              <rect
                x="32"
                y="32"
                width="256"
                height="256"
                rx="76"
                stroke="currentColor"
                strokeWidth="18"
              />
              <circle
                cx="160"
                cy="160"
                r="60"
                stroke="currentColor"
                strokeWidth="18"
              />
              <circle cx="230" cy="90" r="15" fill="currentColor" />
            </svg>
          </motion.div>

          {/* Tartalom */}
          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-sage-dark/60" />
              <p className="text-[11px] uppercase tracking-[0.26em] text-sage-dark font-medium">
                Field Archive · Living Journal
              </p>
            </div>

            <h2 className="mt-3 font-editorial italic text-4xl sm:text-5xl lg:text-[64px] leading-[0.98] text-ink font-normal tracking-tight">
              From an Instagram Archive to a Living Journal
            </h2>

            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-ink/75 max-w-xl">
              HikerHearts began with trail moments and quiet city walks on
              Instagram—small visual notes that now grow into fuller routes,
              longer stories, and a calmer home built to last.
            </p>

            {/* Csendes, otthonos számok */}
            <div className="mt-7 pt-5 border-t border-sage-dark/15 flex flex-wrap items-baseline gap-x-8 gap-y-2">
              <div className="flex items-baseline gap-2.5">
                <span className="font-editorial italic text-2xl sm:text-3xl text-ink">
                  {formattedFollowers}
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-muted">
                  Followers
                </span>
              </div>

              <span aria-hidden="true" className="text-sage-dark/35 select-none">
                ·
              </span>

              <div className="flex items-baseline gap-2.5">
                <span className="font-editorial italic text-2xl sm:text-3xl text-ink">
                  {formattedPosts}
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-muted">
                  Posts
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3 bg-ink text-cream text-[11px] uppercase tracking-[0.22em] hover:bg-sage-dark transition-colors"
              >
                Visit {handleLabel} ↗
              </a>

              <Link
                href="/hiking"
                className="text-[11px] uppercase tracking-[0.22em] text-ink border-b border-ink/30 pb-1 hover:border-ink transition-colors"
              >
                Explore All Trails
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}