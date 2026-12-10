"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/lib/site";

/**
 * The booking widget on /book. Free times come from the booking engine (a Google Apps Script
 * web app running on Ty's ty@ calendar, source in the knowledge hub at
 * tools/os/apps-script/booking.gs), which also creates the event with a Google Meet link
 * and emails the guest the invite. Nothing here stores anything.
 */

type MeetingType = {
  key: string;
  minutes: number;
  title: string;
  blurb: string;
  note?: string;
};

export const MEETING_TYPES: MeetingType[] = [
  { key: "quick", minutes: 15, title: "Quick call", blurb: "A fast question, a check-in, or a quick read on whether we can help." },
  { key: "intro", minutes: 30, title: "Intro call", blurb: "Bring the task you would love to never do again. You leave with an honest read on whether AI can carry it." },
  { key: "working", minutes: 45, title: "Working session", blurb: "Look at one workflow together and sketch a sensible first step." },
  { key: "strategy", minutes: 60, title: "Strategy session", blurb: "A full hour on a project, a proposal, or your firm's AI plan." },
  {
    key: "deepdive",
    minutes: 90,
    title: "AI Deep Dive",
    blurb: "A structured, one-question-at-a-time look at how your business runs, so we can find the best place to start.",
    note: "We hold 90 minutes so nothing feels rushed. Most deep dives finish sooner.",
  },
];

const MOUNTAIN = "America/Denver";

type Step = "type" | "time" | "details" | "done";
type Booked = { type: string; start: string; end: string; meet: string };

function dayKey(iso: string, tz: string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));
}
function fmt(iso: string, tz: string, opts: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-US", { timeZone: tz, ...opts }).format(new Date(iso));
}
function detectTz() {
  if (typeof window === "undefined") return MOUNTAIN;
  return Intl.DateTimeFormat().resolvedOptions().timeZone || MOUNTAIN;
}
function tzName(tz: string) {
  const part = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "long" })
    .formatToParts(new Date())
    .find((p) => p.type === "timeZoneName");
  return part?.value ?? tz;
}

