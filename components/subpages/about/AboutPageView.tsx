"use client";

import { MotionConfig } from "framer-motion";
import type { AboutPage } from "@/types/sanity";
import { AboutHeroCollage } from "./AboutHeroCollage";
import { AboutWhereToNext } from "./AboutWhereToNext";
import { AboutGallerySection } from "./AboutGallerySection";
import { AboutJourneyMoments } from "./AboutJourneyMoments";
import { AboutContactNote } from "./AboutContactNote";

interface AboutPageViewProps {
  data: AboutPage;
}

export function AboutPageView({ data }: AboutPageViewProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 pt-10 pb-20">
        <AboutHeroCollage data={data} />
        <AboutJourneyMoments data={data} />
        <AboutWhereToNext data={data} />
        <AboutGallerySection data={data} />
        <AboutContactNote />
      </div>
    </MotionConfig>
  );
}