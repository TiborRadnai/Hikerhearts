"use client";

import { MotionConfig } from "framer-motion";
import type { Post } from "@/types/sanity";
import type { RouteCardVariant } from "../RouteGuideCard";
import { RouteDetailHero } from "./RouteDetailHero";
import { RouteStatsBar } from "./RouteStatsBar";
import { RouteOverview } from "./RouteOverview";
import { RouteGallery } from "./RouteGallery";
import { RouteDetailBlogCta } from "./RouteDetailBlogCta";

interface RouteDetailViewProps {
  post: Post;
  variant: RouteCardVariant;
}

export function RouteDetailView({ post, variant }: RouteDetailViewProps) {
  return (
    <MotionConfig reducedMotion="user">
      <article className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 pt-10 pb-24">
        <RouteDetailHero post={post} variant={variant} />
        <RouteStatsBar post={post} variant={variant} />
        <RouteOverview post={post} variant={variant} />
        <RouteGallery post={post} variant={variant} />
        <RouteDetailBlogCta post={post} variant={variant} />
      </article>
    </MotionConfig>
  );
}