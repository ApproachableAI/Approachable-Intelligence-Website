import type { PostMeta } from "@/lib/posts";

export const meta: PostMeta = {
  slug: "ai-proposals-fee-letters-engineering-firms",
  title: "How Engineering Firms Can Use AI to Draft Proposals and Fee Letters",
  description:
    "How small engineering firms use AI to draft proposals and fee letters from past proposals and a scope checklist, while keeping the firm’s own template.",
  excerpt:
    "Proposals are where principals lose evenings. Here is how to give AI your past proposals and a scope checklist so it drafts in your firm’s voice and format, and you spend your time on scope and fee.",
  datePublished: "2026-12-30",
  dateUpdated: "2026-12-30",
  authors: ["Ty"],
  tags: ["AI for engineers", "Proposal writing", "Engineering firms"],
  readingMinutes: 6,
  series: { slug: "engineers-get-your-hours-back", part: 4 },
  faqs: [
    {
      question: "Can AI write engineering proposals?",
      answer:
        "AI can draft the narrative sections of a proposal from your past proposals, your template and a scope checklist. A principal still sets the scope, the fee and the exclusions and reviews the final document.",
    },
    {
      question: "Should AI set the fee in an engineering proposal?",
      answer:
        "No. Fee is a business judgment based on your costs, risk and the client. AI can format a fee table you provide and check that the scope and fee sections match.",
    },
    {
      question: "How do you keep AI-drafted proposals in your firm’s format?",
      answer:
        "Give the AI your own template and two or three past proposals for similar projects, and tell it to keep every heading and standard clause unchanged. Paste the draft back into your template.",
    },
  ],
};

export function Body() {
  return (
    <>
      <p>
        Engineering firms can use AI to draft proposals and fee letters by
        giving it two or three of their own past proposals for similar work, a
        scope checklist for the new project, and their template. The AI fills
        in the project-specific narrative in your voice. A principal sets the
        scope, the fee and the exclusions, and reviews every line before it
        goes out.
      </p>

      <p>
        You might worry that an AI-drafted proposal will read like everyone
        else’s. That is a fair concern, and it is why this method starts from
        your own documents. The goal is a first draft that already sounds like
        your firm, so the principal’s time goes to the parts that win or lose
        the job.
      </p>

      <h2>Why do proposals take so long?</h2>
      <p>
        Most of the time is reassembly. Find the last similar proposal. Copy
        it. Change the client, the project description and the scope. Hunt
        for leftover details from the old project. Rewrite the
        understanding section. Check that the exclusions still apply. The
        thinking about scope and fee is the valuable part, and it often gets
        squeezed into what is left of the evening.
      </p>

      <h2>What do you need before you start?</h2>
      <ul>
        <li>
          <strong>Your template.</strong> The current version, with headings
          and standard clauses. This stays the template. AI fills it in.
        </li>
        <li>
          <strong>Two or three past proposals</strong> for similar project
          types. Remove any client details your policy from part 1 says
          should stay out.
        </li>
        <li>
          <strong>A scope checklist.</strong> A simple list of the services
          you offer for that project type, each marked in, out or optional.
          If you do not have one, this is a good week to write it. It pays off
          with or without AI.
        </li>
        <li>
          <strong>Your notes from the client call.</strong> Rough is fine.
        </li>
      </ul>

      <h2>A step-by-step drafting method</h2>
      <ol>
        <li>
          <strong>Fill in the scope checklist yourself.</strong> This is the
          judgment step. Decide what is in, what is out and what is optional.
        </li>
        <li>
          <strong>Run the drafting prompt</strong> below with your template,
          past proposals, checklist and call notes.
        </li>
        <li>
          <strong>Paste the draft into your template file.</strong> Keep your
          formatting, logo and standard clauses as they are.
        </li>
        <li>
          <strong>Add the fee yourself.</strong> Then ask AI to check the
          scope, exclusions and fee sections against each other.
        </li>
        <li>
          <strong>Read it as the client would.</strong> A principal reviews
          and signs, as always.
        </li>
      </ol>

      <h2>A copy-paste proposal drafting prompt</h2>
      <pre>
        {`Attached are:
1. Our proposal template
2. Two past proposals for similar [project type] projects
3. A scope checklist for the new project, marked IN / OUT / OPTIONAL
4. My notes from the client call

Draft a proposal for [client type and project description] using
our template exactly. Keep every heading and every standard clause
word for word. Only write the project-specific sections:
project understanding, scope of services, and assumptions.

Rules:
- Match the tone and length of our past proposals.
- Include only services marked IN. List OPTIONAL items as
  additional services. List OUT items under exclusions.
- Do not include any fee, schedule or names from the past proposals.
- Leave the fee section as [FEE TO BE ADDED].
- At the end, list any questions I should answer before sending.`}
      </pre>

      <h2>How do you check the draft?</h2>
      <p>
        Once the fee is in, run a quick consistency check. This catches the
        mismatches that cause scope creep later:
      </p>
      <blockquote>
        Compare the scope of services, exclusions, assumptions and fee table
        in this proposal. List any service that appears in the scope but not
        the fee, any exclusion that conflicts with the scope, and any detail
        that looks carried over from a different project.
      </blockquote>
      <p>
        That last line matters. A leftover client name or site detail from an
        old proposal is an easy mistake to make by hand, and an easy one for
        AI to catch.
      </p>

      <h2>Does this work for fee letters and change orders?</h2>
      <p>
        Yes, and they are often a better place to start because they are
        shorter. A fee letter or additional services request follows the same
        pattern: your template, one or two past examples, and a short list of
        what changed. For example, a change order for added scope might take a
        few lines of notes from you and come back as a draft letter ready for
        your edits.
      </p>

      <h2>What to keep human</h2>
      <ul>
        <li>The scope decisions and the fee.</li>
        <li>Anything that commits the firm to a schedule or a standard of care.</li>
        <li>The relationship. The call, the follow-up and the handshake stay with you.</li>
      </ul>

      <h2>Try this this week</h2>
      <ul>
        <li>Write or update a scope checklist for your most common project type.</li>
        <li>Pick two past proposals you are proud of as examples.</li>
        <li>Draft your next proposal with the prompt and time it against your usual.</li>
        <li>Run the consistency check before it goes out.</li>
      </ul>

      <p>
        In part 5, we cover meetings, email and project admin, then put all
        five parts together into a 30-day plan for your firm.
      </p>
    </>
  );
}
