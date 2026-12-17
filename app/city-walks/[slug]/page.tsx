import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";
import { allPostsQuery } from "@/sanity/lib/queries";
import type { Post } from "@/types/sanity";
import { RouteDetailView } from "@/components/subpages/shared/details/RouteDetailView";

interface CityWalkDetailPageProps {
  params: Promise<{ slug: string }>;
}

async function getCityWalkPostBySlug(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("city-walk-posts");

  const posts = await client.fetch<Post[]>(allPostsQuery);
  return (
    (posts ?? []).find(
      (post) => post.slug === slug && post.category === "city-walks"
    ) ?? null
  );
}

export async function generateMetadata({
  params,
}: CityWalkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getCityWalkPostBySlug(slug);

  if (!post) {
    return {
      title: "City Walk Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description =
    post.excerpt ||
    `City walk overview and neighborhood guide for ${post.title} on HikerHearts.`;

  return {
    title: post.title,
    description,
    alternates: {
      canonical: `/city-walks/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | HikerHearts`,
      description,
      url: `/city-walks/${post.slug}`,
      siteName: "HikerHearts",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | HikerHearts`,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

async function CityWalkDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getCityWalkPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return <RouteDetailView post={post} variant="city-walks" />;
}

export default function CityWalkDetailPage({
  params,
}: CityWalkDetailPageProps) {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 pt-14 pb-24">
          <div className="h-6 w-40 bg-ink/8 animate-pulse mb-8" />
          <div className="h-14 w-3/4 bg-ink/8 animate-pulse mb-6" />
          <div className="aspect-video w-full bg-cream-dark animate-pulse" />
        </div>
      }
    >
      <CityWalkDetailContent params={params} />
    </Suspense>
  );
}