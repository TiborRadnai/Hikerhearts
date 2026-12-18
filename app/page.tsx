import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";
import {
  allPostsQuery,
  latestTripQuery,
  siteSettingsQuery,
} from "@/sanity/lib/queries";
import type { Post, SiteSettings } from "@/types/sanity";
import { EditorialHero } from "@/components/home/EditorialHero";
import { RoadNotesSection } from "@/components/home/RoadNotesSection";
import { LatestTripBanner } from "@/components/home/LatestTripBanner";
import { TravelEpisodesGrid } from "@/components/home/TravelEpisodesGrid";
import { TravelGallerySection } from "@/components/home/TravelGallerySection";
import { InstagramRebirthSection } from "@/components/home/InstagramRebirthSection";

async function getHomeData() {
  "use cache";
  cacheLife("minutes");
  cacheTag("home-data");

  return Promise.all([
    client.fetch<SiteSettings | null>(siteSettingsQuery),
    client.fetch<Post[]>(allPostsQuery),
    client.fetch<Post | null>(latestTripQuery),
  ]);
}

export default async function HomePage() {
  const [settings, posts, latestTrip] = await getHomeData();

  const safePosts = posts ?? [];

  return (
    <div className="relative overflow-hidden">
      <EditorialHero settings={settings} fallbackPost={safePosts[0]} />
      <RoadNotesSection posts={safePosts} />
      <LatestTripBanner trip={latestTrip} fallbackPost={safePosts[0]} />
      <TravelEpisodesGrid posts={safePosts} />
      <TravelGallerySection
        posts={safePosts}
        galleryStrip={settings?.galleryStrip}
      />
      <InstagramRebirthSection
        instagramUrl={settings?.instagramUrl ?? undefined}
        followersCount={settings?.instagramFollowers ?? undefined}
        postsCount={settings?.instagramPosts ?? undefined}
      />
    </div>
  );
}