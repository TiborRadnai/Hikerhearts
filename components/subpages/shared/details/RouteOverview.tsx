"use client";

import { motion } from "framer-motion";
import type { Post } from "@/types/sanity";
import type { RouteCardVariant } from "../RouteGuideCard";

interface RouteOverviewProps {
  post: Post;
  variant: RouteCardVariant;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function RouteOverview({ post, variant }: RouteOverviewProps) {
  const overview = post.routeOverview?.trim();

  if (!overview) {
    return null;
  }

  const isHiking = variant === "hiking";
  const labelClass = isHiking ? "text-sage-dark/90" : "text-ink/60";
  const label = isHiking ? "About the Trail" : "About the Walk";

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, ease: easeEditorial }}
      className="w-full max-w-7xl mx-auto mt-10"
    >
      <div className="w-full">
        <p
          className={`text-[10px] uppercase tracking-[0.24em] font-medium ${labelClass}`}
        >
          {label}
        </p>

        <p className="mt-4 text-base sm:text-[17px] leading-[1.8] text-ink/80 whitespace-pre-line">
          {overview}
        </p>
      </div>
    </motion.section>
  );
}