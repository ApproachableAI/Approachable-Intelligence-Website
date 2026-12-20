import { allPosts, isPublished, today, type Post } from "@/lib/posts";

/**
 * Numbered series ("Get Your Hours Back" for one industry at a time).
 * A series page lives at /resources/series/<slug>; each part is an ordinary
 * post whose meta carries `series: { slug, part }`.
 */
export type Series = {
  slug: string;
  title: string;
  /** Who it is for, used in the eyebrow and the page title. */
  audience: string;
  description: string;
  /** How many parts are planned, including any not yet written. */
  totalParts: number;
  /** The industry page this series points readers to. */
  industryPath?: string;
};

export const series: Series[] = [
  {
    slug: "engineers-get-your-hours-back",
    title: "Get Your Hours Back",
    audience: "Engineering firms",
    description:
      "A five-part, plain-language series for engineering firm owners and project engineers: where the week goes, and the practical ways AI gives the hours back while the licensed engineer still reviews and signs.",
    totalParts: 5,
    industryPath: "/industries/engineers-architects",
  },
];

export function getSeries(slug: string): Series | undefined {
  return series.find((s) => s.slug === slug);
}

export type SeriesPart = {
  part: number;
  post?: Post;
  /** Published today or earlier. */
  live: boolean;
};

/** Every planned part in order, published or scheduled. */
export function seriesParts(s: Series): SeriesPart[] {
  const on = today();
  return Array.from({ length: s.totalParts }, (_, i) => {
    const part = i + 1;
    const post = allPosts.find(
      (p) => p.series?.slug === s.slug && p.series.part === part,
    );
    return { part, post, live: !!post && isPublished(post, on) };
  });
}

/** Series with at least one live part. */
export function liveSeries(): Series[] {
  return series.filter((s) => seriesParts(s).some((p) => p.live));
}
