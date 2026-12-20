import { site } from "@/lib/site";
import { publishedPosts } from "@/lib/posts";
import { getSeries } from "@/lib/series";

// RSS feed of published posts. Feed readers, newsletter tools and the social
// queue builder all read new posts from here. Regenerates hourly so scheduled
// posts appear on their publish date.
export const revalidate = 3600;

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function GET() {
  const items = publishedPosts()
    .map((p) => {
      const url = `${site.url}/resources/${p.slug}`;
      const s = p.series ? getSeries(p.series.slug) : undefined;
      const title = s
        ? `${p.title} (Part ${p.series!.part} of ${s.totalParts})`
        : p.title;
      return `    <item>
      <title>${esc(title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${p.datePublished}T13:00:00Z`).toUTCString()}</pubDate>
      <description>${esc(p.description)}</description>
${p.tags.map((t) => `      <category>${esc(t)}</category>`).join("\n")}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(site.name)}: Resources</title>
    <link>${site.url}/resources</link>
    <atom:link href="${site.url}/resources/feed.xml" rel="self" type="application/rss+xml" />
    <description>Plain-language guides on AI for small engineering firms and service businesses.</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
