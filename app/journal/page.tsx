import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";
import { allPostsQuery } from "@/sanity/lib/queries";
import type { Post } from "@/types/sanity";
import { JournalArchiveView } from "@/components/subpages/journal/JournalArchiveView";

export const metadata: Metadata = {
  title: "The Journal",
  description:
    "Explore the HikerHearts travel blog and field journal—hiking trails, slow city walks, and unhurried travel stories in one filterable archive.",
  alternates: {
    canonical: "/journal",
  },
  openGraph: {
    title: "The Journal | HikerHearts",
    description:
      "Hiking trails, slow city walks, and unhurried travel stories in one filterable archive.",
    url: "/journal",
    siteName: "HikerHearts",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Journal | HikerHearts",
    description:
      "Hiking trails, slow city walks, and unhurried travel stories in one filterable archive.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

async function getAllJournalPosts() {
  "use cache";
  cacheLife("minutes");
  cacheTag("journal-posts");

  const posts = await client.fetch<Post[]>(allPostsQuery);
  return posts ?? [];
}

export default async function JournalPage() {
  const posts = await getAllJournalPosts();

  return <JournalArchiveView posts={posts} />;
}