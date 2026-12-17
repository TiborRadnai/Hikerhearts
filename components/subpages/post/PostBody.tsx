"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Post } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";

interface PostBodyProps {
  post: Post;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

interface SpanMarkDef {
  _key?: string;
  _type?: string;
  href?: string;
}

interface TextSpan {
  _key?: string;
  _type: "span";
  text?: string;
  marks?: string[];
}

interface PortableBlock {
  _key?: string;
  _type: string;
  style?: string;
  listItem?: "bullet" | "number";
  level?: number;
  children?: TextSpan[];
  markDefs?: SpanMarkDef[];
  asset?: unknown;
  alt?: string;
  caption?: string;
}

function renderSpans(
  children: TextSpan[] = [],
  markDefs: SpanMarkDef[] = []
): React.ReactNode {
  return children.map((child, idx) => {
    if (child._type !== "span") return null;

    let node: React.ReactNode = child.text ?? "";
    const marks = child.marks ?? [];

    for (const mark of marks) {
      if (mark === "strong") {
        node = <strong className="font-semibold text-ink">{node}</strong>;
      } else if (mark === "em") {
        node = <em className="italic">{node}</em>;
      } else if (mark === "underline") {
        node = (
          <span className="underline underline-offset-4 decoration-ink/35">
            {node}
          </span>
        );
      } else if (mark === "code") {
        node = (
          <code className="px-1.5 py-0.5 text-[0.9em] bg-cream-dark border border-ink/10 rounded-xs">
            {node}
          </code>
        );
      } else {
        const def = markDefs.find((m) => m._key === mark);
        if (def?._type === "link" && def.href) {
          const isExternal = def.href.startsWith("http");
          node = (
            <a
              href={def.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="underline underline-offset-4 decoration-sage-dark/70 hover:text-sage-dark transition-colors"
            >
              {node}
            </a>
          );
        }
      }
    }

    return <React.Fragment key={child._key ?? idx}>{node}</React.Fragment>;
  });
}

export function PostBody({ post }: PostBodyProps) {
  const blocks = (post.body ?? []) as PortableBlock[];

  const groupedNodes: React.ReactNode[] = [];
  let listBuffer: { type: "bullet" | "number"; items: React.ReactNode[] } | null =
    null;

  const flushList = (keyPrefix: string) => {
    if (!listBuffer) return;
    if (listBuffer.type === "bullet") {
      groupedNodes.push(
        <ul
          key={`${keyPrefix}-ul`}
          className="my-6 pl-6 list-disc space-y-2.5 text-base sm:text-[17px] leading-[1.85] text-ink/85 marker:text-sage-dark"
        >
          {listBuffer.items}
        </ul>
      );
    } else {
      groupedNodes.push(
        <ol
          key={`${keyPrefix}-ol`}
          className="my-6 pl-6 list-decimal space-y-2.5 text-base sm:text-[17px] leading-[1.85] text-ink/85 marker:text-sage-dark marker:font-medium"
        >
          {listBuffer.items}
        </ol>
      );
    }
    listBuffer = null;
  };

  blocks.forEach((block, idx) => {
    const key = block._key ?? `block-${idx}`;

    if (block._type === "block" && block.listItem) {
      const content = renderSpans(block.children, block.markDefs);
      const li = <li key={`${key}-li`}>{content}</li>;

      if (!listBuffer || listBuffer.type !== block.listItem) {
        flushList(`${key}-prev`);
        listBuffer = { type: block.listItem, items: [li] };
      } else {
        listBuffer.items.push(li);
      }
      return;
    }

    flushList(`${key}-before`);

    if (block._type === "image" && block.asset) {
      const imgUrl = urlFor(block as never)
        .width(1400)
        .fit("max")
        .url();

      groupedNodes.push(
        <figure key={key} className="my-10">
          <div className="overflow-hidden bg-cream-dark border border-ink/8">
            <img
              src={imgUrl}
              alt={block.alt || post.title}
              className="w-full h-auto object-cover"
            />
          </div>
          {block.caption && (
            <figcaption className="mt-3 text-center font-editorial italic text-sm sm:text-base text-muted">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
      return;
    }

    if (block._type === "block") {
      const content = renderSpans(block.children, block.markDefs);
      const style = block.style ?? "normal";

      if (style === "h2") {
        groupedNodes.push(
          <h2
            key={key}
            className="mt-11 mb-4 font-editorial italic text-3xl sm:text-4xl text-ink leading-tight"
          >
            {content}
          </h2>
        );
        return;
      }

      if (style === "h3") {
        groupedNodes.push(
          <h3
            key={key}
            className="mt-9 mb-3 font-editorial text-2xl sm:text-[26px] text-ink leading-snug"
          >
            {content}
          </h3>
        );
        return;
      }

      if (style === "blockquote") {
        groupedNodes.push(
          <blockquote
            key={key}
            className="my-9 pl-6 border-l-2 border-sage-dark/55 font-editorial italic text-xl sm:text-2xl leading-relaxed text-ink/85"
          >
            {content}
          </blockquote>
        );
        return;
      }

      groupedNodes.push(
        <p
          key={key}
          className="my-5 text-base sm:text-[17px] leading-[1.85] text-ink/85"
        >
          {content}
        </p>
      );
    }
  });

  flushList("end-list");

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, ease: easeEditorial }}
      className="w-full max-w-5xl mx-auto mt-8"
    >
      {groupedNodes.length > 0 ? (
        groupedNodes
      ) : (
        <p className="my-6 text-base sm:text-[17px] leading-[1.85] text-ink/70 italic">
          Full story notes are being prepared for this journal entry.
        </p>
      )}

      {post.youtubeUrl && (
        <div className="mt-12 pt-8 border-t border-ink/10 flex flex-wrap items-center justify-between gap-4">
          <span className="text-[10px] uppercase tracking-[0.22em] text-muted">
            Accompanying Field Footage
          </span>
          <a
            href={post.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 border border-ink/20 bg-cream/70 text-[10px] uppercase tracking-[0.22em] text-ink hover:border-sage-dark hover:text-sage-dark transition-colors"
          >
            Watch on YouTube ↗
          </a>
        </div>
      )}
    </motion.div>
  );
}