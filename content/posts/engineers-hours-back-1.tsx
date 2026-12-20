import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export const meta: PostMeta = {
  slug: "how-engineering-firms-use-ai-to-get-hours-back",
  title: "How Engineering Firms Can Use AI to Get Hours Back Each Week",
  description:
    "A practical first step for engineering firm owners: map where the week goes, pick three tasks for AI, and put a one-page AI use policy in place first.",
  excerpt:
    "Before any tool, map the week. Here is how a small engineering firm finds the admin hours worth taking back, picks three tasks, and writes the one-page policy that keeps client data safe.",
  datePublished: "2026-12-21",
  dateUpdated: "2026-12-21",
  authors: ["Ty"],
  tags: ["AI for engineers", "Engineering firms", "AI use policy"],
  readingMinutes: 6,
  series: { slug: "engineers-get-your-hours-back", part: 1 },
  faqs: [
    {
      question: "Where should an engineering firm start with AI?",
      answer:
        "Start by mapping one normal week of work, then pick three repetitive admin or data tasks and write a one-page AI use policy before anyone uses AI on client work. Tools come after the policy.",
    },
    {
      question: "Can engineers use personal ChatGPT accounts for client work?",
      answer:
        "We recommend against it. Use a business or team plan of a mainstream assistant behind your company sign-in, so client data stays under your firm’s control and settings.",
    },
    {
      question: "Does AI replace the engineer’s review?",
      answer:
        "No. AI drafts, extracts and checks. A licensed engineer reviews every output that matters and signs the work, the same as today.",
    },
  ],
};

export function Body() {
  return (
    <>
      <p>
        An engineering firm gets hours back with AI by starting small: map
        where one week actually goes, pick three repetitive tasks that are
        mostly admin or data handling, and put a one-page AI use policy in
        place before anyone touches client files. The engineering judgment
        stays with your engineers. The copying, reformatting and first drafts
        are what you free up.
      </p>

      <p>
        If you are skeptical, that is reasonable. You have seen tools promise
        to save time and then add a login, a learning curve and a new thing to
        check. Your stamp is on the drawings. A wrong number has real
        consequences. So this series moves slowly and stays practical. Each
        part is one piece you can try this week, with a licensed engineer
        reviewing every result.
      </p>

      <h2>Where does an engineer’s week actually go?</h2>
      <p>
        Most engineers we talk to say the same thing. The design work is the
        job they trained for, and it is a shrinking share of the week. The
        rest is drag: retyping numbers from one report into another, chasing
        submittals, rewriting the same proposal language, turning meeting
        notes into action items.
      </p>
      <p>
        You cannot fix what you have not seen. Spend one week keeping a rough
        log. Nothing fancy. A notepad or a spreadsheet with three columns
        works.
      </p>
      <ol>
        <li>
          <strong>Task.</strong> Write what you did in plain words, for
          example “copied equipment data from the load calc into the
          schedule.”
        </li>
        <li>
          <strong>Time.</strong> Round to the nearest 15 minutes.
        </li>
        <li>
          <strong>Type.</strong> Mark it E for engineering judgment or A for
          admin and data handling.
        </li>
      </ol>
      <p>
        At the end of the week, sort by type. The A column is your list. In
        our experience, the biggest items are usually data moving between
        documents, document review prep, proposals and email.
      </p>

      <h2>Which three tasks should you start with?</h2>
      <p>
        Pick three tasks from the A column that meet all of these tests:
      </p>
      <ul>
        <li>They happen at least weekly.</li>
        <li>They follow roughly the same steps each time.</li>
        <li>
          A mistake would be caught by a review you already do, or one you can
          add.
        </li>
        <li>They do not require a judgment call to start.</li>
      </ul>
      <p>
        Good first candidates for most MEP, civil and structural firms are
        pulling data out of calc reports into schedules, prepping a submittal
        for review, and drafting proposals from past work. Those are parts 2,
        3 and 4 of this series. Meetings and email come in part 5.
      </p>

      <h2>Why write an AI use policy first?</h2>
      <p>
        Because your people are probably already using AI, on personal
        accounts, with whatever files were open. A short policy turns that
        into something you can stand behind with clients. It also makes the
        rest of the series safer to try.
      </p>
      <p>
        One local MEP firm we work with sequenced it in exactly this order:
        the AI use policy first, one firm-approved AI platform second, a
        three-session team training third, and custom workflows last. The
        order matters. Workflows built on top of a clear policy hold up.
      </p>
      <p>Keep the policy to one page and three rules:</p>
      <ul>
        <li>
          <strong>Right tool.</strong> One approved assistant on a business or
          team plan, signed in with company accounts. No personal accounts for
          client work. Most engineering firms run Microsoft 365, so start by
          checking what your current license already includes, then compare a
          business plan of ChatGPT, Claude or Copilot against it.
        </li>
        <li>
          <strong>Right data.</strong> List what can go in (your own
          templates, published codes, project documents the client contract
          allows) and what cannot (anything a contract or NDA restricts).
        </li>
        <li>
          <strong>Right review.</strong> Every AI output that touches a
          deliverable gets reviewed by a qualified person. The licensed
          engineer still signs. AI drafts and checks.
        </li>
      </ul>

      <h2>A prompt to draft your policy</h2>
      <p>
        You can use your approved assistant to write the first draft. Paste
        this in and edit the result with your own judgment:
      </p>
      <pre>
        {`You are helping a [size]-person [MEP / civil / structural] engineering firm
write a one-page AI use policy. Our firm uses [Microsoft 365 / other].
Our approved AI tool is [tool and plan].

Write the policy in plain language under three headings:
1. Right tool: which tool is approved and how staff sign in.
2. Right data: what may and may not be entered, with examples
   relevant to engineering project files and client contracts.
3. Right review: who reviews AI output before it reaches a client,
   and a reminder that the licensed engineer signs all work.

Keep it under 400 words. Ask me any questions you need answered first.`}
      </pre>
      <p>
        Read it line by line. Check it against your client contracts and your
        professional liability carrier’s guidance. Then share it with the team
        and ask for questions.
      </p>

      <h2>What this looks like in practice</h2>
      <p>
        A firm that does this well does not change much on day one. The same
        people do the same work. The difference shows up a few weeks in, when
        the three chosen tasks take less time and nobody is wondering whether
        it is okay to use AI on a project. For an example of how this played
        out at a real firm, see the{" "}
        <Link href="/industries/engineers-architects#case-study">
          local MEP firm case study
        </Link>
        .
      </p>

      <h2>Try this this week</h2>
      <ul>
        <li>Keep the three-column time log for five working days.</li>
        <li>Circle the three A tasks that pass the tests above.</li>
        <li>Draft your one-page policy with the prompt and review it.</li>
        <li>Pick one approved tool and get the team on company sign-in.</li>
      </ul>

      <p>
        In part 2, we take the first of those tasks: pulling data out of calc
        reports and PDFs into your schedules, with a check you can trust.
      </p>
    </>
  );
}
