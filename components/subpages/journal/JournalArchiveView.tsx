"use client";

import { useMemo, useRef, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import type { Post } from "@/types/sanity";
import { JournalHeader } from "./JournalHeader";
import { JournalFilters, type CategoryFilter } from "./JournalFilters";
import { JournalPostCard } from "./JournalPostCard";

interface JournalArchiveViewProps {
  posts: Post[];
  initialDestination?: string;
}

function normalizeDestinationKey(value: string) {
  return value.trim().toLowerCase();
}

export function JournalArchiveView({
  posts,
  initialDestination,
}: JournalArchiveViewProps) {
  const destinations = useMemo(() => {
    const unique = new Set<string>();
    posts.forEach((post) => {
      if (post.destination?.title) {
        unique.add(post.destination.title);
      }
    });
    return ["All", ...Array.from(unique).sort()];
  }, [posts]);

  const matchedInitialDestination = useMemo(() => {
    if (!initialDestination) return "All";
    const target = normalizeDestinationKey(initialDestination);

    const byTitle = destinations.find(
      (d) => d !== "All" && normalizeDestinationKey(d) === target
    );
    if (byTitle) return byTitle;

    const bySlug = posts.find(
      (post) =>
        post.destination?.slug &&
        normalizeDestinationKey(post.destination.slug) === target
    )?.destination?.title;

    return bySlug ?? "All";
  }, [destinations, initialDestination, posts]);

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [activeDestination, setActiveDestination] = useState<string>(
    matchedInitialDestination
  );
  const timelineRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const categoryMatch =
        activeCategory === "all" || post.category === activeCategory;
      const destinationMatch =
        activeDestination === "All" ||
        post.destination?.title === activeDestination;
      return categoryMatch && destinationMatch;
    });
  }, [posts, activeCategory, activeDestination]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-full overflow-x-clip px-6 sm:px-10 lg:px-16 xl:px-24 pt-10 pb-24">
        <JournalHeader
          eyebrow="Complete Field Archive"
          title="The Journal"
          watermark="Stories"
          description="Every trail log, slow city walk, and unhurried travel note in one place—filterable by category or destination."
          accent="default"
        />

        <JournalFilters
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          destinations={destinations}
          activeDestination={activeDestination}
          onDestinationChange={setActiveDestination}
          totalCount={filteredPosts.length}
        />

        <section
          ref={timelineRef}
          className="relative w-full max-w-7xl mx-auto mt-14 sm:mt-16"
        >
          {filteredPosts.length === 0 ? (
            <div className="border border-ink/10 bg-sand/30 px-8 py-16 text-center">
              <p className="font-editorial italic text-3xl text-ink">
                No matching stories
              </p>
              <p className="mt-2 text-sm text-muted">
                Try switching the category or destination filter above.
              </p>
              {(activeCategory !== "all" || activeDestination !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("all");
                    setActiveDestination("All");
                  }}
                  className="mt-6 px-5 py-2 text-[10px] uppercase tracking-[0.22em] border border-ink/20 bg-cream text-ink hover:border-ink transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>
          ) : (
            <div className="relative space-y-20 sm:space-y-24">
              {/* Háttér vezetősín (halvány, csak asztali nézetben) */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-ink/8 pointer-events-none"
              />

              {/* Görgetésre rajzolódó zsályazöld vonal */}
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScaleY }}
                className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-sage-dark/55 origin-top pointer-events-none"
              />

              {filteredPosts.map((post, index) => (
                <JournalPostCard
                  key={post._id}
                  post={post}
                  isReversed={index % 2 === 1}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </MotionConfig>
  );
}