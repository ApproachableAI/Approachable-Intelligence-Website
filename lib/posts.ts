import type { ComponentType } from "react";
import type { Faq } from "@/lib/content";
import {
  meta as coldServiceMeta,
  Body as ColdServiceBody,
} from "@/content/posts/ai-without-cold-service";
import * as eng1 from "@/content/posts/engineers-hours-back-1";
import * as eng2 from "@/content/posts/engineers-hours-back-2";
import * as eng3 from "@/content/posts/engineers-hours-back-3";
import * as eng4 from "@/content/posts/engineers-hours-back-4";
import * as eng5 from "@/content/posts/engineers-hours-back-5";

/**
 * Blog / Resources registry.
 *
 * To add a post: copy a file in /content/posts, edit its `meta` and body,
 * then import it here and add it to `allPosts`. Order does not matter; lists
 * sort newest first.
 *
 * Scheduled publishing: a post with a future `datePublished` is written,
 * merged and deployed like any other, but stays hidden (no page, no listing,
 * no sitemap or feed entry) until that date arrives in Denver. The resource
 * pages revalidate hourly, so it appears on its own without a redeploy.
 */
export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  datePublished: string; // ISO date, e.g. "2026-06-10"
  dateUpdated: string;
  authors: string[];
  tags: string[];
  readingMinutes: number;
  /** Set when the post is one part of a numbered series (lib/series.ts). */
  series?: { slug: string; part: number };
  /** Rendered under the post and emitted as FAQPage schema. */
  faqs?: Faq[];
};

export type Post = PostMeta & { Body: ComponentType };

export const allPosts: Post[] = [
  { ...coldServiceMeta, Body: ColdServiceBody },
  { ...eng1.meta, Body: eng1.Body },
  { ...eng2.meta, Body: eng2.Body },
  { ...eng3.meta, Body: eng3.Body },
  { ...eng4.meta, Body: eng4.Body },
  { ...eng5.meta, Body: eng5.Body },
];

/**
 * Today's date in Denver as YYYY-MM-DD. `CONTENT_NOW` (an ISO date) overrides
 * it, for previewing a scheduled post locally.
 */
export function today(): string {
  if (process.env.CONTENT_NOW) return process.env.CONTENT_NOW.slice(0, 10);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Denver",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/**
 * Publishing hold (Ty, December 20, 2026: brand and language under review).
 * While set, no post dated on or after this day goes live, whatever its
 * datePublished. Set to null to resume the schedule.
 */
export const PUBLISHING_HOLD_FROM: string | null = "2026-12-21";

export function isPublished(post: PostMeta, on: string = today()): boolean {
  if (PUBLISHING_HOLD_FROM && post.datePublished >= PUBLISHING_HOLD_FROM) return false;
  return post.datePublished <= on;
}

/** Published posts, newest first. */
export function publishedPosts(): Post[] {
  const on = today();
  return allPosts
    .filter((p) => isPublished(p, on))
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

/** A published post by slug, or undefined (including scheduled posts). */
export function getPost(slug: string): Post | undefined {
  const post = allPosts.find((p) => p.slug === slug);
  return post && isPublished(post) ? post : undefined;
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
