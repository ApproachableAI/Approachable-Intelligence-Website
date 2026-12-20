import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import {
  publishedPosts,
  getPost,
  formatDate,
} from "@/lib/posts";
import { getSeries } from "@/lib/series";
import { SeriesEyebrow, SeriesPager, SeriesPartList } from "@/components/series-nav";
import { Container, Section } from "@/components/ui";
import { Prose } from "@/components/prose";
import { CtaBand } from "@/components/cta-band";
import { FounderAvatar } from "@/components/founder-avatar";
import { JsonLd } from "@/components/json-ld";
import { blogPostingSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";

// Scheduled posts go live on their publish date without a redeploy: the page
// regenerates hourly, and a slug that is not yet published returns 404.
export const revalidate = 3600;

// Pre-render every published post at build time.
export function generateStaticParams() {
  return publishedPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/resources/${post.slug}`,
    type: "article",
    publishedTime: post.datePublished,
    modifiedTime: post.dateUpdated,
    authors: post.authors,
  });
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { Body } = post;
  const s = post.series ? getSeries(post.series.slug) : undefined;
  const part = post.series?.part ?? 0;

  return (
    <>
      <JsonLd
        data={blogPostingSchema({
          ...post,
          dateModified: post.dateUpdated,
          series: s
            ? {
                name: `${s.title}: ${s.audience}`,
                path: `/resources/series/${s.slug}`,
                part,
              }
            : undefined,
        })}
      />
      {post.faqs?.length ? <JsonLd data={faqSchema(post.faqs)} /> : null}
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: post.title, path: `/resources/${post.slug}` },
        ])}
      />

      <Section>
        <Container className="max-w-3xl">
          <Link
            href="/resources"
            className="text-sm font-semibold text-rust underline-offset-4 hover:underline"
          >
            &larr; All resources
          </Link>

          {s ? (
            <div className="mt-6">
              <SeriesEyebrow s={s} part={part} />
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-cream-200 px-3 py-1 text-xs font-semibold text-ink/70 ring-1 ring-ink/10"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mt-4 text-balance text-4xl leading-[1.05] sm:text-5xl">
            {post.title}
          </h1>

          {/* Author attribution + last updated (E-E-A-T signals) */}
          <div className="mt-6 flex items-center gap-3 border-y border-ink/10 py-4">
            <div className="flex -space-x-2">
              {post.authors.map((name, i) => (
                <FounderAvatar
                  key={name}
                  name={name}
                  src={site.founder.photo}
                  size={40}
                  index={i}
                />
              ))}
            </div>
            <div className="text-sm text-ink/70">
              <p className="font-semibold text-ink">
                {post.authors.join(" and ")}
              </p>
              <p>
                Last updated {formatDate(post.dateUpdated)} &middot;{" "}
                {post.readingMinutes} min read
              </p>
            </div>
          </div>

          <article className="mt-8">
            <Prose>
              <Body />
            </Prose>
          </article>

          {post.faqs?.length ? (
            <section className="mt-14">
              <h2 className="text-3xl text-ink">Quick answers</h2>
              <dl className="mt-6 space-y-6">
                {post.faqs.map((f) => (
                  <div key={f.question}>
                    <dt className="text-lg font-semibold text-ink">
                      {f.question}
                    </dt>
                    <dd className="mt-2 text-lg leading-relaxed text-ink/80">
                      {f.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          {s ? (
            <section className="mt-14 border-t border-ink/10 pt-10">
              <SeriesPager s={s} part={part} />
              <h2 className="mt-12 text-2xl text-ink">
                The full series: {s.title} for {s.audience.toLowerCase()}
              </h2>
              <div className="mt-5">
                <SeriesPartList s={s} current={part} />
              </div>
            </section>
          ) : null}
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
