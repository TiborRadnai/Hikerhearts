import type { PortableTextBlock } from "@portabletext/types";

function extractTextDeep(node: unknown): string {
  if (!node) return "";

  if (typeof node === "string") {
    return node;
  }

  if (Array.isArray(node)) {
    return node.map(extractTextDeep).join(" ");
  }

  if (typeof node === "object") {
    const record = node as Record<string, unknown>;

    if (record._type === "image" || record._type === "youtube") {
      return "";
    }

    if (typeof record.text === "string") {
      return record.text;
    }

    if (Array.isArray(record.children)) {
      return extractTextDeep(record.children);
    }

    if (Array.isArray(record.content)) {
      return extractTextDeep(record.content);
    }
  }

  return "";
}

export function estimateReadingMinutes(
  body?: PortableTextBlock[] | unknown[] | null,
  wordsPerMinute = 200
): number | null {
  if (!Array.isArray(body) || body.length === 0) {
    return null;
  }

  const fullArticleText = body.map(extractTextDeep).join(" ").trim();
  if (!fullArticleText) {
    return null;
  }

  const words = fullArticleText.split(/\s+/).filter(Boolean).length;
  if (words === 0) {
    return null;
  }

  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function formatEditorialDate(
  dateString?: string | null,
  locale: "en-US" | "en-GB" = "en-US"
): string | null {
  if (!dateString) return null;

  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}