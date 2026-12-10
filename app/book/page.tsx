import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { BookingWidget } from "@/components/booking-widget";

export const metadata: Metadata = buildMetadata({
  title: "Book a Time with Ty",
  description:
    "Pick a meeting type and a time that suits you. Every meeting with Ty Coutts at Approachable Intelligence is a Google Meet video call.",
  path: "/book",
});

export default function BookPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Book a time", path: "/book" },
        ])}
      />

      <section className="hero-bg relative overflow-hidden">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-8 px-6 pb-[clamp(64px,8vw,110px)] pt-[clamp(44px,6vw,84px)] md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] md:grid-rows-[auto_1fr] md:gap-x-12 md:gap-y-8 md:px-7">
          {/* Phone order: heading, booking, then Ty's card. Desktop: heading and card left, booking right. */}
          <div className="md:col-start-1 md:row-start-1">
            <p className="mb-4 text-[12.5px] font-semibold uppercase tracking-[.16em] text-sage-bright">Book a time</p>
            <h1 className="text-[clamp(36px,4.6vw,60px)] leading-[1.02]">
              Pick a time. <em className="italic text-gold-pale">Talk to Ty.</em>
            </h1>
            <p className="mt-5 max-w-[460px] text-[clamp(16px,1.3vw,18.5px)] leading-[1.65] text-cream/78">
              Choose the kind of meeting you need and a time that suits you. Every meeting is a Google Meet video call, and
              the invite lands in your inbox as soon as you book.
            </p>
          </div>

          <div className="md:col-start-2 md:row-start-1 md:row-span-2">
            <BookingWidget />
          </div>

          <div className="self-start md:col-start-1 md:row-start-2">
            <div className="rounded-[22px] border border-cream/14 bg-ink-2 p-6">
              <div className="flex items-center gap-4">
                <Image
                  src={site.founder.photo}
                  alt="Ty Coutts"
                  width={72}
                  height={72}
                  className="h-[72px] w-[72px] rounded-full object-cover ring-2 ring-gold-bright/70"
                />
                <div>
                  <p className="font-display text-[24px] leading-none">{site.founder.name}</p>
                  <p className="mt-1.5 text-[14px] text-cream/60">Founder, {site.name}</p>
                </div>
              </div>
              <dl className="mt-6 grid gap-3 text-[15.5px]">
                <div className="flex gap-3">
                  <dt className="w-16 shrink-0 text-cream/50">Email</dt>
                  <dd>
                    <a href={`mailto:${site.founder.email}`} className="break-all font-semibold text-cream underline decoration-gold-bright decoration-2 underline-offset-4">
                      {site.founder.email}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-16 shrink-0 text-cream/50">Phone</dt>
                  <dd>
                    <a href={`tel:+1${site.founder.phone.replace(/\D/g, "")}`} className="font-semibold text-cream">
                      {site.founder.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-16 shrink-0 text-cream/50">Web</dt>
                  <dd>
                    <Link href="/" className="font-semibold text-cream underline decoration-gold-bright decoration-2 underline-offset-4">
                      {site.url.replace(/^https?:\/\//, "")}
                    </Link>
                  </dd>
                </div>
              </dl>
              <div className="mt-6 flex items-center gap-3 border-t border-cream/12 pt-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-cream">
                  <Image src="/mascot/brain-walking.png" alt="" width={60} height={60} className="h-[34px] w-auto" />
                </span>
                <p className="text-[14px] leading-[1.5] text-cream/65">{site.tagline}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
