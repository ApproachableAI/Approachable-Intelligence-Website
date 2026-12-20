/**
 * Stand-alone carousels that are not drawn from a blog post, served by the
 * card route at /social/cards/<deck>/<n>.png. Keep every slide to a kicker,
 * a short title and at most two sentences of body. Brand voice applies:
 * no exclamation points, no em dashes, no hype words.
 */
export type Slide = { kicker: string; title: string; body?: string };

export const decks: Record<string, Slide[]> = {
  intro: [
    {
      kicker: "NICE TO MEET YOU",
      title: "This is Approachable Intelligence.",
      body: "AI that gives small business owners their hours back. Big Tech Energy. Small Business Soul.",
    },
    {
      kicker: "WHO WE HELP",
      title: "Engineering firms, architects and service businesses.",
      body: "Teams of about 10 to 50 people, run by owners who are tired of the busywork and skeptical of the hype.",
    },
    {
      kicker: "WHAT WE DO",
      title: "Find the busywork. Take it off your plate.",
      body: "We build AI workflows around the documents and tools you already use, write the guardrails, and train your team.",
    },
    {
      kicker: "HOW WE WORK",
      title: "Policy first. Then tools. Then training. Then the workflows.",
      body: "Your people stay in charge. The licensed professional still reviews and signs the work.",
    },
    {
      kicker: "HI, I'M TY",
      title: "Founder, based in Colorado.",
      body: "Here you'll find plain, practical guides to AI for your trade. Free 30-minute conversation. No pitch. No jargon.",
    },
  ],
};
