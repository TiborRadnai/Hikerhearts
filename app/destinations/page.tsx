import { Suspense } from "react";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";
import type { DestinationPin } from "@/types/sanity";
import { mapDestinationsQuery } from "@/sanity/queries/destinations";
import { DestinationsPageView } from "@/components/subpages/destinations/DestinationsPageView";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore HikerHearts destinations on an interactive world atlas — quiet ridges, coastal trails, and slow city walks from southern Germany to Madeira and beyond.",
  alternates: {
    canonical: "/destinations",
  },
  openGraph: {
    title: "Destinations | HikerHearts",
    description:
      "Explore HikerHearts destinations on an interactive world atlas — stories, routes, and galleries mapped by place.",
    url: "/destinations",
    siteName: "HikerHearts",
    type: "website",
  },
};

interface MapDestinationRow {
  id: string;
  name: string;
  slug: string;
  country?: string;
  regionLabel?: string;
  summary?: string;
  coordinates?: [number, number] | null;
  image?: string | null;
  storiesCount?: number;
  hikesCount?: number;
  cityWalksCount?: number;
}

function toDestinationPins(rows: MapDestinationRow[]): DestinationPin[] {
  return rows
    .filter(
      (row): row is MapDestinationRow & { coordinates: [number, number] } =>
        Array.isArray(row.coordinates) &&
        row.coordinates.length === 2 &&
        typeof row.coordinates[0] === "number" &&
        typeof row.coordinates[1] === "number" &&
        Number.isFinite(row.coordinates[0]) &&
        Number.isFinite(row.coordinates[1])
    )
    .map((row) => ({
      id: row.id,
      name: row.name,
      country: row.country ?? "",
      regionLabel: row.regionLabel ?? row.country ?? "Destination",
      coordinates: row.coordinates,
      summary: row.summary ?? "",
      storiesCount: row.storiesCount ?? 0,
      hikesCount: row.hikesCount ?? 0,
      cityWalksCount: row.cityWalksCount ?? 0,
      image: row.image ?? undefined,
      links: {
        journal: `/journal?destination=${encodeURIComponent(row.slug)}`,
        hikes: `/hiking?destination=${encodeURIComponent(row.slug)}`,
        cityWalks: `/city-walks?destination=${encodeURIComponent(row.slug)}`,
      },
    }));
}

async function getDestinationPins(): Promise<DestinationPin[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("destinations-page");

  const rows = await client.fetch<MapDestinationRow[]>(mapDestinationsQuery);
  return toDestinationPins(rows ?? []);
}

async function DestinationsPageContent() {
  const destinations = await getDestinationPins();

  if (destinations.length === 0) {
    return (
      <div className="w-full max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="font-editorial italic text-4xl text-ink">
          Destinations
        </h1>
        <p className="mt-4 text-ink/70">
          Map coordinates are currently being prepared in Sanity Studio.
        </p>
      </div>
    );
  }

  return <DestinationsPageView destinations={destinations} />;
}

export default function DestinationsPageRoute() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 pt-10 pb-20">
          <div className="h-44 w-full bg-cream-dark animate-pulse mb-10 lg:mb-14" />
          <div className="space-y-6">
            <div className="h-10 w-full bg-cream-dark animate-pulse" />
            <div className="aspect-video w-full bg-cream-dark animate-pulse" />
          </div>
        </div>
      }
    >
      <DestinationsPageContent />
    </Suspense>
  );
}