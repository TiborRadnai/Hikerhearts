"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Post } from "@/types/sanity";

interface PostPrevNextProps {
  prevPost?: Post | null;
  nextPost?: Post | null;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function PostPrevNext({ prevPost, nextPost }: PostPrevNextProps) {
  if (!prevPost && !nextPost) {
    return null;
  }

  return (
    <motion.nav
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, ease: easeEditorial }}
      aria-label="Previous and next journal posts"
      className="w-full max-w-4xl mx-auto mt-16 pt-8 border-t border-ink/12 grid grid-cols-1 sm:grid-cols-2 gap-8"
    >
      <div>
        {prevPost ? (
          <Link
            href={`/posts/${prevPost.slug}`}
            className="group block text-left"
          >
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-muted group-hover:text-ink transition-colors">
              <span aria-hidden="true">←</span>
              <span>Previous</span>
            </span>
            <p className="mt-2 font-editorial italic text-xl sm:text-2xl text-ink group-hover:text-sage-dark transition-colors leading-snug line-clamp-2">
              {prevPost.title}
            </p>
          </Link>
        ) : (
          <div aria-hidden="true" />
        )}
      </div>

      <div className="sm:text-right">
        {nextPost ? (
          <Link
            href={`/posts/${nextPost.slug}`}
            className="group block sm:ml-auto"
          >
            <span className="inline-flex items-center sm:justify-end gap-1.5 text-[10px] uppercase tracking-[0.22em] text-muted group-hover:text-ink transition-colors">
              <span>Next</span>
              <span aria-hidden="true">→</span>
            </span>
            <p className="mt-2 font-editorial italic text-xl sm:text-2xl text-ink group-hover:text-sage-dark transition-colors leading-snug line-clamp-2">
              {nextPost.title}
            </p>
          </Link>
        ) : (
          <div aria-hidden="true" />
        )}
      </div>
    </motion.nav>
  );
}