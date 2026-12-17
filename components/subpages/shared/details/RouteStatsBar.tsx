"use client";

import { motion } from "framer-motion";
import type { Post } from "@/types/sanity";
import type { RouteCardVariant } from "../RouteGuideCard";

interface RouteStatsBarProps {
  post: Post;
  variant: RouteCardVariant;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

const STAT_ORDER = ["distance", "elevation", "duration", "difficulty"] as const;

const LABEL_MAP: Record<string, string> = {
  distance: "Distance",
  elevation: "Elevation Gain",
  duration: "Duration",
  difficulty: "Difficulty",
};

function formatStatLabel(key: string): string {
  if (LABEL_MAP[key]) return LABEL_MAP[key];
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]+/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase())
    .trim();
}

export function RouteStatsBar({ post, variant }: RouteStatsBarProps) {
  const stats = post.trailStats as Record<string, unknown> | undefined | null;

  if (!stats || typeof stats !== "object") {
    return null;
  }

  const entries = STAT_ORDER.flatMap((key) => {
    const value = stats[key];
    if (value === null || value === undefined) return [];
    if (typeof value === "string" && value.trim() === "") return [];
    if (typeof value !== "string" && typeof value !== "number") return [];
    return [[key, value] as const];
  });

  if (entries.length === 0) {
    return null;
  }

  const isHiking = variant === "hiking";
  const borderClass = isHiking ? "border-sage-dark/20" : "border-ink/12";
  const labelClass = isHiking ? "text-sage-dark/90" : "text-muted";

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.1, ease: easeEditorial }}
      aria-label="Route statistics"
      className={`w-full max-w-7xl mx-auto mt-8 border-y py-6 ${borderClass}`}
    >
      <dl
        className={`grid grid-cols-2 gap-x-8 gap-y-5 ${
          entries.length >= 4
            ? "sm:grid-cols-4"
            : entries.length === 3
              ? "sm:grid-cols-3"
              : "sm:grid-cols-2"
        }`}
      >
        {entries.map(([key, value]) => (
          <div key={key} className="flex flex-col">
            <dt
              className={`text-[10px] uppercase tracking-[0.22em] font-medium ${labelClass}`}
            >
              {formatStatLabel(key)}
            </dt>
            <dd className="mt-1.5 font-editorial text-2xl sm:text-[26px] leading-tight text-ink">
              {String(value)}
            </dd>
          </div>
        ))}
      </dl>
    </motion.section>
  );
}