import { Suspense } from "react";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";
import { allPostsQuery } from "@/sanity/lib/queries";
import type { Post } from "@/types/sanity";
import { RouteDirectoryView } from "@/components/subpages/shared/RouteDirectoryView";

export const metadata: Metadata = {
  title: "City Walks",
  description:
    "Explore slow city walks, historic quarters, and scenic urban strolls—filterable by country with links to each full story.",
  alternates: {
    canonical: "/city-walks",
  },
  openGraph: {
    title: "City Walks | HikerHearts",
    description:
      "Slow city walks, historic quarters, and scenic urban strolls—filterable by country with links to each full story.",
    url: "/city-walks",
    siteName: "HikerHearts",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "City Walks | HikerHearts",
    description:
      "Slow city walks, historic quarters, and scenic urban strolls—filterable by country with links to each full story.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

interface CityWalksPageProps {
  searchParams: Promise<{ destination?: string }>;
}

async function getCityWalkPosts() {
  "use cache";
  cacheLife("minutes");
  cacheTag("city-walk-posts");

  const posts = await client.fetch<Post[]>(allPostsQuery);
  return (posts ?? []).filter((post) => post.category === "city-walks");
}

async function CityWalksPageContent({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string }>;
}) {
  const [{ destination }, posts] = await Promise.all([
    searchParams,
    getCityWalkPosts(),
  ]);

  return (
    <RouteDirectoryView
      key={destination ?? "all"}
      variant="city-walks"
      posts={posts}
      eyebrow="Slow Streets & Architecture"
      title="City Walks"
      watermark="Streets"
      description="Quiet cobblestone lanes, historic quarters, and scenic neighborhoods—filter by country and open each full story."
      initialDestination={destination}
    />
  );
}

export default function CityWalksPage({ searchParams }: CityWalksPageProps) {
  return (
    <Suspense fallback={null}>
      <CityWalksPageContent searchParams={searchParams} />
    </Suspense>
  );
}