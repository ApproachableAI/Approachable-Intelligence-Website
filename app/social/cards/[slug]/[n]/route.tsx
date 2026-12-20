import { ImageResponse } from "next/og";
import { allPosts } from "@/lib/posts";
import { getSeries } from "@/lib/series";
import { site } from "@/lib/site";
import { decks } from "@/lib/social-decks";

/**
 * Carousel slides for social posts, drawn from a blog post's meta.
 * /social/cards/<slug>/<n>.png at 1080x1350 (Instagram's portrait size).
 *   1            cover: Part X of N and the title
 *   2..faqs+1    one quick answer per slide
 *   faqs+2       the closing slide: where to read the rest
 * So a post with three FAQs has five slides. Anything else is a 404.
 * A name in lib/social-decks.ts (e.g. "intro") serves that deck instead.
 */
const W = 1080;
const H = 1350;
const C = {
  forest: "#2b3b2c",
  cream: "#f2f2e6",
  sage: "#9ec49a",
  mustard: "#e0ae3f",
};

export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string; n: string }> },
) {
  const { slug, n } = await params;
  const i = parseInt(n, 10);
  const mascot = new URL("/mascot/brain-pointing.png", req.url).toString();

  const deck = decks[slug];
  if (deck) {
    if (!Number.isInteger(i) || i < 1 || i > deck.length) {
      return new Response("Not found", { status: 404 });
    }
    const sl = deck[i - 1];
    return frame(
      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <div style={{ fontSize: 34, fontWeight: 700, color: C.mustard, letterSpacing: 3 }}>
          {sl.kicker}
        </div>
        <div style={{ fontSize: i === 1 ? 92 : 76, fontWeight: 800, color: C.cream, lineHeight: 1.08 }}>
          {sl.title}
        </div>
        {sl.body ? (
          <div style={{ fontSize: 44, color: C.sage, lineHeight: 1.38 }}>{sl.body}</div>
        ) : null}
      </div>,
      i,
      deck.length,
      mascot,
    );
  }

  const post = allPosts.find((p) => p.slug === slug);
  const faqs = post?.faqs ?? [];
  const total = faqs.length + 2;
  if (!post || !Number.isInteger(i) || i < 1 || i > total) {
    return new Response("Not found", { status: 404 });
  }
  const s = post.series ? getSeries(post.series.slug) : undefined;
  const label = s
    ? `PART ${post.series!.part} OF ${s.totalParts} · ${s.audience.toUpperCase()}`
    : "APPROACHABLE INTELLIGENCE";

  let body: React.ReactNode;
  if (i === 1) {
    body = (
      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <div style={{ fontSize: 34, fontWeight: 700, color: C.mustard, letterSpacing: 3 }}>
          {label}
        </div>
        <div style={{ fontSize: 84, fontWeight: 800, color: C.cream, lineHeight: 1.08 }}>
          {post.title}
        </div>
        <div style={{ fontSize: 38, color: C.sage, lineHeight: 1.35 }}>{post.excerpt}</div>
      </div>
    );
  } else if (i <= faqs.length + 1) {
    const f = faqs[i - 2];
    body = (
      <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        <div style={{ fontSize: 62, fontWeight: 800, color: C.mustard, lineHeight: 1.12 }}>
          {f.question}
        </div>
        <div style={{ fontSize: 46, color: C.cream, lineHeight: 1.4 }}>{f.answer}</div>
      </div>
    );
  } else {
    body = (
      <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        <div style={{ fontSize: 72, fontWeight: 800, color: C.cream, lineHeight: 1.1 }}>
          The full guide, with the prompts, is on our site.
        </div>
        <div style={{ fontSize: 44, color: C.sage, lineHeight: 1.35 }}>
          approachableintelligence.ai/resources
        </div>
        <div style={{ fontSize: 40, color: C.mustard, lineHeight: 1.35 }}>
          Free 30-minute conversation. No pitch. No jargon.
        </div>
      </div>
    );
  }

  return frame(body, i, total, mascot);
}

function frame(body: React.ReactNode, i: number, total: number, mascot: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: C.forest,
          padding: 90,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", width: 22, height: 22, borderRadius: 999, background: C.sage }} />
          <div style={{ fontSize: 32, fontWeight: 700, color: C.cream }}>{site.name}</div>
        </div>
        {body}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ fontSize: 30, color: C.sage }}>
            {i < total ? `${i} / ${total} · swipe` : `${i} / ${total}`}
          </div>
          <div style={{ display: "flex", width: 200, height: 200, borderRadius: 999, background: C.cream, alignItems: "center", justifyContent: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mascot} width={150} height={150} alt="" style={{ objectFit: "contain" }} />
          </div>
        </div>
      </div>
    ),
    {
      width: W,
      height: H,
      headers: { "cache-control": "public, max-age=3600, s-maxage=86400" },
    },
  );
}