export function BookingWidget() {
  const [step, setStep] = useState<Step>("type");
  const [type, setType] = useState<MeetingType | null>(null);
  const [slots, setSlots] = useState<string[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [day, setDay] = useState("");
  const [start, setStart] = useState("");
  // The visitor's own time zone. The server renders Mountain; times only show after a click,
  // so the client's value never causes a hydration mismatch.
  const [visitorTz] = useState(detectTz);
  const [tz, setTz] = useState(detectTz);
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", notes: "", website: "" });
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [booked, setBooked] = useState<Booked | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const firstStep = useRef(true);

  // On a phone the next step can open below the fold; bring it into view on every step change.
  useEffect(() => {
    if (firstStep.current) {
      firstStep.current = false;
      return;
    }
    const el = boxRef.current;
    if (el && el.getBoundingClientRect().top < 80) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  async function pick(t: MeetingType) {
    setType(t);
    setStep("time");
    setSlots(null);
    setLoadError("");
    setDay("");
    setStart("");
    try {
      const r = await fetch(`${site.bookingApi}?action=slots&type=${encodeURIComponent(t.key)}`);
      const body = await r.json();
      if (!body.ok) throw new Error(body.error || "The calendar could not be read.");
      setSlots(body.slots as string[]);
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : String(e));
    }
  }

  const days = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const s of slots ?? []) {
      const k = dayKey(s, tz);
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(s);
    }
    return [...map.entries()];
  }, [slots, tz]);

  // The chosen day, or the first open day when none is chosen (or the chosen one has gone).
  const activeDay = days.some(([k]) => k === day) ? day : (days[0]?.[0] ?? "");
  const times = days.find(([k]) => k === activeDay)?.[1] ?? [];

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!type || !start) return;
    setSending(true);
    setSendError("");
    try {
      // text/plain keeps this a simple request, which the booking engine can answer across origins.
      const r = await fetch(site.bookingApi, {
        method: "POST",
        body: JSON.stringify({ type: type.key, start, ...form }),
      });
      const body = await r.json();
      if (!body.ok) throw new Error(body.error || "The booking did not go through.");
      setBooked(body as Booked);
      setStep("done");
    } catch (err) {
      setSendError(err instanceof Error ? err.message : String(err));
    } finally {
      setSending(false);
    }
  }

  if (!site.bookingApi) {
    return (
      <div className="rounded-[20px] bg-card p-6 text-ink sm:p-8">
        <p className="font-display text-[24px] leading-tight">Online booking opens shortly.</p>
        <p className="mt-3 text-[16px] leading-[1.6] text-ink/75">
          Until then, email{" "}
          <a className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4" href={`mailto:${site.founder.email}`}>
            {site.founder.email}
          </a>{" "}
          or call {site.founder.phone}, and Ty will find a time with you.
        </p>
      </div>
    );
  }

  const label = "text-[12.5px] font-semibold uppercase tracking-[.16em] text-sage";
  const input =
    "mt-1.5 w-full rounded-[12px] border border-sand bg-white px-4 py-3 text-[16px] text-ink outline-none focus:border-sage focus:ring-2 focus:ring-sage-300";

  return (
    <div ref={boxRef} className="scroll-mt-24 rounded-[20px] bg-card p-5 text-ink shadow-[0_18px_50px_rgba(0,0,0,.18)] sm:p-8" aria-live="polite">
      {step === "type" && (
        <>
          <p className={label}>Step 1 of 3</p>
          <h2 className="mt-2 font-display text-[28px] leading-tight">What kind of meeting?</h2>
          <p className="mt-2 text-[15px] text-ink/65">Every meeting is a Google Meet video call with Ty.</p>
          <ul className="mt-6 grid gap-3">
            {MEETING_TYPES.map((t) => (
              <li key={t.key}>
                <button
                  type="button"
                  onClick={() => pick(t)}
                  className="group flex w-full items-start gap-4 rounded-[16px] border border-sand bg-white p-4 text-left transition hover:border-sage hover:shadow-[0_6px_20px_rgba(43,59,44,.10)] focus-visible:outline-2 focus-visible:outline-sage"
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-sage-100 text-center font-display text-[17px] leading-none text-sage-800">
                    {t.minutes}
                    <span className="block text-[10px] font-sans font-semibold uppercase tracking-[.08em] text-sage-600">min</span>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[17px] font-semibold text-ink group-hover:text-sage-800">{t.title}</span>
                    <span className="mt-1 block text-[14.5px] leading-[1.5] text-ink/70">{t.blurb}</span>
                    {t.note && <span className="mt-2 block text-[13.5px] italic text-gold-700">{t.note}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {step === "time" && type && (
        <>
          <button type="button" onClick={() => setStep("type")} className="text-[14px] font-semibold text-sage underline-offset-4 hover:underline">
            ← Change meeting type
          </button>
          <p className={`${label} mt-4`}>Step 2 of 3</p>
          <h2 className="mt-2 font-display text-[28px] leading-tight">
            {type.title} <span className="text-ink/50">· {type.minutes} min</span>
          </h2>
          {type.note && <p className="mt-2 text-[14px] italic text-gold-700">{type.note}</p>}

          <div className="mt-4 flex flex-wrap items-center gap-2 text-[14px] text-ink/70">
            <span>Times in {tzName(tz)}.</span>
            {visitorTz !== MOUNTAIN && (
              <button type="button" className="font-semibold text-sage underline underline-offset-4" onClick={() => setTz(tz === MOUNTAIN ? visitorTz : MOUNTAIN)}>
                Show in {tz === MOUNTAIN ? "my time" : "Mountain Time"}
              </button>
            )}
          </div>

          {loadError && <p className="mt-5 rounded-[12px] bg-rust-100 p-4 text-[15px] text-rust-700">{loadError}</p>}
          {!slots && !loadError && <p className="mt-6 text-[15px] text-ink/60">Checking Ty&apos;s calendar…</p>}
          {slots && !slots.length && (
            <p className="mt-6 text-[15px] text-ink/70">
              No open times in the next 30 days for this one. Email {site.founder.email} and Ty will make room.
            </p>
          )}

          {days.length > 0 && (
            <>
              <div className="mt-5 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Days with open times">
                {days.map(([k, list]) => (
                  <button
                    key={k}
                    type="button"
                    role="tab"
                    aria-selected={k === activeDay}
                    onClick={() => setDay(k)}
                    className={`shrink-0 rounded-[14px] border px-3.5 py-2.5 text-left transition ${
                      k === activeDay ? "border-sage bg-sage-800 text-cream" : "border-sand bg-white text-ink hover:border-sage"
                    }`}
                  >
                    <span className="block text-[12px] font-semibold uppercase tracking-[.1em] opacity-75">{fmt(list[0], tz, { weekday: "short" })}</span>
                    <span className="block font-display text-[19px] leading-tight">{fmt(list[0], tz, { month: "short", day: "numeric" })}</span>
                    <span className="block text-[11.5px] opacity-70">{list.length} open</span>
                  </button>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {times.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setStart(s);
                      setStep("details");
                    }}
                    className="rounded-[12px] border border-sand bg-white px-2 py-2.5 text-[15px] font-semibold text-ink transition hover:border-sage hover:bg-sage-100"
                  >
                    {fmt(s, tz, { hour: "numeric", minute: "2-digit" })}
                  </button>
                ))}
              </div>
            </>
          )}
        </>
      )}

      {step === "details" && type && start && (
        <form onSubmit={submit}>
          <button type="button" onClick={() => setStep("time")} className="text-[14px] font-semibold text-sage underline-offset-4 hover:underline">
            ← Change time
          </button>
          <p className={`${label} mt-4`}>Step 3 of 3</p>
          <h2 className="mt-2 font-display text-[26px] leading-tight">{type.title}</h2>
          <p className="mt-1.5 text-[15.5px] text-ink/75">
            {fmt(start, tz, { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" })} ({tzName(tz)}), {type.minutes} minutes
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block text-[14px] font-semibold text-ink/80">
              Your name *
              <input className={input} required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label className="block text-[14px] font-semibold text-ink/80">
              Email *
              <input className={input} required type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label className="block text-[14px] font-semibold text-ink/80">
              Company
              <input className={input} autoComplete="organization" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            </label>
            <label className="block text-[14px] font-semibold text-ink/80">
              Phone
              <input className={input} type="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </label>
          </div>
          <label className="mt-4 block text-[14px] font-semibold text-ink/80">
            What would you like to talk about?
            <textarea className={`${input} min-h-[110px]`} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          </label>
          {/* Honeypot: people never see this field; bots fill it in. */}
          <label className="absolute left-[-9999px]" aria-hidden="true">
            Website
            <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
          </label>
          {sendError && <p className="mt-4 rounded-[12px] bg-rust-100 p-4 text-[15px] text-rust-700">{sendError}</p>}
          <button type="submit" disabled={sending} className="btn-gold mt-5 w-full justify-center px-6 py-4 text-[16.5px] disabled:opacity-60">
            {sending ? "Booking…" : "Book it"}
          </button>
          <p className="mt-3 text-center text-[13.5px] text-ink/55">You will get a calendar invite with the Google Meet link.</p>
        </form>
      )}

      {step === "done" && booked && (
        <div>
          <p className={label}>Confirmed</p>
          <h2 className="mt-2 font-display text-[30px] leading-tight">You are booked.</h2>
          <p className="mt-3 text-[16.5px] leading-[1.6] text-ink/80">
            {booked.type} with Ty on{" "}
            <strong>{fmt(booked.start, tz, { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" })}</strong> ({tzName(tz)}).
          </p>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-ink/70">
            A calendar invite is on its way to {form.email} from {site.founder.email}. Reply to it if anything needs to change.
          </p>
          {booked.meet && (
            <a className="btn-gold mt-5 inline-flex px-6 py-3.5 text-[16px]" href={booked.meet} target="_blank" rel="noopener noreferrer">
              Google Meet link
            </a>
          )}
        </div>
      )}
    </div>
  );
}
