import Link from "next/link";
import { formatDate } from "@/lib/posts";
import { seriesParts, type Series } from "@/lib/series";
import { cn } from "@/lib/cn";

/** "Part 2 of 5" label shown above a series post's title. */
export function SeriesEyebrow({ s, part }: { s: Series; part: number }) {
  return (
    <Link
      href={`/resources/series/${s.slug}`}
      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-rust underline-offset-4 hover:underline"
    >
      Part {part} of {s.totalParts} &middot; {s.title}: {s.audience}
    </Link>
  );
}

/**
 * The parts of a series in order. Live parts link; scheduled parts show their
 * date; unwritten parts show "Coming soon". `current` highlights a part.
 */
export function SeriesPartList({
  s,
  current,
}: {
  s: Series;
  current?: number;
}) {
  const parts = seriesParts(s);
  return (
    <ol className="space-y-3">
      {parts.map(({ part, post, live }) => {
        const label = post?.title ?? "Coming soon";
        const isCurrent = part === current;
        return (
          <li
            key={part}
            className={cn(
              "flex gap-4 rounded-2xl p-4 ring-1 ring-ink/10",
              isCurrent ? "bg-deep text-cream ring-deep" : "bg-cream",
            )}
          >
            <span
              className={cn(
                "font-display text-2xl font-semibold",
                isCurrent ? "text-chartreuse" : "text-rust",
              )}
            >
              {part}
            </span>
            <span className="flex flex-col">
              {live && post && !isCurrent ? (
                <Link
                  href={`/resources/${post.slug}`}
                  className="font-semibold text-ink underline-offset-4 hover:text-rust hover:underline"
                >
                  {label}
                </Link>
              ) : (
                <span
                  className={cn(
                    "font-semibold",
                    isCurrent ? "text-cream" : "text-ink/60",
                  )}
                >
                  {live || isCurrent ? label : `Part ${part}`}
                </span>
              )}
              <span
                className={cn(
                  "text-sm",
                  isCurrent ? "text-cream/70" : "text-ink/55",
                )}
              >
                {isCurrent
                  ? "You are reading this part"
                  : live
                    ? post?.excerpt
                    : post
                      ? `Publishes ${formatDate(post.datePublished)}`
                      : "Coming soon"}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** Previous / next links at the foot of a series post. */
export function SeriesPager({ s, part }: { s: Series; part: number }) {
  const parts = seriesParts(s);
  const prev = parts.find((p) => p.part === part - 1);
  const next = parts.find((p) => p.part === part + 1);
  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-2">
      {prev?.live && prev.post ? (
        <Link
          href={`/resources/${prev.post.slug}`}
          className="rounded-2xl p-5 ring-1 ring-ink/10 hover:bg-cream-200"
        >
          <span className="text-sm text-ink/55">&larr; Part {prev.part}</span>
          <span className="mt-1 block font-semibold text-ink">
            {prev.post.title}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        next.live && next.post ? (
          <Link
            href={`/resources/${next.post.slug}`}
            className="rounded-2xl bg-deep p-5 text-cream sm:text-right"
          >
            <span className="text-sm text-cream/70">
              Next: Part {next.part} &rarr;
            </span>
            <span className="mt-1 block font-semibold">{next.post.title}</span>
          </Link>
        ) : (
          <div className="rounded-2xl p-5 ring-1 ring-ink/10 sm:text-right">
            <span className="text-sm text-ink/55">Next: Part {next.part}</span>
            <span className="mt-1 block font-semibold text-ink/70">
              {next.post
                ? `Publishes ${formatDate(next.post.datePublished)}`
                : "Coming soon"}
            </span>
          </div>
        )
      ) : null}
    </div>
  );
}
