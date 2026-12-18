import { Suspense } from "react";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";
import { allPostsQuery } from "@/sanity/lib/queries";
import type { Post } from "@/types/sanity";
import { RouteDirectoryView } from "@/components/subpages/shared/RouteDirectoryView";

export const metadata: Metadata = {
  title: "Hiking",
  description:
    "Browse hiking trails, alpine switchbacks, and coastal ridge walks—filterable by country with links to each full trail story.",
  alternates: {
    canonical: "/hiking",
  },
  openGraph: {
    title: "Hiking | HikerHearts",
    description:
      "Hiking trails, alpine switchbacks, and coastal ridge walks—filterable by country with links to each full trail story.",
    url: "/hiking",
    siteName: "HikerHearts",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hiking | HikerHearts",
    description:
      "Hiking trails, alpine switchbacks, and coastal ridge walks—filterable by country with links to each full trail story.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

interface HikingPageProps {
  searchParams: Promise<{ destination?: string }>;
}

async function getHikingPosts() {
  "use cache";
  cacheLife("minutes");
  cacheTag("hiking-posts");

  const posts = await client.fetch<Post[]>(allPostsQuery);
  return (posts ?? []).filter((post) => post.category === "hiking");
}

async function HikingPageContent({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string }>;
}) {
  const [{ destination }, posts] = await Promise.all([
    searchParams,
    getHikingPosts(),
  ]);

  return (
    <RouteDirectoryView
      key={destination ?? "all"}
      variant="hiking"
      posts={posts}
      eyebrow="Mountain Paths & Ridges"
      title="Hiking"
      watermark="Trails"
      description="Alpine switchbacks, coastal ridge walks, and unhurried days on foot—filter by country and open each full story."
      initialDestination={destination}
    />
  );
}

export default function HikingPage({ searchParams }: HikingPageProps) {
  return (
    <Suspense fallback={null}>
      <HikingPageContent searchParams={searchParams} />
    </Suspense>
  );
}