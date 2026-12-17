"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Post } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";

interface PostDetailHeroProps {
  post: Post;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

function formatPostDate(dateString?: string): string | null {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function PostDetailHero({ post }: PostDetailHeroProps) {
  const isHiking = post.category === "hiking";
  const categoryLabel = isHiking ? "Hiking" : "City Walks";
  const categoryHref = isHiking ? "/hiking" : "/city-walks";

  const locationParts = [
    post.destination?.country,
    post.destination?.title,
  ].filter(Boolean);

  const formattedDate = formatPostDate(post.publishedAt);

  const imageUrl = post.mainImage?.asset
    ? urlFor(post.mainImage).width(1600).height(900).fit("crop").url()
    : null;

  return (
    <motion.header
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: easeEditorial }}
      className="w-full max-w-7xl mx-auto"
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-muted hover:text-ink transition-colors"
        >
          ← Back to Journal
        </Link>

        <Link
          href={categoryHref}
          className="text-[10px] uppercase tracking-[0.22em] text-muted hover:text-ink transition-colors"
        >
          View in {categoryLabel} →
        </Link>
      </div>

      {imageUrl && (
        <div className="overflow-hidden bg-cream-dark border border-ink/8">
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

      <div className="mt-10 max-w-4xl mx-auto text-center">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.22em] text-muted">
          <span className="text-sage-dark font-medium">{categoryLabel}</span>
          {locationParts.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>{locationParts.join(" · ")}</span>
            </>
          )}
          {formattedDate && (
            <>
              <span aria-hidden="true">·</span>
              <span>{formattedDate}</span>
            </>
          )}
        </div>

        <h1 className="mt-4 font-editorial italic text-4xl sm:text-5xl lg:text-[60px] leading-[1.05] text-ink font-normal tracking-tight">
          {post.title}
        </h1>

        {post.excerpt && (
          <p className="mt-6 font-editorial italic text-lg sm:text-xl leading-relaxed text-ink/75 max-w-3xl mx-auto">
            {post.excerpt}
          </p>
        )}

        <div className="mt-8 mx-auto h-px w-20 bg-ink/12" />
      </div>
    </motion.header>
  );
}