import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";
import { allPostsQuery } from "@/sanity/lib/queries";
import type { Post } from "@/types/sanity";
import { PostArticleView } from "@/components/subpages/post/PostArticleView";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

async function getAllJournalPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("journal-posts");

  const posts = await client.fetch<Post[]>(allPostsQuery);
  return posts ?? [];
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const posts = await getAllJournalPosts();
  const post = posts.find((item) => item.slug === slug) ?? null;

  if (!post) {
    return {
      title: "Journal Entry Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description =
    post.excerpt ||
    `Read ${post.title} on the HikerHearts travel and trail journal.`;

  return {
    title: post.title,
    description,
    alternates: {
      canonical: `/posts/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | HikerHearts`,
      description,
      url: `/posts/${post.slug}`,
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

async function PostPageContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = await getAllJournalPosts();

  const currentIndex = posts.findIndex((item) => item.slug === slug);
  if (currentIndex === -1) {
    notFound();
  }

  const post = posts[currentIndex];
  const prevPost = currentIndex > 0 ? posts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;

  return (
    <PostArticleView post={post} prevPost={prevPost} nextPost={nextPost} />
  );
}

export default function PostPage({ params }: PostPageProps) {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 pt-14 pb-24">
          <div className="h-6 w-40 bg-ink/8 animate-pulse mb-8" />
          <div className="aspect-16/9 w-full bg-cream-dark animate-pulse mb-10" />
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="h-10 w-3/4 mx-auto bg-ink/8 animate-pulse" />
            <div className="h-5 w-full bg-ink/8 animate-pulse" />
            <div className="h-5 w-5/6 bg-ink/8 animate-pulse" />
          </div>
        </div>
      }
    >
      <PostPageContent params={params} />
    </Suspense>
  );
}