"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { Post } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";

interface TravelEpisodesGridProps {
  posts: Post[];
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

function getAccentClasses(accent?: string) {
  switch (accent) {
    case "sage":
      return {
        mat: "bg-sage/55",
        badge: "bg-sage/45 text-ink border-sage-dark/25",
        line: "bg-sage-dark/55",
      };
    case "sand":
      return {
        mat: "bg-sand/85",
        badge: "bg-sand/70 text-ink border-ink/15",
        line: "bg-ink/35",
      };
    case "blush":
      return {
        mat: "bg-blush/65",
        badge: "bg-blush/55 text-ink border-ink/15",
        line: "bg-sage-dark/45",
      };
    default:
      return {
        mat: "bg-sand/65",
        badge: "bg-cream-dark text-ink border-ink/15",
        line: "bg-sage-dark/50",
      };
  }
}

export function TravelEpisodesGrid({ posts }: TravelEpisodesGridProps) {
  const sectionRef = useRef<HTMLElement>(null);

  // Ha van 4+ poszt, a 3. indextől vesszük a továbbiakat; ha kevesebb, akkor is legyen legalább 2 váltakozó sor
  const episodes =
    posts.length >= 5
      ? posts.slice(3, 9)
      : posts.length >= 2
        ? posts.slice(1)
        : posts;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.6,
  });

  const routeLineScaleY = useTransform(smoothProgress, [0.05, 0.92], [0, 1]);
  const markerTop = useTransform(smoothProgress, [0.05, 0.92], ["0%", "100%"]);
  const watermarkShiftY = useTransform(smoothProgress, [0, 1], [34, -34]);

  if (!episodes.length) return null;

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className="relative w-full overflow-x-clip px-6 sm:px-10 lg:px-16 xl:px-24 pt-16 pb-28"
      >
        {/* Finom háttér-fényudvar */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 bg-[radial-gradient(circle_at_15%_30%,rgba(230,221,214,0.38),transparent_50%),radial-gradient(circle_at_88%_72%,rgba(184,196,184,0.24),transparent_52%)] z-0"
        />

{/* Görgetésre kirajzolódó függőleges útvonal-szál + haladó jelzőpont */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden lg:block absolute left-1/2 top-[430px] xl:top-[470px] bottom-28 -translate-x-1/2 w-px bg-ink/[0.08] z-0"
        >
          <motion.div
            style={{ scaleY: routeLineScaleY, transformOrigin: "top" }}
            className="w-full h-full bg-sage-dark/55"
          />

          <motion.div
            style={{ top: markerTop }}
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          >
            <span className="w-4 h-4 rounded-full bg-sage/45 flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-sage-dark" />
            </span>
          </motion.div>
        </div>

        {/* Szekció fejléc — a Travel Gallery referencia-léptékével */}
        <div className="relative z-10 text-center mb-16 sm:mb-24">
          <motion.span
            style={{ y: watermarkShiftY }}
            aria-hidden="true"
            className="pointer-events-none select-none font-editorial italic text-7xl sm:text-9xl lg:text-[150px] xl:text-[184px] leading-[0.88] text-ink/[0.05] whitespace-nowrap block -mb-9 sm:-mb-14 lg:-mb-20 xl:-mb-24"
          >
            Field Notes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: easeEditorial }}
            className="relative z-10 font-editorial italic text-5xl sm:text-7xl lg:text-8xl xl:text-[104px] leading-[0.98] text-ink font-normal tracking-tight max-w-6xl mx-auto"
          >
            Trails, Ridges &amp; Slow Streets
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, delay: 0.1, ease: easeEditorial }}
            className="relative z-10 mt-4 max-w-lg mx-auto text-sm text-muted"
          >
            Step-by-step entries from alpine switchbacks, coastal paths, and
            unhurried neighborhood walks.
          </motion.p>
        </div>

        {/* Váltakozó ritmusú bejegyzések */}
        <div className="relative z-10 max-w-6xl mx-auto space-y-24 sm:space-y-32">
          {episodes.map((post, index) => {
            const isReversed = index % 2 === 1;
            const accent = getAccentClasses(
              (post as Post & { cardAccent?: string }).cardAccent
            );

            const imageUrl = post.mainImage?.asset
              ? urlFor(post.mainImage).width(1100).height(825).fit("crop").url()
              : null;

            const categoryLabel =
              post.category === "city-walks" ? "City Walk" : "Hiking";
            const destinationLabel = post.destination?.title;

            const stats = [
              (post as Post & { distance?: string }).distance,
              (post as Post & { elevation?: string }).elevation,
              (post as Post & { duration?: string }).duration,
            ].filter(Boolean);

            return (
              <motion.article
                key={post._id}
                initial={{ opacity: 0, y: 34, x: isReversed ? 20 : -20 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.82, ease: easeEditorial }}
                className="relative grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Fotó oldal */}
                <div
                  className={`md:col-span-6 ${
                    isReversed ? "md:order-2" : "md:order-1"
                  }`}
                >
                  <Link
                    href={`/posts/${post.slug}`}
                    className="group relative block"
                  >
                    <div
                      aria-hidden="true"
                      className={`hidden sm:block absolute inset-0 translate-x-3 translate-y-3 ${accent.mat} transition-transform duration-500 ease-out group-hover:translate-x-4 group-hover:translate-y-4`}
                    />

                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-dark">
                      {imageUrl ? (
                        <Image
                          src={imageUrl}
                          alt={post.mainImage?.alt || post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs uppercase tracking-[0.2em] text-muted p-6">
                          Add a cover image in Sanity Studio
                        </div>
                      )}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-cream/35 to-transparent transition-all duration-700 ease-out group-hover:left-[150%]"
                      />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 border border-transparent transition-all duration-300 group-hover:inset-3 group-hover:border-cream/75"
                      />
                    </div>
                  </Link>
                </div>

                {/* Szerkesztői szöveg oldal */}
                <div
                  className={`md:col-span-6 ${
                    isReversed
                      ? "md:order-1 md:pr-6 lg:pr-10 md:text-right"
                      : "md:order-2 md:pl-6 lg:pl-10 md:text-left"
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center gap-2.5 ${
                      isReversed ? "md:justify-end" : "md:justify-start"
                    }`}
                  >
                    <span
                      className={`px-3 py-1 text-[10px] uppercase tracking-[0.22em] border ${accent.badge}`}
                    >
                      {categoryLabel}
                    </span>

                    {destinationLabel && (
                      <span className="text-[11px] uppercase tracking-[0.2em] text-muted">
                        · {destinationLabel}
                      </span>
                    )}

                    {post.youtubeUrl && (
                      <span className="text-[10px] uppercase tracking-[0.2em] text-sage-dark font-medium">
                        · Video Included
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-editorial text-2xl sm:text-3xl lg:text-4xl leading-[1.14] text-ink">
                    <Link
                      href={`/posts/${post.slug}`}
                      className="hover:text-sage-dark transition-colors duration-300"
                    >
                      {post.title}
                    </Link>
                  </h3>

                  <div
                    aria-hidden="true"
                    className={`mt-4 h-px w-14 ${accent.line} ${
                      isReversed ? "md:ml-auto" : ""
                    }`}
                  />

                  {post.excerpt && (
                    <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-muted max-w-xl">
                      {post.excerpt}
                    </p>
                  )}

                  {stats.length > 0 && (
                    <div
                      className={`mt-5 flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.18em] text-ink/70 ${
                        isReversed ? "md:justify-end" : "md:justify-start"
                      }`}
                    >
                      {stats.map((item, sIdx) => (
                        <span
                          key={`${item}-${sIdx}`}
                          className="border-b border-ink/15 pb-0.5"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}

                  <div
                    className={`mt-7 flex flex-wrap items-center gap-5 ${
                      isReversed ? "md:justify-end" : "md:justify-start"
                    }`}
                  >
                    <Link
                      href={`/posts/${post.slug}`}
                      className="px-6 py-2.5 bg-ink text-cream text-[11px] uppercase tracking-[0.2em] hover:bg-sage-dark transition-colors"
                    >
                      Read Journal
                    </Link>

                    {post.youtubeUrl && (
                      <a
                        href={post.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] uppercase tracking-[0.2em] text-ink border-b border-ink/30 pb-1 hover:border-ink transition-colors"
                      >
                        Watch on YouTube ↗
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </MotionConfig>
  );
}