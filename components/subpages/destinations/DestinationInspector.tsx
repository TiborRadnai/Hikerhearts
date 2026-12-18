"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import type { DestinationPin } from "@/types/sanity";

interface DestinationInspectorProps {
  destination: DestinationPin;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function DestinationInspector({
  destination,
}: DestinationInspectorProps) {
  return (
    <aside className="lg:col-span-4 lg:border-l lg:border-ink/12 lg:pl-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={destination.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: easeEditorial }}
        >
          <p className="text-[10px] uppercase tracking-[0.26em] text-muted">
            {destination.regionLabel} · {destination.country}
          </p>

          <h2 className="mt-2 font-editorial italic text-3xl sm:text-4xl leading-[1.08] text-ink font-normal">
            {destination.name}
          </h2>

          <p className="mt-4 font-editorial italic text-base leading-[1.7] text-ink/75">
            {destination.summary}
          </p>

          <div className="mt-6 pt-5 border-t border-dashed border-ink/15 flex items-center gap-6 text-[10px] uppercase tracking-[0.22em] text-muted">
            <span>{String(destination.storiesCount).padStart(2, "0")} Stories</span>
            <span>{String(destination.hikesCount).padStart(2, "0")} Hikes</span>
            <span>{String(destination.cityWalksCount).padStart(2, "0")} City Walks</span>
          </div>

          <div className="mt-7 flex flex-col gap-2.5">
            {destination.links.journal && (
              <Link
                href={destination.links.journal}
                className="flex items-center justify-between border-b border-ink/15 py-2.5 text-[11px] uppercase tracking-[0.22em] text-ink hover:text-sage-dark hover:border-sage-dark transition-colors"
              >
                <span>Read Journal Stories</span>
                <span>→</span>
              </Link>
            )}
            {destination.links.hikes && (
              <Link
                href={destination.links.hikes}
                className="flex items-center justify-between border-b border-ink/15 py-2.5 text-[11px] uppercase tracking-[0.22em] text-ink hover:text-sage-dark hover:border-sage-dark transition-colors"
              >
                <span>Explore Hiking Trails</span>
                <span>→</span>
              </Link>
            )}
            {destination.links.cityWalks && destination.cityWalksCount > 0 && (
              <Link
                href={destination.links.cityWalks}
                className="group flex items-center justify-between border-b border-ink/12 py-3 text-[11px] uppercase tracking-[0.22em] text-ink hover:text-sage-dark transition-colors"
              >
                <span>Explore City Walks</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            )}
            {destination.links.gallery && (
              <Link
                href={destination.links.gallery}
                className="flex items-center justify-between border-b border-ink/15 py-2.5 text-[11px] uppercase tracking-[0.22em] text-ink hover:text-sage-dark hover:border-sage-dark transition-colors"
              >
                <span>Open Gallery</span>
                <span>→</span>
              </Link>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </aside>
  );
}