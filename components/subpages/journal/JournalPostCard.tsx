"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Post } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";
import { estimateReadingMinutes, formatEditorialDate } from "@/lib/journalMeta";

interface JournalPostCardProps {
  post: Post;
  isReversed?: boolean;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function JournalPostCard({
  post,
  isReversed = false,
}: JournalPostCardProps) {
  const isHiking = post.category === "hiking";

  const imageUrl = post.mainImage?.asset
    ? urlFor(post.mainImage).width(1100).height(780).fit("crop").url()
    : null;

  const postWithMeta = post as Post & {
    publishedAt?: string;
    body?: unknown[];
    distance?: string;
    elevation?: string;
    duration?: string;
  };

  const formattedDate = formatEditorialDate(postWithMeta.publishedAt, "en-US");
  const readingMinutes = estimateReadingMinutes(postWithMeta.body);

  const stats = [
    postWithMeta.distance,
    postWithMeta.elevation,
    postWithMeta.duration,
  ].filter(Boolean);

  const matBg = isHiking ? "bg-sage/45" : "bg-blush/50";
  const badgeStyle = isHiking
    ? "bg-sage/35 text-ink border-sage-dark/20"
    : "bg-sand/65 text-ink border-ink/15";
  const accentLine = isHiking ? "bg-sage-dark/60" : "bg-ink/35";

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: "some" }}
      transition={{ duration: 0.75, ease: easeEditorial }}
      className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      {/* Fotó oldal */}
      <div
        className={`md:col-span-6 ${
          isReversed ? "md:order-2" : "md:order-1"
        }`}
      >
        <Link href={`/posts/${post.slug}`} className="group relative block">
          <div
            aria-hidden="true"
            className={`hidden sm:block absolute inset-0 translate-x-3 translate-y-3 ${matBg} transition-transform duration-500 ease-out group-hover:translate-x-4 group-hover:translate-y-4`}
          />
          <div className="relative aspect-4/3 w-full overflow-hidden bg-cream-dark">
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
          </div>
        </Link>
      </div>

      {/* Szöveg oldal */}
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
            className={`px-3 py-1 text-[10px] uppercase tracking-[0.22em] border ${badgeStyle}`}
          >
            {isHiking ? "Hiking" : "City Walk"}
          </span>

          {post.destination?.title && (
            <span className="text-[11px] uppercase tracking-[0.2em] text-muted">
              · {post.destination.title}
            </span>
          )}
        </div>

        <h2 className="mt-4 font-editorial text-3xl sm:text-4xl leading-[1.1] text-ink">
          <Link
            href={`/posts/${post.slug}`}
            className="hover:text-sage-dark transition-colors duration-300"
          >
            {post.title}
          </Link>
        </h2>

        {(formattedDate || readingMinutes) && (
          <div
            className={`mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-[0.2em] text-muted ${
              isReversed ? "md:justify-end" : "md:justify-start"
            }`}
          >
            {formattedDate && <span>{formattedDate}</span>}

            {formattedDate && readingMinutes && (
              <span aria-hidden="true">·</span>
            )}

            {readingMinutes && (
              <span className="inline-flex items-center gap-1.5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  className="w-3.5 h-3.5 text-muted/80 shrink-0"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                </svg>
                <span>{readingMinutes} min read</span>
              </span>
            )}
          </div>
        )}

        <div
          aria-hidden="true"
          className={`mt-4 h-px w-12 ${accentLine} ${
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
            className={`mt-5 flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.18em] text-ink/75 ${
              isReversed ? "md:justify-end" : "md:justify-start"
            }`}
          >
            {stats.map((item, idx) => (
              <span
                key={`${item}-${idx}`}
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
            Read Story
          </Link>

          {post.youtubeUrl && (
            <a
              href={post.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] uppercase tracking-[0.2em] text-ink border-b border-ink/30 pb-1 hover:border-ink transition-colors"
            >
              Watch Video ↗
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}