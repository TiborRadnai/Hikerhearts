"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  MotionConfig,
  useScroll,
  useTransform,
} from "framer-motion";
import type { Post } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";

interface RoadNotesSectionProps {
  posts: Post[];
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;
const tickAngles = Array.from({ length: 24 }, (_, i) => i * 15);

export function RoadNotesSection({ posts }: RoadNotesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const notes = posts.slice(0, 3);

  const [activeIndex, setActiveIndex] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const watermarkX = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  const handleMouseLeave = () => {
    setActiveIndex(0);
  };

  if (!notes.length) return null;

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        onMouseLeave={handleMouseLeave}
        className="relative w-full overflow-x-clip bg-sand/35 border-t border-b border-ink/[0.06] px-6 sm:px-10 lg:px-16 xl:px-24 pt-14 pb-28"
      >
        {/* Lágy zsálya és meleg homok fényudvar a szekcióban */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 bg-[radial-gradient(circle_at_84%_54%,rgba(184,196,184,0.34),transparent_52%),radial-gradient(circle_at_18%_62%,rgba(230,221,214,0.55),transparent_55%)] z-0"
        />

        {/* Oldalsó iránytű — fix top értékkel a szekció tetejétől, mozdulatlanul */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden lg:block absolute -right-24 xl:-right-12 top-[340px] w-[560px] h-[560px] xl:w-[640px] xl:h-[640px] z-0"
        >
          <svg
            viewBox="0 0 600 600"
            fill="none"
            className="w-full h-full animate-[spin_95s_linear_infinite]"
          >
            <circle
              cx="300"
              cy="300"
              r="252"
              stroke="currentColor"
              strokeWidth="1.15"
              className="text-sage-dark/35"
            />
            <circle
              cx="300"
              cy="300"
              r="228"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="3 7"
              className="text-ink/[0.18]"
            />
            <circle
              cx="300"
              cy="300"
              r="168"
              stroke="currentColor"
              strokeWidth="1"
              className="text-sage-dark/28"
            />

            {tickAngles.map((angle) => {
              const isMajor = angle % 90 === 0;
              const isSemi = angle % 45 === 0;
              const len = isMajor ? 18 : isSemi ? 12 : 7;
              return (
                <line
                  key={angle}
                  x1="300"
                  y1={48}
                  x2="300"
                  y2={48 + len}
                  stroke="currentColor"
                  strokeWidth={isMajor ? "1.45" : "0.95"}
                  className={isMajor ? "text-sage-dark/50" : "text-ink/[0.18]"}
                  transform={`rotate(${angle} 300 300)`}
                />
              );
            })}

            <polygon
              points="300,88 315,285 512,300 315,315 300,512 285,315 88,300 285,285"
              fill="currentColor"
              className="text-sage/35"
            />
            <polygon
              points="300,102 309,291 498,300 309,309 300,498 291,309 102,300 291,291"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
              className="text-sage-dark/40"
            />
            <polygon
              points="168,168 292,292 432,168 308,292 432,432 308,308 168,432 292,308"
              stroke="currentColor"
              strokeWidth="0.9"
              fill="none"
              className="text-ink/[0.15]"
            />

            <text
              x="300"
              y="32"
              textAnchor="middle"
              className="fill-sage-dark/65 font-editorial text-[18px] tracking-[0.22em]"
            >
              N
            </text>
            <text
              x="568"
              y="306"
              textAnchor="middle"
              className="fill-ink/30 font-editorial text-[15px] tracking-[0.2em]"
            >
              E
            </text>
            <text
              x="300"
              y="580"
              textAnchor="middle"
              className="fill-ink/30 font-editorial text-[15px] tracking-[0.2em]"
            >
              S
            </text>
            <text
              x="32"
              y="306"
              textAnchor="middle"
              className="fill-ink/30 font-editorial text-[15px] tracking-[0.2em]"
            >
              W
            </text>
          </svg>
        </div>

        {/* Nagy szerkesztői vízjel + főcím */}
        <div className="relative z-10 text-center mb-14">
          <motion.span
            style={{ x: watermarkX }}
            aria-hidden="true"
            className="pointer-events-none select-none font-editorial italic text-7xl sm:text-9xl lg:text-[150px] xl:text-[184px] leading-[0.88] text-ink/[0.045] whitespace-nowrap block -mb-8 sm:-mb-12 lg:-mb-16 xl:-mb-20"
          >
            Top destinations
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: easeEditorial }}
            className="relative font-editorial italic text-5xl sm:text-7xl lg:text-8xl xl:text-[104px] leading-[0.98] text-ink font-normal tracking-tight"
          >
            Notes From The Road!
          </motion.h2>
        </div>

        {/* Nyugodt, lassú fókuszváltású kártyarács */}
        <div className="relative z-10 w-full max-w-6xl mx-auto lg:mr-auto lg:ml-0 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {notes.map((post, index) => {
            const isFeatured = index === activeIndex;

            const imageUrl = post.mainImage?.asset
              ? urlFor(post.mainImage)
                  .width(isFeatured ? 1100 : 750)
                  .height(isFeatured ? 880 : 960)
                  .fit("crop")
                  .url()
              : null;

            const badgeLabel =
              post.destination?.title ||
              (post.category === "city-walks" ? "City Walk" : "Hiking");

            return (
              <motion.article
                key={post._id}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  opacity: { duration: 0.75, delay: index * 0.1, ease: easeEditorial },
                  y: { duration: 0.75, delay: index * 0.1, ease: easeEditorial },
                }}
                className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] w-full ${
                  isFeatured ? "md:col-span-6" : "md:col-span-3"
                }`}
              >
                <Link
                  href={`/posts/${post.slug}`}
                  className="group relative block text-left"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-cream-dark transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isFeatured ? "aspect-[5/4]" : "aspect-[4/5]"
                    }`}
                  >
                    {imageUrl && (
                      <Image
                        src={imageUrl}
                        alt={post.mainImage?.alt || post.title}
                        fill
                        sizes={
                          isFeatured
                            ? "(max-width: 768px) 100vw, 50vw"
                            : "(max-width: 768px) 100vw, 25vw"
                        }
                        className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.008]"
                      />
                    )}

                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-3 border border-cream/70 z-10 transition-opacity duration-700 ${
                        isFeatured ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    <span className="absolute top-3.5 left-4 bg-cream/95 px-3.5 py-1 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-ink shadow-2xs">
                      {badgeLabel}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3
                      className={`font-editorial leading-snug text-ink transition-colors duration-700 group-hover:text-sage-dark ${
                        isFeatured
                          ? "text-2xl sm:text-3xl"
                          : "text-xl sm:text-2xl"
                      }`}
                    >
                      {post.title}
                    </h3>

                    {isFeatured && post.excerpt && (
                      <p className="mt-2 text-sm text-muted line-clamp-2 max-w-xl">
                        {post.excerpt}
                      </p>
                    )}

                    <div
                      aria-hidden="true"
                      className="mt-2.5 h-px w-0 bg-sage-dark/60 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-14"
                    />
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </section>
    </MotionConfig>
  );
}