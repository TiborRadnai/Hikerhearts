"use client";

import { MotionConfig } from "framer-motion";
import type { DestinationPin } from "@/types/sanity";
import { DestinationsHeader } from "./DestinationsHeader";
import { DestinationsWorldMap } from "./DestinationsWorldMap";
import { DestinationsHeroBackdrop } from "./DestinationsHeroBackdrop";

interface DestinationsPageViewProps {
  destinations: DestinationPin[];
}

export function DestinationsPageView({
  destinations,
}: DestinationsPageViewProps) {
  return (
    <MotionConfig reducedMotion="user">
    <div className="relative w-full px-6 sm:px-10 lg:px-16 xl:px-24 pt-10 pb-24">
      <DestinationsHeroBackdrop />
      <DestinationsHeader />
      <div className="mt-10 lg:mt-14">
        <DestinationsWorldMap destinations={destinations} />
      </div>
    </div>
    </MotionConfig>
  );
}