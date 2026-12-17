import { Suspense } from "react";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";
import { aboutPageQuery } from "@/sanity/lib/queries";
import type { AboutPage } from "@/types/sanity";
import { AboutPageView } from "@/components/subpages/about/AboutPageView";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Tibor and Zsófi behind HikerHearts — personal trail notes, slow city walks, and travel stories from southern Germany to Madeira and beyond.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | HikerHearts",
    description:
      "Meet Tibor and Zsófi behind HikerHearts — personal trail notes, slow city walks, and travel stories.",
    url: "/about",
    siteName: "HikerHearts",
    type: "website",
  },
};

async function getAboutPage(): Promise<AboutPage | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("about-page");

  return client.fetch<AboutPage | null>(aboutPageQuery);
}

async function AboutPageContent() {
  const data = await getAboutPage();

  if (!data) {
    return (
      <div className="w-full max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="font-editorial italic text-4xl text-ink">
          About HikerHearts
        </h1>
        <p className="mt-4 text-ink/70">
          About page content is currently being prepared in Sanity Studio.
        </p>
      </div>
    );
  }

  return <AboutPageView data={data} />;
}

export default function AboutPageRoute() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 pt-14 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 aspect-[5/4] bg-cream-dark animate-pulse rounded-3xl" />
            <div className="lg:col-span-6 space-y-4 pt-8">
              <div className="h-4 w-32 bg-ink/8 animate-pulse" />
              <div className="h-12 w-3/4 bg-ink/8 animate-pulse" />
              <div className="h-5 w-full bg-ink/8 animate-pulse" />
              <div className="h-5 w-5/6 bg-ink/8 animate-pulse" />
            </div>
          </div>
        </div>
      }
    >
      <AboutPageContent />
    </Suspense>
  );
}