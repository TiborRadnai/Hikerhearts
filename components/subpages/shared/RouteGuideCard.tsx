"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Post } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";

export type RouteCardVariant = "hiking" | "city-walks";

interface RouteGuideCardProps {
  post: Post;
  variant: RouteCardVariant;
  index?: number;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function RouteGuideCard({
  post,
  variant,
  index = 0,
}: RouteGuideCardProps) {
  const isHiking = variant === "hiking";

  const detailHref = isHiking
    ? `/hiking/${post.slug}`
    : `/city-walks/${post.slug}`;

  const imageUrl = post.mainImage?.asset
    ? urlFor(post.mainImage).width(960).height(640).fit("crop").url()
    : null;

  const countryLabel = post.destination?.country;
  const placeLabel = post.destination?.title;

  const badgeClass = isHiking
    ? "bg-sage/25 text-sage-dark border-sage-dark/20"
    : "bg-sand/65 text-ink/80 border-ink/15";

  const ctaHoverClass = isHiking
    ? "hover:bg-sage-dark"
    : "hover:bg-ink/85";

  const titleHoverClass = isHiking
    ? "group-hover:text-sage-dark"
    : "group-hover:text-ink/70";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: "some" }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.04, 0.2),
        ease: easeEditorial,
      }}
      className="group grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center py-7 border-b border-ink/8 last:border-b-0"
    >
      {/* Bal oldal: fotó */}
      <div className="md:col-span-5">
        <Link href={detailHref} className="block overflow-hidden bg-cream-dark">
          <div className="relative aspect-3/2 w-full">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={post.mainImage?.alt || post.title}
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs uppercase tracking-[0.2em] text-muted p-6">
                No cover image
              </div>
            )}
          </div>
        </Link>
      </div>

      {/* Jobb oldal: ország / helyszín, leírás és részlet-oldal link */}
      <div className="md:col-span-7 flex flex-col justify-center">
        <div className="flex flex-wrap items-center gap-2.5">
          {countryLabel && (
            <span
              className={`px-3 py-1 text-[10px] uppercase tracking-[0.22em] border font-medium ${badgeClass}`}
            >
              {countryLabel}
            </span>
          )}

          {placeLabel && (
            <span className="text-[11px] uppercase tracking-[0.2em] text-muted">
              {countryLabel ? `· ${placeLabel}` : placeLabel}
            </span>
          )}
        </div>

        <h2 className="mt-3 font-editorial text-3xl sm:text-4xl leading-[1.12] text-ink">
          <Link
            href={detailHref}
            className={`transition-colors duration-300 ${titleHoverClass}`}
          >
            {post.title}
          </Link>
        </h2>

        {post.excerpt && (
          <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-muted max-w-2xl">
            {post.excerpt}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-5">
          <Link
            href={detailHref}
            className={`px-5 py-2.5 bg-ink text-cream text-[10px] uppercase tracking-[0.22em] transition-colors ${ctaHoverClass}`}
          >
            {isHiking ? "Explore Route →" : "Explore City Walk →"}
          </Link>

          {post.youtubeUrl && (
            <a
              href={post.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] uppercase tracking-[0.22em] text-ink/80 border-b border-ink/25 pb-0.5 hover:text-ink hover:border-ink transition-colors"
            >
              Watch Video ↗
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}