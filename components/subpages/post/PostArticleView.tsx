"use client";

import { MotionConfig } from "framer-motion";
import type { Post } from "@/types/sanity";
import { PostDetailHero } from "./PostDetailHero";
import { PostBody } from "./PostBody";
import { RouteGallery } from "../shared/details/RouteGallery";
import { PostPrevNext } from "./PostPrevNext";
import { PostRating } from "./PostRating";

interface PostArticleViewProps {
  post: Post;
  prevPost?: Post | null;
  nextPost?: Post | null;
}

export function PostArticleView({
  post,
  prevPost,
  nextPost,
}: PostArticleViewProps) {
  const variant = post.category === "hiking" ? "hiking" : "city-walks";

  return (
    <MotionConfig reducedMotion="user">
      <article className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 pt-10 pb-24">
        <PostDetailHero post={post} />
        <PostBody post={post} />
        <PostRating post={post} />
        <RouteGallery post={post} variant={variant} />
        <PostPrevNext prevPost={prevPost} nextPost={nextPost} />
      </article>
    </MotionConfig>
  );
}