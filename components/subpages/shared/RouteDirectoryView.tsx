"use client";

import { useMemo, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import type { Post } from "@/types/sanity";
import { JournalHeader } from "@/components/subpages/journal/JournalHeader";
import {
  CountryFilterBar,
  PaginationControls,
} from "./CountryPaginationBar";
import { RouteGuideCard, type RouteCardVariant } from "./RouteGuideCard";
import { RouteHeroBackdrop } from "./RouteHeroBackdrop";

const ITEMS_PER_PAGE = 10;

interface RouteDirectoryViewProps {
  variant: RouteCardVariant;
  posts: Post[];
  eyebrow: string;
  title: string;
  watermark: string;
  description: string;
  initialDestination?: string;
}

const variantTheme: Record<
  RouteCardVariant,
  {
    headerAccent: "sage" | "sand";
    accentSelectFocus: string;
    activePageClass: string;
    emptyTitle: string;
    emptyDescription: string;
  }
> = {
  hiking: {
    headerAccent: "sage",
    accentSelectFocus: "focus:border-sage-dark",
    activePageClass: "bg-sage-dark text-cream border-sage-dark",
    emptyTitle: "No hiking routes yet",
    emptyDescription:
      "New mountain trails and ridge walks will appear here as soon as they are published.",
  },
  "city-walks": {
    headerAccent: "sand",
    accentSelectFocus: "focus:border-ink",
    activePageClass: "bg-ink text-cream border-ink",
    emptyTitle: "No city walks yet",
    emptyDescription:
      "New urban strolls and neighborhood routes will appear here as soon as they are published.",
  },
};

function normalizeKey(value: string) {
  return value.trim().toLowerCase();
}

export function RouteDirectoryView({
  variant,
  posts,
  eyebrow,
  title,
  watermark,
  description,
  initialDestination,
}: RouteDirectoryViewProps) {
  const theme = variantTheme[variant];

  // Országok dinamikus kigyűjtése a meglévő bejegyzésekből
  const countries = useMemo(() => {
    const uniqueCountries = new Set<string>();
    posts.forEach((post) => {
      const country = post.destination?.country?.trim();
      if (country) {
        uniqueCountries.add(country);
      }
    });
    return [
      "All",
      ...Array.from(uniqueCountries).sort((a, b) => a.localeCompare(b)),
    ];
  }, [posts]);

  const initialMatch = useMemo(() => {
    if (!initialDestination) {
      return { country: "All", destinationSlugOrTitle: null as string | null };
    }
    const target = normalizeKey(initialDestination);

    const matchedCountry = countries.find(
      (c) => c !== "All" && normalizeKey(c) === target
    );
    if (matchedCountry) {
      return { country: matchedCountry, destinationSlugOrTitle: null };
    }

    return { country: "All", destinationSlugOrTitle: target };
  }, [countries, initialDestination]);

  const [selectedCountry, setSelectedCountry] = useState<string>(
    initialMatch.country
  );
  const [destinationFilter, setDestinationFilter] = useState<string | null>(
    initialMatch.destinationSlugOrTitle
  );
  const [currentPage, setCurrentPage] = useState<number>(1);
  const listTopRef = useRef<HTMLDivElement>(null);

  // Szűrés desztinációra (ha URL-ből jött) vagy országra
  const filteredPosts = useMemo(() => {
    if (destinationFilter) {
      return posts.filter((post) => {
        const slugMatch =
          post.destination?.slug &&
          normalizeKey(post.destination.slug) === destinationFilter;
        const titleMatch =
          post.destination?.title &&
          normalizeKey(post.destination.title) === destinationFilter;
        return Boolean(slugMatch || titleMatch);
      });
    }
    if (selectedCountry === "All") return posts;
    return posts.filter(
      (post) => post.destination?.country?.trim() === selectedCountry
    );
  }, [posts, selectedCountry, destinationFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / ITEMS_PER_PAGE)
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);

  // Aktuális oldal 10 eleme
  const paginatedPosts = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredPosts, safeCurrentPage]);

  const handleCountryChange = (country: string) => {
    setDestinationFilter(null);
    setSelectedCountry(country);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    const clamped = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(clamped);
    listTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const hasActiveFilter = selectedCountry !== "All" || Boolean(destinationFilter);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-full overflow-x-clip px-6 sm:px-10 lg:px-16 xl:px-24 pt-10 pb-24">
        <RouteHeroBackdrop variant={variant} />
        <JournalHeader
          eyebrow={eyebrow}
          title={title}
          watermark={watermark}
          description={description}
          accent={theme.headerAccent}
        />

        <div ref={listTopRef} className="scroll-mt-6">
          <CountryFilterBar
            countries={countries}
            selectedCountry={selectedCountry}
            onCountryChange={handleCountryChange}
            totalItems={filteredPosts.length}
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            accentSelectFocus={theme.accentSelectFocus}
          />
        </div>

        <section className="relative w-full max-w-7xl mx-auto mt-6">
          <div className="pointer-events-none absolute inset-0 -z-10 flex flex-col justify-between py-6" />

          {paginatedPosts.length === 0 ? (
            <div className="border border-ink/10 bg-sand/30 px-8 py-16 text-center mt-8">
              <p className="font-editorial italic text-3xl text-ink">
                {theme.emptyTitle}
              </p>
              <p className="mt-2 text-sm text-muted">{theme.emptyDescription}</p>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={() => handleCountryChange("All")}
                  className="mt-6 px-5 py-2 text-[10px] uppercase tracking-[0.22em] border border-ink/20 bg-cream text-ink hover:border-ink transition-colors cursor-pointer"
                >
                  Reset Country Filter
                </button>
              )}
            </div>
          ) : (
            <div className="relative z-10">
              {paginatedPosts.map((post, index) => (
                <RouteGuideCard
                  key={post._id}
                  post={post}
                  variant={variant}
                  index={index}
                />
              ))}
            </div>
          )}
        </section>

        <PaginationControls
          currentPage={safeCurrentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          activePageClass={theme.activePageClass}
        />
      </div>
    </MotionConfig>
  );
}