"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Post } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";
import type { RouteCardVariant } from "../RouteGuideCard";

interface RouteDetailHeroProps {
  post: Post;
  variant: RouteCardVariant;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function RouteDetailHero({ post, variant }: RouteDetailHeroProps) {
  const isHiking = variant === "hiking";

  const backHref = isHiking ? "/hiking" : "/city-walks";
  const backLabel = isHiking ? "← Back to Hiking" : "← Back to City Walks";

  const countryLabel = post.destination?.country;
  const placeLabel = post.destination?.title;

  const imageUrl = post.mainImage?.asset
    ? urlFor(post.mainImage).width(1400).height(840).fit("crop").url()
    : null;

  const badgeClass = isHiking
    ? "bg-sage/25 text-sage-dark border-sage-dark/20"
    : "bg-sand/70 text-ink/80 border-ink/15";

  const accentLineClass = isHiking ? "bg-sage-dark/60" : "bg-ink/35";

  return (
    <motion.header
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: easeEditorial }}
      className="w-full max-w-7xl mx-auto"
    >
      <div className="mb-8">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-muted hover:text-ink transition-colors"
        >
          {backLabel}
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className={`h-px w-8 ${accentLineClass}`} />

        {countryLabel && (
          <span
            className={`px-3 py-1 text-[10px] uppercase tracking-[0.22em] border font-medium ${badgeClass}`}
          >
            {countryLabel}
          </span>
        )}

        {placeLabel && (
          <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
            {countryLabel ? `· ${placeLabel}` : placeLabel}
          </span>
        )}
      </div>

      <h1 className="mt-4 font-editorial italic text-4xl sm:text-6xl lg:text-[64px] leading-[1.02] text-ink font-normal tracking-tight max-w-4xl">
        {post.title}
      </h1>

      {post.excerpt && (
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-ink/75 max-w-3xl">
          {post.excerpt}
        </p>
      )}

      {imageUrl && (
        <div className="mt-9 overflow-hidden bg-cream-dark border border-ink/8">
          <div className="relative aspect-video w-full">
            <Image
              src={imageUrl}
              alt={post.mainImage?.alt || post.title}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
          </div>
        </div>
      )}
    </motion.header>
  );
}