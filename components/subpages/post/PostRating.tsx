"use client";

import { motion } from "framer-motion";
import type { Post } from "@/types/sanity";

interface PostRatingProps {
  post: Post;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

function RatingDots({ value }: { value: number }) {
  return (
    <div className="flex items-center justify-center gap-1.5" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((step) => (
        <span
          key={step}
          className={`h-2 w-2 rounded-full transition-colors ${
            step <= value ? "bg-sage-dark" : "bg-ink/12"
          }`}
        />
      ))}
    </div>
  );
}

export function PostRating({ post }: PostRatingProps) {
  const rating = post.fieldRating;
  if (!rating) return null;

  const items = [
    { label: "Views", value: rating.views },
    { label: "Calmness", value: rating.crowd },
    { label: "Condition", value: rating.condition },
    { label: "Overall Feel", value: rating.overall },
  ].filter((item): item is { label: string; value: number } => typeof item.value === "number");

  if (items.length === 0 && !rating.note) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, ease: easeEditorial }}
      aria-label="Field impressions and rating"
      className="w-full max-w-5xl mx-auto mt-14 mb-4 py-8 border-y border-ink/10"
    >
      <p className="text-center text-[10px] uppercase tracking-[0.24em] text-muted mb-7">
        Field Impressions
      </p>

      {items.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-4 text-center">
          {items.map((item) => (
            <div key={item.label} className="space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-ink/65">
                {item.label}
              </p>
              <RatingDots value={item.value} />
              <p className="font-editorial text-sm text-ink/80">
                {item.value} / 5
              </p>
            </div>
          ))}
        </div>
      )}

      {rating.note && (
        <p className="mt-7 text-center font-editorial italic text-base sm:text-lg text-ink/75 max-w-2xl mx-auto">
          “{rating.note}”
        </p>
      )}
    </motion.section>
  );
}