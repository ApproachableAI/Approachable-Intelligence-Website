import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { getSeries, liveSeries, seriesParts } from "@/lib/series";
import { Container, Section, Eyebrow } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { SeriesPartList } from "@/components/series-nav";
import { breadcrumbSchema, seriesSchema } from "@/lib/schema";

// Regenerates hourly so new parts appear on their publish date.
export const revalidate = 3600;

export function generateStaticParams() {
  return liveSeries().map((s) => ({ slug: s.slug }));
}

function liveOnly(slug: string) {
  const s = getSeries(slug);
  if (!s) return undefined;
  return seriesParts(s).some((p) => p.live) ? s : undefined;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = liveOnly(slug);
  if (!s) return {};
  return buildMetadata({
    title: `${s.title}: AI for ${s.audience} (a ${s.totalParts}-part series)`,
    description: s.description,
    path: `/resources/series/${s.slug}`,
  });
}

export default async function SeriesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = liveOnly(slug);
  if (!s) notFound();

  const parts = seriesParts(s);
  const first = parts.find((p) => p.live)?.post;
  const path = `/resources/series/${s.slug}`;

  return (
    <>
      <JsonLd
        data={seriesSchema({
          name: `${s.title}: ${s.audience}`,
          description: s.description,
          path,
          parts: parts
            .filter((p) => p.live && p.post)
            .map((p) => ({
              name: p.post!.title,
              path: `/resources/${p.post!.slug}`,
            })),
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: s.title, path },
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
          <div className="mt-6">
            <Eyebrow>
              A {s.totalParts}-part series &middot; {s.audience}
            </Eyebrow>
          </div>
          <h1 className="mt-2 text-balance text-4xl leading-[1.05] sm:text-5xl">
            {s.title}: AI for {s.audience.toLowerCase()}
          </h1>
          <p className="mt-6 text-lg text-ink/75">{s.description}</p>
          {first ? (
            <Link
              href={`/resources/${first.slug}`}
              className="mt-8 inline-block rounded-full bg-deep px-6 py-3 font-semibold text-cream"
            >
              Start with Part 1 &rarr;
            </Link>
          ) : null}
          <div className="mt-12">
            <SeriesPartList s={s} />
          </div>
          {s.industryPath ? (
            <p className="mt-10 text-ink/70">
              Want to see this done for a real firm?{" "}
              <Link
                href={s.industryPath}
                className="font-semibold text-rust underline underline-offset-4"
              >
                Read how we work with {s.audience.toLowerCase()}
              </Link>
              .
            </p>
          ) : null}
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
