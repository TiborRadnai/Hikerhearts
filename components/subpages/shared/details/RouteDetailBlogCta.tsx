"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Post } from "@/types/sanity";
import type { RouteCardVariant } from "../RouteGuideCard";

interface RouteDetailBlogCtaProps {
  post: Post;
  variant: RouteCardVariant;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function RouteDetailBlogCta({
  post,
  variant,
}: RouteDetailBlogCtaProps) {
  const isHiking = variant === "hiking";

  const countryLabel = post.destination?.country;
  const placeLabel = post.destination?.title;
  const locationDisplay = [countryLabel, placeLabel].filter(Boolean).join(" · ");

  const panelClass = isHiking
    ? "bg-sage/18 border-sage-dark/15"
    : "bg-sand/45 border-ink/10";

  const ctaHoverClass = isHiking
    ? "hover:bg-sage-dark"
    : "hover:bg-ink/85";

  const eyebrowAccentClass = isHiking
    ? "text-sage-dark"
    : "text-ink/70";

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, ease: easeEditorial }}
      className={`w-full max-w-7xl mx-auto mt-10 border p-7 sm:p-10 lg:p-12 ${panelClass}`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="max-w-3xl">
          <p
            className={`text-[10px] uppercase tracking-[0.24em] font-medium ${eyebrowAccentClass}`}
          >
            {locationDisplay || (isHiking ? "Trail Notes" : "Neighborhood Notes")}
          </p>

          <h2 className="mt-2.5 font-editorial italic text-3xl sm:text-4xl text-ink">
            {isHiking
              ? "Ready for the full trail story?"
              : "Want the full walk story?"}
          </h2>

          <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-ink/75">
            Read the full journal entry for the complete story, personal impressions,
            and all the details from this stop.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <Link
            href={`/posts/${post.slug}`}
            className={`px-6 py-3.5 bg-ink text-cream text-[10px] uppercase tracking-[0.22em] transition-colors ${ctaHoverClass}`}
          >
            Read Full Blog Post →
          </Link>

          {post.youtubeUrl && (
            <a
              href={post.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 border border-ink/20 bg-cream/80 text-ink text-[10px] uppercase tracking-[0.22em] hover:border-ink transition-colors"
            >
              Watch Video ↗
            </a>
          )}
        </div>
      </div>
    </motion.section>
  );
}