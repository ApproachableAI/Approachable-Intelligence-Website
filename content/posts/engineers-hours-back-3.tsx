import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export const meta: PostMeta = {
  slug: "ai-submittal-review-for-engineers",
  title: "How Engineers Can Use AI to Pre-Review Submittals and RFIs",
  description:
    "How engineering firms use AI to compare a submittal against spec sections and flag deviations before review, with a copy-paste prompt. The engineer decides.",
  excerpt:
    "Submittal review is careful work with a lot of page-flipping in it. Here is how AI can line up the submittal against the spec and flag deviations, so the engineer spends review time on decisions.",
  datePublished: "2026-12-28",
  dateUpdated: "2026-12-28",
  authors: ["Ty"],
  tags: ["AI for engineers", "Submittal review", "Engineering workflows"],
  readingMinutes: 6,
  series: { slug: "engineers-get-your-hours-back", part: 3 },
  faqs: [
    {
      question: "Can AI review submittals for an engineering firm?",
      answer:
        "AI can pre-review a submittal by comparing it against the spec section and listing possible deviations. The engineer of record still reviews the submittal and makes every approval decision.",
    },
    {
      question: "How much time can AI save on submittal review?",
      answer:
        "It depends on the submittal. One submittal pre-review workflow we are building has a design target of taking a review from about two hours to about twenty minutes. That is a design target and has not been measured yet.",
    },
    {
      question: "Can AI help with RFIs?",
      answer:
        "Yes. AI can find the relevant spec and drawing references for an RFI and draft a response for the engineer to edit. The engineer confirms the answer before it goes out.",
    },
  ],
};

export function Body() {
  return (
    <>
      <p>
        Engineers can use AI to pre-review a submittal by giving it the
        submittal and the relevant spec sections, and asking for a table of
        every requirement, what the submittal shows, and whether it appears to
        comply. The engineer then reviews the flagged items and makes every
        call. AI does the side-by-side reading. The engineer keeps the
        decision and the stamp.
      </p>

      <p>
        If that makes you uneasy, good. Submittal review is where a missed
        detail turns into a field problem. Nobody should hand that judgment
        to software. What you can hand off is the first pass: finding each
        requirement in the spec and finding the matching value in a long
        product data package.
      </p>

      <h2>Where does the time go in a submittal review?</h2>
      <p>
        Most of it goes to lookup. Open the spec section. Find the
        requirement. Flip through the product data to find the matching
        value. Note it. Repeat for every line. The judgment, deciding whether
        a deviation is acceptable, is a small share of the clock and the part
        that needs an engineer.
      </p>
      <p>
        A pre-review flips that. The lookup is done before you sit down, and
        your time goes to the items that need a decision.
      </p>

      <h2>What does a pre-review workflow look like?</h2>
      <p>
        A local MEP firm we work with has a submittal pre-review workflow in
        build. Its design target is to take one review from about two hours
        to about twenty minutes, with the engineer still checking every
        critical item. That number is a target we are building toward, and it has
        not been measured yet. The details are in the{" "}
        <Link href="/industries/engineers-architects#case-study">case study</Link>.
      </p>
      <p>The steps you can try today by hand:</p>
      <ol>
        <li>
          <strong>Gather the inputs.</strong> The submittal PDF and the spec
          sections it responds to. Add the equipment schedule if it lists
          values the submittal must meet.
        </li>
        <li>
          <strong>Run the comparison prompt</strong> below in your
          firm-approved assistant.
        </li>
        <li>
          <strong>Read the table.</strong> Focus on rows marked DEVIATION and
          NOT SHOWN.
        </li>
        <li>
          <strong>Verify every flagged row</strong> against the source pages.
          Then check the critical items yourself, flagged or not.
        </li>
        <li>
          <strong>Write your review comments</strong> as you always do. You
          can ask AI to tidy the wording after you have made the decisions.
        </li>
      </ol>

      <h2>A copy-paste submittal pre-review prompt</h2>
      <pre>
        {`Attached are (1) a submittal for [equipment / product] and
(2) spec section [number and title]. Also attached: [equipment schedule, if any].

Build a table with one row per requirement in the spec section
and schedule. Columns:
Requirement | Spec reference (section and paragraph) |
What the submittal shows | Submittal page | Status

Status must be one of:
COMPLIES, DEVIATION, NOT SHOWN, UNCLEAR

Rules:
- Quote values exactly. Do not interpret or round.
- If the submittal does not address a requirement, mark NOT SHOWN.
- If you are unsure, mark UNCLEAR and explain why in one line.
- Do not recommend approval or rejection. That decision belongs
  to the engineer of record.

After the table, list every DEVIATION and UNCLEAR item in order of
likely impact on performance, safety or code compliance.`}
      </pre>
      <p>
        The rule about approval matters. It keeps the tool in its lane and
        keeps the record clear about who decided.
      </p>

      <h2>How do you keep the engineer in charge?</h2>
      <ul>
        <li>
          <strong>Treat COMPLIES as unverified.</strong> A green row means the
          AI found a match. Sample a few of those rows against the source
          too.
        </li>
        <li>
          <strong>Keep a critical items list.</strong> For each equipment
          type, write the five or six items you always check personally,
          such as capacity, electrical data and code listings. Check those
          every time, whatever the table says.
        </li>
        <li>
          <strong>Log what it missed.</strong> When the pre-review misses
          something, write it down and add a line to the prompt. The prompt
          gets better with your firm’s experience.
        </li>
      </ul>

      <h2>What about RFIs?</h2>
      <p>
        The same pattern works for RFIs. Give the AI the RFI, the relevant
        spec sections and any drawing notes you can export as text. Ask it to
        list every reference that bears on the question, with section and
        paragraph numbers, and then draft a short response for you to edit.
      </p>
      <blockquote>
        Here is an RFI and the related spec sections. List every spec
        reference that addresses this question, with section and paragraph.
        Then draft a two to four sentence response in plain language. Mark
        anything that needs an engineering decision as NEEDS ENGINEER.
      </blockquote>
      <p>
        You decide the answer. The AI saves you the search and the first
        draft.
      </p>

      <h2>Try this this week</h2>
      <ul>
        <li>Pick one recently closed submittal you already reviewed.</li>
        <li>Run the prompt and compare its table to your actual comments.</li>
        <li>Note what it caught, what it missed, and what it overflagged.</li>
        <li>Write your critical items list for that equipment type.</li>
      </ul>

      <p>
        In part 4, we turn to the work that wins the next project: drafting
        proposals and fee letters from your own past work, with your template
        staying the template.
      </p>
    </>
  );
}
