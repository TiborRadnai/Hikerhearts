import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";
import { allPostsQuery } from "@/sanity/lib/queries";
import type { Post } from "@/types/sanity";
import { RouteDetailView } from "@/components/subpages/shared/details/RouteDetailView";

interface HikingDetailPageProps {
  params: Promise<{ slug: string }>;
}

async function getHikingPostBySlug(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("hiking-posts");

  const posts = await client.fetch<Post[]>(allPostsQuery);
  return (
    (posts ?? []).find(
      (post) => post.slug === slug && post.category === "hiking"
    ) ?? null
  );
}

export async function generateMetadata({
  params,
}: HikingDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getHikingPostBySlug(slug);

  if (!post) {
    return {
      title: "Hiking Route Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description =
    post.excerpt ||
    `Trail guide and route overview for ${post.title} on HikerHearts.`;

  return {
    title: post.title,
    description,
    alternates: {
      canonical: `/hiking/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | HikerHearts`,
      description,
      url: `/hiking/${post.slug}`,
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

async function HikingDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getHikingPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return <RouteDetailView post={post} variant="hiking" />;
}

export default function HikingDetailPage({ params }: HikingDetailPageProps) {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 pt-14 pb-24">
          <div className="h-6 w-40 bg-ink/8 animate-pulse mb-8" />
          <div className="h-14 w-3/4 bg-ink/8 animate-pulse mb-6" />
          <div className="video-16/9 w-full bg-cream-dark animate-pulse" />
        </div>
      }
    >
      <HikingDetailContent params={params} />
    </Suspense>
  );
}