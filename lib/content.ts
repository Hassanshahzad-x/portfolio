// Single source of truth for portfolio copy.
// Every fact and number here comes from Hassan's resume (Oct 2026) and career notes.
// Exception: the Outersuite and Folklore case studies also draw on their codebases (Oct 2026).
// Do not add metrics that are not in those sources.

import type { ArtKey } from "@/components/workflow/art";
import type { Hue } from "@/components/workflow/types";

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://muhammadhassanshahzad.netlify.app",
  name: "Hassan Shahzad",
  role: "AI Full-Stack Engineer",
  title: "Hassan Shahzad, AI Full-Stack Engineer",
  description:
    "AI full-stack engineer shipping products end to end: RAG systems, voice, payments, integrations and production backends. Founding and forward-deployed roles.",
  location: "Lahore, Pakistan",
  email: "hassanshahzad3513@gmail.com",
  links: {
    github: "https://github.com/Hassanshahzad-x",
    linkedin: "https://www.linkedin.com/in/hassanshahzad-x",
    resume: "/hassan-shahzad-resume.pdf",
  },
} as const;

export type Metric = { value: string; label: string };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  context: string;
  period?: string;
  url?: string;
  image?: string;
  summary: string;
  metrics: Metric[];
  stack: string[];
  problem: string;
  solution: string;
  contribution: string[];
  // System design snapshot: tiers left to right, from client to external systems.
  system: { tier: string; nodes: string[] }[];
  systemNote?: string;
  challenges: { title: string; body: string }[];
  results: string[];
  // Long-form case study. Optional: /work/[slug] falls back to the fields above for projects without one.
  study?: CaseStudy;
};

export type FlowStep = {
  title: string;
  art: ArtKey;
  hue: Hue;
  what: string;
  value: string;
  tech: string[];
};

export type CaseStudy = {
  type: string;
  source: string;
  // Optional one-liners beside the hero screenshot, the walkthrough and the architecture headings.
  heroCaption?: string;
  walkthroughIntro?: string;
  architectureIntro?: string;
  // Real screenshots of the product, shown under the interactive walkthrough. Never mockups.
  screens?: { title: string; body: string; value: string; image: string; alt: string; caption: string }[];
  responsibilities: string[];
  constraints: { title: string; body: string }[];
  decisions: { title: string; body: string; answers: string }[];
  flows: { id: string; label: string; intro: string; steps: FlowStep[] }[];
  architecture: {
    // Boxes on a 1040 x 470 board, grouped into labelled columns.
    columns: { label: string; x: number; w: number }[];
    nodes: { id: string; label: string; sub: string[]; x: number; y: number; w: number; h: number; accent?: boolean }[];
    // Orthogonal polyline points; the number sits at `at`. dashed = a response travelling back.
    edges: { n: number; points: [number, number][]; at: [number, number]; dashed?: boolean; both?: boolean }[];
    hops: { n: number; route: string; body: string }[];
    note?: string;
  };
  // icon: a simple-icons export name (e.g. "siStripe"). Omitted when no recognisable mark exists.
  stack: { group: string; items: { name: string; icon?: string }[] }[];
  deepDives: {
    title: string;
    problem: string;
    difficulty: string;
    approach: string[];
    tradeoff: string;
    outcome: string;
    figure?: "threshold";
  }[];
  delivered: string[];
  metricsNote: string;
  learnings: { title: string; body: string }[];
};

export const projects: Project[] = [
  {
    slug: "folklore",
    name: "Folklore",
    kind: "Interactive family memory and digital legacy",
    context: "Founding Software Engineer, contract",
    period: "Oct 2025 - May 2026",
    url: "https://folklore.la/",
    image: "/work/folklore.png",
    summary:
      "One recorded interview becomes a family heirloom. Relatives can return to a loved one's stories, ask questions, and hear answers in their cloned voice, grounded in what they actually said.",
    metrics: [
      { value: "$7K+", label: "annual recurring revenue, reported" },
      { value: "5+", label: "families, 20+ active users" },
      { value: "60+", label: "live Heirlooms" },
      { value: "6h → 90m", label: "to build and review an Heirloom" },
    ],
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Supabase",
      "FastAPI",
      "Qdrant",
      "Gemini",
      "ElevenLabs",
      "Stripe",
      "Sentry",
    ],
    problem:
      "Most family stories are never written down. Photos keep a face, not the story behind it, and a two-hour recording can only play back what was said. General-purpose AI can answer questions, but it fills gaps with confident inventions, and a made-up story about someone's own mother breaks a family's trust in the whole experience.",
    solution:
      "Folklore turns a guided 60 to 90 minute interview into an Heirloom: a private archive of that person's own words that the family can question. Answers are AI-generated from the person's recorded memories, read as text or heard in their cloned voice, and the Heirloom is built to say when a memory isn't there. Relatives join by invite and keep adding memories through a guided journal.",
    contribution: [
      "The archive: interview transcripts are cleaned, organized by speaker and indexed into a memory store of their own, so family can find a story by asking about it instead of scrubbing through audio.",
      "Grounded conversation: every question first retrieves the person's own passages, weak matches are filtered out, and with nothing to stand on the Heirloom answers with uncertainty rather than invented history.",
      "The voice: a professional voice clone of the person, a spoken conversation mode, and an encrypted audio cache so replayed answers come back instantly.",
      "Review before release: a guided creation workflow with a 25-question stress test for fabrication, wrong dates, poor recall and out-of-character answers, plus automated chat and voice checks before activation.",
      "The family layer: email invitations with viewer and admin roles, and a Memory Journal of 22 guided chapters whose entries are reviewed and added to the Heirloom.",
      "The business: a free text tier, two paid voice plans, a one-month trial and voice top-ups, with billing, trials and renewals fully automated.",
    ],
    system: [
      { tier: "Client", nodes: ["Next.js 15 app", "Memory Journal", "Admin creation wizard"] },
      { tier: "Platform", nodes: ["Supabase auth + RLS", "PostgreSQL", "Stripe webhooks + quota", "Daily trials + renewals job"] },
      { tier: "AI service", nodes: ["FastAPI RAG service", "Per-persona indexing", "Railway", "Sentry + PostHog"] },
      { tier: "Retrieval + generation", nodes: ["SentenceTransformers", "Qdrant, one collection per persona", "Gemini 2.5 Flash"] },
      { tier: "Voice", nodes: ["Speech input", "ElevenLabs voice clone", "AES-256-GCM audio cache"] },
    ],
    systemNote: "Observability: Sentry and PostHog. Stripe webhooks drive subscription state, and a daily job handles trials and renewals.",
    challenges: [
      {
        title: "Faithful, but still them",
        body: "There is a difference between replaying a memory, answering a new question from real memories, and producing something that only sounds right. Retrieval keeps each answer whole within its turn of the conversation, each Heirloom draws only on its own store, and missing memories are met with uncertainty. These reduce fabrication; they do not eliminate it.",
      },
      {
        title: "A review before a family hears it",
        body: "Each Heirloom is stress-tested on 25 questions across fabrication, emotional nuance, values, memory recall and consistency over time. Turning creation into a guided workflow was reported to cut building and reviewing an Heirloom from about 6 hours to under 90 minutes.",
      },
      {
        title: "Honest about what it is",
        body: "The voice is a clone and the answers are AI-generated, based on what the person shared. An Heirloom keeps a person's stories and some of their manner. It does not claim to capture their whole personality or to stand in for them.",
      },
      {
        title: "Private by default",
        body: "Only invited family can open an Heirloom, access is set by role and enforced by the database, cached voice audio is encrypted in private storage, and deleting an Heirloom removes its source material.",
      },
    ],
    results: [
      "A paid product with a reported $7K+ in annual recurring revenue from its voice plans",
      "Reported early usage of 20+ active users across 5+ families, with 60+ live Heirlooms",
      "Heirloom creation and review reported to fall from about 6 hours to under 90 minutes",
      "Early, real usage and initial commercial validation, not yet proof of product-market fit",
    ],
    // Sources: the Folklore codebase review (Oct 2026, see docs/FOLKLORE_CASE_STUDY.md appendix B) and Hassan's own
    // engineering write-up. Latency, cost, throughput and image-size figures are left out: no measurements survive.
    study: {
      type: "consumer subscription product",
      source: "Private client codebase",
      heroCaption: "the public site. Product screens sit behind family sign-in, so the walkthrough below follows the flows instead",
      walkthroughIntro:
        "Three workflows, step by step: how an Heirloom is built, how one question becomes a spoken answer, and what keeps it growing.",
      architectureIntro:
        "Two services: the Next.js platform owns people, access and billing; a separate Python service owns memory and retrieval.",
      responsibilities: [
        "Led full-stack development: architecture, auth, conversations, voice, admin workflows and billing",
        "Sole architect of the FastAPI retrieval service that grounds every answer",
        "Built the Heirloom creation pipeline, from transcript to stress test to activation",
        "Containerised and deployed the AI service with health checks, structured logging and error tracking",
      ],
      constraints: [
        {
          title: "Trust",
          body: "Answers must come from one person's record and admit the gaps, yet still sound like them. One fabricated story does more damage than a hundred good answers.",
        },
        {
          title: "Privacy",
          body: "Every Heirloom holds one real person's stories and voice. Memories must never cross between people, and only invited family may open them.",
        },
        {
          title: "Voice cost",
          body: "Voice is what families pay for, and speech synthesis is billed per use. Replays and slow responses both cost money.",
        },
        {
          title: "Throughput",
          body: "Each Heirloom was built and reviewed by hand, reported at about six hours each. That caps how many families the team can serve.",
        },
      ],
      decisions: [
        {
          answers: "Trust",
          title: "Answer only from the transcript, and design for “I don't know”",
          body: "Every question first retrieves the person's own passages. When nothing relevant is found, the Heirloom says so in their manner instead of guessing.",
        },
        {
          answers: "Privacy",
          title: "Isolate at the data layer, not in the prompt",
          body: "One vector collection per Heirloom and row-level security in Postgres, so isolation holds even if a query or a prompt is wrong.",
        },
        {
          answers: "Voice cost",
          title: "Treat voice as a metered, cached resource",
          body: "Paid plans carry a voice quota, and every synthesised answer is cached encrypted, so a replay never pays for synthesis twice.",
        },
        {
          answers: "Throughput",
          title: "Turn creation into a guided, gated workflow",
          body: "An admin wizard walks an Heirloom from transcript to activation, with a stress test and automated chat and voice checks before a family sees it.",
        },
      ],
      flows: [
        {
          id: "build",
          label: "Build an Heirloom",
          intro: "What happens between the interview and the moment a family can open it. Run by the team in the admin wizard.",
          steps: [
            {
              title: "Record the interview",
              art: "interview",
              hue: "coral",
              what: "A guided interview of 60 to 90 minutes over a recorded video call. The person tells their own stories in their own words.",
              value: "One session becomes the source of truth. Everything the Heirloom says later should trace back to it.",
              tech: ["Admin creation wizard"],
            },
            {
              title: "Clean and split by turn",
              art: "digest",
              hue: "lavender",
              what: "The transcript is cleaned and organised by speaker, then split along turns of the conversation, so each answer stays whole beside the question that prompted it.",
              value: "Retrieval returns complete thoughts with who said them, not fragments cut mid-sentence.",
              tech: ["FastAPI", "Python"],
            },
            {
              title: "Index into its own store",
              art: "vault",
              hue: "lavender",
              what: "Each passage is embedded (MiniLM, 384 dimensions) and written in batches into a Qdrant collection that belongs to this Heirloom alone.",
              value: "A story can be found by asking about it, and no search can reach another person's memories.",
              tech: ["SentenceTransformers", "Qdrant"],
            },
            {
              title: "Clone the voice",
              art: "clone",
              hue: "coral",
              what: "A professional voice clone is made from the interview audio.",
              value: "Answers can be heard in a familiar voice, not only read on a screen.",
              tech: ["ElevenLabs"],
            },
            {
              title: "Stress-test before launch",
              art: "gauge",
              hue: "peach",
              what: "25 AI-generated probing questions across five areas: fabrication, emotional nuance, values, specific memory recall and consistency over time. Answers are reviewed, and automated chat and voice checks must pass before activation.",
              value: "Invented memories, wrong dates and out-of-character answers are caught before a family hears them.",
              tech: ["Admin creation wizard"],
            },
            {
              title: "Activate and invite",
              art: "ask",
              hue: "mint",
              what: "The Heirloom goes live and relatives are invited by email as viewers or admins.",
              value: "Access belongs to the family, and the database, not the interface, decides who can open it.",
              tech: ["Supabase Auth", "Postgres RLS"],
            },
          ],
        },
        {
          id: "ask",
          label: "Ask a question",
          intro: "One question from a relative, followed from the conversation view to a spoken answer.",
          steps: [
            {
              title: "Ask",
              art: "question",
              hue: "mint",
              what: "A relative types or speaks a question in the conversation view.",
              value: "No timestamps to scrub. A story is found by asking about it.",
              tech: ["Next.js 15", "Speech input"],
            },
            {
              title: "Check access and quota",
              art: "keyhole",
              hue: "neutral",
              what: "The API route checks the session, the user's role on this Heirloom and, for voice, the plan's remaining quota.",
              value: "Only invited family ever reach the memory service.",
              tech: ["Supabase Auth", "RLS", "Stripe quota"],
            },
            {
              title: "Retrieve their own words",
              art: "recall",
              hue: "blue",
              what: "The question is embedded while the persona loads, in parallel. Qdrant returns the top 12 passages above a cosine floor of 0.15, re-ranked with MMR.",
              value: "The answer is built from the person's own words, with near-duplicate passages pushed aside.",
              tech: ["SentenceTransformers", "Qdrant", "MMR"],
            },
            {
              title: "Ground and generate",
              art: "answer",
              hue: "blue",
              what: "Passages reach Gemini as a context digest (speaker, timestamp, relevance score) with answering rules. If nothing cleared the floor, the prompt switches to a no-context mode that answers with uncertainty. Tokens stream back over server-sent events.",
              value: "“That's a bit hazy for me now” instead of an invented story.",
              tech: ["Gemini 2.5 Flash", "SSE"],
            },
            {
              title: "Speak it",
              art: "voice",
              hue: "cyan",
              what: "The answer is spoken in the cloned voice. The audio is encrypted and cached per message, so a replay is served from storage instead of being synthesised again.",
              value: "Replays are immediate, and a paid plan is never charged twice for the same answer.",
              tech: ["ElevenLabs", "AES-256-GCM", "Supabase Storage"],
            },
          ],
        },
        {
          id: "grow",
          label: "Family and plans",
          intro: "What keeps an Heirloom growing, and paid for, after the interview.",
          steps: [
            {
              title: "Write in the Memory Journal",
              art: "records",
              hue: "peach",
              what: "22 guided chapters on the texture of a life: favourite foods and rituals, music, books, humour, home and quirks.",
              value: "The archive keeps growing after the interview, from the people who knew the person.",
              tech: ["Next.js 15", "Postgres"],
            },
            {
              title: "Review, then index",
              art: "vectors",
              hue: "lavender",
              what: "Entries are reviewed, then added to the same per-Heirloom collection as the interview.",
              value: "New memories become answerable under the same grounding rules as the interview.",
              tech: ["FastAPI", "Qdrant"],
            },
            {
              title: "Subscribe",
              art: "payment",
              hue: "mint",
              what: "A free text tier, two paid plans that add voice, a one-month trial and one-time voice top-ups. Stripe webhooks keep subscription state current, a daily job runs trials and renewals, and families manage plans in the billing portal.",
              value: "Running a family's subscription takes no manual work from the team.",
              tech: ["Stripe Billing", "Webhooks", "Scheduled job"],
            },
          ],
        },
      ],
      architecture: {
        columns: [
          { label: "Client", x: 20, w: 190 },
          { label: "Platform", x: 280, w: 230 },
          { label: "Memory service", x: 590, w: 200 },
          { label: "Model and voice", x: 850, w: 170 },
        ],
        nodes: [
          { id: "app", label: "Family app", sub: ["Next.js 15 · React 19", "chat · voice · journal"], x: 20, y: 64, w: 190, h: 84 },
          { id: "admin", label: "Admin wizard", sub: ["create · test · activate"], x: 20, y: 300, w: 190, h: 84 },
          { id: "api", label: "Next.js API routes", sub: ["auth · quota · voice"], x: 280, y: 64, w: 230, h: 84, accent: true },
          { id: "supa", label: "Supabase", sub: ["Auth · Postgres + RLS", "private storage"], x: 280, y: 210, w: 230, h: 96 },
          { id: "stripe", label: "Stripe", sub: ["plans · trials · top-ups"], x: 280, y: 370, w: 230, h: 76 },
          { id: "rag", label: "FastAPI service", sub: ["embed · retrieve · MMR", "Docker on Railway"], x: 590, y: 64, w: 200, h: 96, accent: true },
          { id: "qdrant", label: "Qdrant", sub: ["a collection per Heirloom"], x: 590, y: 236, w: 200, h: 76 },
          { id: "gemini", label: "Gemini 2.5 Flash", sub: ["streamed answer"], x: 850, y: 64, w: 170, h: 84 },
          { id: "eleven", label: "ElevenLabs", sub: ["voice clone · TTS"], x: 850, y: 236, w: 170, h: 76 },
        ],
        edges: [
          { n: 1, points: [[210, 100], [280, 100]], at: [245, 100], both: true },
          { n: 2, points: [[395, 148], [395, 210]], at: [395, 179] },
          { n: 3, points: [[510, 96], [590, 96]], at: [550, 96] },
          { n: 4, points: [[690, 160], [690, 236]], at: [690, 198] },
          { n: 5, points: [[790, 106], [850, 106]], at: [820, 106], both: true },
          { n: 6, points: [[590, 132], [510, 132]], at: [550, 132], dashed: true },
          { n: 7, points: [[510, 142], [562, 142], [562, 345], [935, 345], [935, 312]], at: [748, 345] },
          { n: 8, points: [[395, 370], [395, 306]], at: [395, 338] },
          { n: 9, points: [[210, 342], [245, 342], [245, 132], [280, 132]], at: [245, 236] },
        ],
        hops: [
          { n: 1, route: "Family app ⇄ API routes", body: "A typed or spoken question goes in. The answer comes back as streamed text, then audio." },
          { n: 2, route: "API routes → Supabase", body: "Session and role are checked. Row-level security decides which Heirlooms a user can open, and the voice quota is read." },
          { n: 3, route: "API routes → FastAPI", body: "The question and the Heirloom's id. From the admin wizard, a cleaned transcript to index." },
          { n: 4, route: "FastAPI → Qdrant", body: "Searches only that Heirloom's collection: top 12 by cosine similarity, floor 0.15, MMR re-ranking." },
          { n: 5, route: "FastAPI ⇄ Gemini", body: "A context digest of the passages plus answering rules. Tokens stream back." },
          { n: 6, route: "FastAPI ⇢ API routes", body: "The answer streams back over server-sent events, so text appears while it is generated." },
          { n: 7, route: "API routes → ElevenLabs", body: "Answer text becomes speech in the cloned voice, encrypted into private storage and replayed from there." },
          { n: 8, route: "Stripe → Supabase", body: "Webhooks, handled by the API routes, write subscription state. A daily job runs trials and renewals." },
          { n: 9, route: "Admin wizard → API routes", body: "Create, stress-test and activate an Heirloom." },
        ],
        note: "Sentry and PostHog cover errors and product analytics across both services.",
      },
      stack: [
        {
          group: "Frontend",
          items: [
            { name: "Next.js", icon: "siNextdotjs" },
            { name: "React", icon: "siReact" },
            { name: "TypeScript", icon: "siTypescript" },
          ],
        },
        {
          group: "Backend and data",
          items: [
            { name: "Supabase", icon: "siSupabase" },
            { name: "PostgreSQL", icon: "siPostgresql" },
            { name: "FastAPI", icon: "siFastapi" },
            { name: "Python", icon: "siPython" },
          ],
        },
        {
          group: "AI and voice",
          items: [
            { name: "Gemini", icon: "/stack/gemini.svg" },
            { name: "Qdrant", icon: "siQdrant" },
            { name: "SentenceTransformers", icon: "siHuggingface" },
            { name: "ElevenLabs", icon: "siElevenlabs" },
          ],
        },
        {
          group: "Payments",
          items: [{ name: "Stripe", icon: "siStripe" }],
        },
        {
          group: "Infrastructure and monitoring",
          items: [
            { name: "Docker", icon: "siDocker" },
            { name: "Railway", icon: "siRailway" },
            { name: "Vercel", icon: "siVercel" },
            { name: "Sentry", icon: "siSentry" },
            { name: "PostHog", icon: "siPosthog" },
          ],
        },
      ],
      deepDives: [
        {
          title: "Grounding answers in what was actually said",
          problem: "Early versions answered questions the transcript never covered, and the answers sounded right.",
          difficulty:
            "The Heirloom still has to sound like the person, so the model can't just quote. And interviews are long and conversational: fixed-size chunks split answers from their questions and lose who was speaking.",
          approach: [
            "Chunk along speaker turns, so an answer stays whole and usually sits beside the question that prompted it.",
            "Retrieve the top 12 passages by cosine similarity with a floor of 0.15, then re-rank with MMR so near-duplicates don't crowd out other memories.",
            "Pass the model a context digest: each passage with its speaker, timestamp and relevance score, so it can see where every fact comes from.",
            "When nothing clears the floor, switch the prompt to an explicit no-context mode that answers with uncertainty, in the person's manner.",
          ],
          tradeoff:
            "A floor means some questions the person could have answered get “that's hazy for me” instead. For family memories, a missed answer is the better failure than an invented one.",
          outcome:
            "In the team's internal comparisons, grounded answers were reported to show about 70% fewer hallucinations than general-purpose responses to the same questions. No fixed evaluation set was kept, so treat this as directional.",
          figure: "threshold",
        },
        {
          title: "One person, one store",
          problem:
            "Folklore holds many people's memories for many families. A detail leaking from one Heirloom into another, or a relative opening a family they're not part of, would be the worst possible failure.",
          difficulty:
            "A single shared vector collection with a metadata filter works until one query forgets the filter. Prompt instructions are weaker still.",
          approach: [
            "One Qdrant collection per Heirloom, so a search physically cannot see another person's transcript.",
            "Access by email invitation with viewer and admin roles, enforced by row-level security in Postgres rather than in UI code.",
            "Cached voice audio encrypted with AES-256-GCM in private storage. Deleting an Heirloom removes its source material.",
          ],
          tradeoff:
            "Per-Heirloom collections mean more collections to create and drop, and no cross-person search. Folklore never needs one, so isolation won.",
          outcome: "Heirlooms are private by default, and isolation doesn't depend on any single query or prompt being right.",
        },
        {
          title: "Making voice fast enough, and affordable",
          problem: "Voice conversations felt slow, and every spoken answer was a paid synthesis call. Guessing at the cause wasn't working.",
          difficulty:
            "A spoken answer waits on four things in sequence: embedding, vector search, generation and speech. Without numbers, any of them could be the culprit.",
          approach: [
            "Instrument first: per-stage timing for embedding, search and generation, plus token cost, on every response.",
            "Load the persona and embed the question in parallel instead of one after the other.",
            "Stream tokens over server-sent events, so text appears before generation finishes.",
            "Cache each message's synthesised audio, encrypted, and replay it from storage instead of synthesising again. Voice plans meter usage with a quota and top-ups.",
          ],
          tradeoff: "Caching voice means storing it, so the cache is encrypted and kept in private storage rather than served from a public bucket.",
          outcome:
            "A replayed answer never calls the speech API twice. Before-and-after latency and cost figures weren't preserved, so none are quoted here.",
        },
        {
          title: "The error message that lied",
          problem: "Indexing failed on the longest interviews with “failed to connect to Qdrant”, which pointed at an outage.",
          difficulty: "Short interviews indexed fine, and the error blamed connectivity, so the obvious next step was the wrong one.",
          approach: [
            "Found the real exception: a write timeout. Every chunk of a long transcript went up in one request on the client's default timeout.",
            "Batched upserts of 256 points with an explicit timeout.",
            "Rewrote the error to name the timeout instead of blaming connectivity.",
          ],
          tradeoff: "More round trips per transcript, in exchange for indexing that scales with interview length.",
          outcome: "The longest interviews index reliably, and the next failure will say what actually happened.",
        },
      ],
      delivered: [
        "Live at folklore.la as a paid subscription product",
        "End-to-end Heirloom pipeline: interview, transcript, per-Heirloom index, voice clone, stress test, activation",
        "Grounded conversations in text and in the person's cloned voice, including a voice conversation mode",
        "Family access by invitation with viewer and admin roles, and a 22-chapter Memory Journal",
        "Self-running billing: free tier, two voice plans, trial, top-ups, webhooks and a daily renewal job",
      ],
      metricsNote:
        "Figures reported during the engagement and not re-measured since. They show real usage and early commercial validation, not product-market fit.",
      learnings: [
        {
          title: "An error message is evidence",
          body: "The indexing failure looked like an outage because the message named the wrong cause. The lesson I took into every service since: errors must say what actually happened.",
        },
        {
          title: "Measure, and keep the baseline",
          body: "Per-stage timing found where voice latency went, but I didn't save before-and-after snapshots, so I can't publish the improvement. Record the baseline before the fix, not after.",
        },
        {
          title: "Next: a fixed evaluation set",
          body: "A frozen question set per Heirloom with a scoring rubric would make the grounding claim reproducible and catch regressions when prompts or models change.",
        },
      ],
    },
  },
  {
    slug: "outersuite",
    name: "Outersuite",
    kind: "AI preconstruction platform for commercial contractors",
    context: "Softpers, Forward Deployed Engineer",
    period: "Sep 2026 - Present",
    url: "https://app.outersuite.ai",
    image: "/work/outersuite/rfp-step.jpg",
    summary:
      "Manual Estimating takes a commercial bid from approved request for proposal to priced proposal in five steps. I built the free pipeline that measures buildings from public map and LiDAR data, the durable AI passes that draft and revise a bid, and the cost breakout they feed.",
    metrics: [
      { value: "$0", label: "data cost of the default footprint and height path: OpenStreetMap + public USGS LiDAR" },
      { value: "12/16", label: "roof heights agreeing within 2 ft across two LiDAR sources, on one site" },
      { value: "2,279", label: "public LiDAR flights indexed for the fallback when the primary source has no tile" },
      { value: "7", label: "properties hand-counted as ground truth for scoring AI building readings" },
    ],
    stack: ["React", "TypeScript", "TanStack", "Leaflet", "FastAPI", "PostgreSQL", "LangGraph", "Claude", "USGS LiDAR"],
    problem:
      "Before an estimator can price exterior work on a multifamily property, they need roof area, edge lengths, wall envelope and height for every building. Those came from site visits, hand takeoffs and a paid aerial service charged per property, and pricing lived on a separate board. When a measurement changed late, every priced line that depended on it had to be found and redone by hand.",
    solution:
      "A bid moves through five gated steps: RFP, quantities, scope and assemblies, cost breakout, proposal. Approving the RFP starts a background job that outlines the buildings from OpenStreetMap and measures heights and roof pitch from public USGS LiDAR, so the map is ready when the estimator opens it. AI passes draft and revise the bid on a durable queue, every AI reading arrives as a suggestion with its source, and the server computes every dollar.",
    contribution: [
      "Five-step bid workspace: RFP, quantities (map, takeoff, measurements), scope and assemblies, cost breakout and proposal, each gated on the step before.",
      "Free property measurement: OpenStreetMap footprints, USGS 3DEP LiDAR heights and point-cloud roof pitch, with a second public LiDAR source as fallback. Nearmap AI became a paid option, used at most once per property.",
      "AI passes on a Postgres-backed worker: LangGraph pipelines that draft, revise and price a bid, survive deploys, and snapshot the bid before each run.",
      "Re-measure merge: changed quantities flow into a cost breakout an estimator has already edited, without overwriting their names, unit costs, notes or added lines.",
      "Guardrails on AI image reading: street-level frames wait for a person to keep them, readings are stored as suggestions, physical limits flag implausible ones, and a hand-count eval scores the prompts.",
    ],
    system: [
      { tier: "Estimator", nodes: ["Five-step bid workspace", "Map + measurements", "Cost breakout review"] },
      { tier: "API", nodes: ["FastAPI routes", "Pricing formula", "Re-measure merge"] },
      { tier: "Worker", nodes: ["AI pass queue", "LangGraph pipelines", "Unit-cost refresh check"] },
      { tier: "Data", nodes: ["Postgres on Supabase", "Bid snapshots", "Daily AI budget"] },
      { tier: "External", nodes: ["OpenStreetMap", "USGS 3DEP LiDAR", "Claude", "Street View"] },
    ],
    systemNote:
      "Long AI work never runs inside a web request: passes are rows in Postgres, claimed by a separate worker service.",
    challenges: [
      {
        title: "Numbers with a source",
        body: "A wrong quantity becomes a wrong price, so every measurement is marked MEASURED or ASSUMED with where it came from. A wall envelope with no measured height stays blank instead of being guessed.",
      },
      {
        title: "Agreement is not accuracy",
        body: "On one site, 12 of 16 roof heights from two independent LiDAR sources agreed within 2 ft. That shows the sources agree with each other. It is not a tape-measure accuracy figure, and none is claimed.",
      },
      {
        title: "AI work that survives a deploy",
        body: "AI passes run for minutes across several model calls. On a Postgres queue with a heartbeat and a graceful release, a restart hands a running pass to the next worker instead of killing it.",
      },
      {
        title: "Re-measuring after the estimator has edited",
        body: "Each breakout line keeps the quantity the takeoff gave it, so a re-measure updates only the lines whose quantity changed and leaves the estimator's edits in place.",
      },
    ],
    results: [
      "The five-step Manual Estimating flow, live at app.outersuite.ai",
      "A free default path for building footprints, heights and roof pitch, with Nearmap AI as a paid option",
      "Durable AI passes on a Postgres queue and a separate worker service",
      "Line-level re-measure merge into an edited cost breakout",
    ],
    study: {
      type: "B2B preconstruction platform, client engagement",
      source: "Private client codebase",
      heroCaption:
        "the RFP step of a bid after approval, running locally on demo data. Names, amounts and dates are fixtures, not customer records",
      walkthroughIntro:
        "Two workflows: the five steps an estimator takes a bid through, and the background work that measures the property and drafts the bid.",
      architectureIntro:
        "A React front end, a FastAPI API and a separate worker sharing one Postgres. Long AI work never runs inside a web request.",
      screens: [
        {
          title: "Per-building measurements",
          body: "One row per building: roof area, eave, rake, ridge and perimeter lengths and wall envelope, measured on the map. Only takeoff quantities the estimator accepted are listed, and the scope group chosen above decides what the cost breakout prices.",
          value: "Every building's figures sit in one table before anything is priced.",
          image: "/work/outersuite/measurements-table.jpg",
          alt: "Outersuite measurements tab: a table of five buildings with roof area, eave, rake, ridge and perimeter lengths and wall envelope, under scope-group filters.",
          caption: "demo data, running locally",
        },
        {
          title: "The estimating queue",
          body: "Every deal in estimating, grouped by bid step and sorted by due date, with past-due and unassigned work counted at the top.",
          value: "Bids are found by where they stand in the five steps.",
          image: "/work/outersuite/estimates.jpg",
          alt: "Outersuite estimates list: due-date counters above a table of deals grouped by estimating step, with due dates and amounts.",
          caption: "demo data: deal names and amounts are fixtures",
        },
      ],
      responsibilities: [
        "Front end and back end of the Manual Estimating workspace: 1,674 commits between 17 September and 1 December 2026",
        "Designed the free geospatial pipeline that measures buildings from OpenStreetMap and USGS LiDAR",
        "Built the AI pass system: LangGraph pipelines, the Postgres job queue and the worker service",
        "Built the re-measure merge, the breakout pricing formula and the guardrails on AI image reading",
        "Wrote the hand-count evaluation harness for AI building readings",
      ],
      constraints: [
        {
          title: "Money",
          body: "A wrong quantity becomes a wrong price. Every figure has to say where it came from, and a person's correction can never be silently replaced by AI.",
        },
        {
          title: "Data cost",
          body: "Paid aerial measurement is charged per property. Running it on every bid, including the ones the contractor will not win, does not scale.",
        },
        {
          title: "Deploys",
          body: "An AI pass runs for minutes across several model calls. Dev was deployed 11 times in 34 hours on one day, and a pass tied to a web process died with it.",
        },
        {
          title: "Late changes",
          body: "Quantities change after pricing has started. A re-measure cannot throw away what the estimator has already done to the breakout.",
        },
      ],
      decisions: [
        {
          answers: "Money",
          title: "A source on every number, suggestions instead of overwrites",
          body: "Each measurement is MEASURED or ASSUMED, with its source. AI readings of photos are stored beside the shape as suggestions, never applied to it. The server computes every dollar; the UI only groups and sums.",
        },
        {
          answers: "Data cost",
          title: "Free public data by default, paid data on request",
          body: "OpenStreetMap footprints and USGS LiDAR measure the buildings at no data cost. Nearmap AI is a button an estimator presses, at most once per property.",
        },
        {
          answers: "Deploys",
          title: "A durable queue in the database already there",
          body: "Passes are rows in Postgres, claimed by a separate worker with FOR UPDATE SKIP LOCKED. A heartbeat, a stale sweep and a release on shutdown let a pass resume from its last finished step.",
        },
        {
          answers: "Late changes",
          title: "Merge line by line, keeping the machine's figure",
          body: "Each breakout line remembers the quantity the takeoff gave it. A re-measure changes only lines whose takeoff quantity moved, and reports them as new, changed or removed.",
        },
      ],
      flows: [
        {
          id: "bid",
          label: "Five steps of a bid",
          intro: "The path an estimator takes one bid along. Each step is gated on the one before.",
          steps: [
            {
              title: "Approve the RFP",
              art: "records",
              hue: "peach",
              what: "The request for proposal is reviewed on the bid: property, account, scope groups and deal description. It cannot be approved until it has at least one scope group.",
              value: "Nothing is measured or priced until the scope is agreed, and approval starts the background measuring.",
              tech: ["React", "TanStack Router", "FastAPI"],
            },
            {
              title: "Settle the quantities",
              art: "measure",
              hue: "lavender",
              what: "Three views of one set of numbers: the map, where buildings are outlined and measured; the takeoff, where quantities read from the plan set are accepted; and a per-building measurements table.",
              value: "Every quantity shows its source and whether it was measured or assumed.",
              tech: ["Leaflet", "OpenLayers", "TanStack Query"],
            },
            {
              title: "Assemble the scope",
              art: "blueprints",
              hue: "blue",
              what: "Measurements are filed into scope groups and matched to assemblies from the cost book, with pitch and waste multipliers. An AI pass can draft the scope for the estimator to edit.",
              value: "The breakout is built from named assemblies, not free-typed lines.",
              tech: ["FastAPI", "LangGraph", "Claude"],
            },
            {
              title: "Price the breakout",
              art: "estimate",
              hue: "cyan",
              what: "Each line is priced on the server from the unit-cost book: labour and material per unit times quantity, material with purchases tax, plus equipment. Unpriced lines are counted, never treated as zero.",
              value: "The estimator sees which lines still lack a price before the total looks finished.",
              tech: ["FastAPI", "PostgreSQL"],
            },
            {
              title: "Approve, then propose",
              art: "proposal",
              hue: "coral",
              what: "The estimator approves the cost breakout, which unlocks the proposal. Change summary, RFIs and resources sit beside the steps as tabs.",
              value: "A proposal can only come from a breakout a person approved.",
              tech: ["React"],
            },
          ],
        },
        {
          id: "background",
          label: "Property and AI",
          intro: "The work behind the map and the AI drafts. Footprints, heights and pitch start the moment the RFP is approved; photo reading and AI passes run on request.",
          steps: [
            {
              title: "Find the buildings",
              art: "map",
              hue: "mint",
              what: "Building footprints around the property come from OpenStreetMap through the Overpass API. A failed lookup raises an error instead of reporting no buildings.",
              value: "Outlines at no data cost, with OpenStreetMap attribution.",
              tech: ["Overpass API", "Shapely"],
            },
            {
              title: "Measure the heights",
              art: "property",
              hue: "mint",
              what: "One STAC search per batch finds USGS 3DEP height-above-ground tiles; each cloud-optimised GeoTIFF is opened once and the roof's 85th percentile is its height. With no tile, a public point-cloud index on AWS is tried.",
              value: "Heights are MEASURED from public data, or marked ASSUMED from map tags or storeys × 10 ft.",
              tech: ["rasterio", "pystac-client", "Planetary Computer"],
            },
            {
              title: "Read the roof pitch",
              art: "gauge",
              hue: "lavender",
              what: "Roof points from COPC LiDAR point clouds give the pitch. Without them, 6/12 is assumed and labelled as assumed.",
              value: "Roof area accounts for slope instead of using the flat footprint.",
              tech: ["laspy"],
            },
            {
              title: "Look at the building",
              art: "lens",
              hue: "blue",
              what: "A free Street View metadata check comes before one billed image call. Frames wait as pending until an estimator keeps or discards them; only kept frames are read by Claude for storeys, entries, corridors and balconies.",
              value: "Readings are stored as suggestions and checked against physical limits. Doubtful ones are flagged, not changed.",
              tech: ["Street View", "Claude"],
            },
            {
              title: "Draft the bid",
              art: "queue",
              hue: "cyan",
              what: "An AI pass is queued. A LangGraph pipeline calls the same functions as the buttons, snapshots the bid first, and ends with a review of what changed.",
              value: "The estimator can see, and go back to, the bid as it was before any pass.",
              tech: ["LangGraph", "Postgres queue", "Railway worker"],
            },
          ],
        },
      ],
      architecture: {
        columns: [
          { label: "Client", x: 20, w: 190 },
          { label: "API and data", x: 280, w: 230 },
          { label: "Worker", x: 590, w: 200 },
          { label: "External services", x: 850, w: 170 },
        ],
        nodes: [
          { id: "app", label: "Estimating app", sub: ["React 19 · TanStack", "Leaflet · OpenLayers"], x: 20, y: 64, w: 190, h: 84 },
          { id: "api", label: "FastAPI", sub: ["routes · pricing · merge", "first-pass geo task"], x: 280, y: 64, w: 230, h: 84, accent: true },
          { id: "db", label: "Postgres · Supabase", sub: ["bids · shapes · snapshots", "sales.rfp_passes"], x: 280, y: 250, w: 230, h: 96 },
          { id: "worker", label: "Worker service", sub: ["LangGraph passes", "heartbeat · sweep"], x: 590, y: 250, w: 200, h: 96, accent: true },
          { id: "geo", label: "Public geodata", sub: ["OSM · USGS 3DEP"], x: 850, y: 64, w: 170, h: 76 },
          { id: "sv", label: "Street View", sub: ["metadata, then image"], x: 850, y: 164, w: 170, h: 76 },
          { id: "claude", label: "Claude", sub: ["Haiku · Sonnet · Opus"], x: 850, y: 264, w: 170, h: 76 },
        ],
        edges: [
          { n: 1, points: [[210, 106], [280, 106]], at: [245, 106], both: true },
          { n: 2, points: [[510, 96], [850, 96]], at: [690, 96], both: true },
          { n: 3, points: [[395, 148], [395, 250]], at: [395, 199], both: true },
          { n: 4, points: [[510, 298], [590, 298]], at: [550, 298], both: true },
          { n: 5, points: [[790, 302], [850, 302]], at: [820, 302], both: true },
          { n: 6, points: [[510, 132], [550, 132], [550, 202], [850, 202]], at: [700, 202] },
        ],
        hops: [
          { n: 1, route: "Estimating app ⇄ FastAPI", body: "Typed routes for every step. The UI groups and sums the breakout; every dollar comes from the server." },
          { n: 2, route: "FastAPI ⇄ public geodata", body: "On RFP approval an in-process background task fetches footprints, LiDAR heights and roof pitch, so the map is ready when Quantities opens." },
          { n: 3, route: "FastAPI ⇄ Postgres", body: "Bids, shapes, measurements and breakout lines. A snapshot of the bid is written before each AI pass." },
          { n: 4, route: "Postgres ⇄ worker", body: "The worker claims a queued pass with FOR UPDATE SKIP LOCKED, refreshes a heartbeat while it runs, and records each finished step." },
          { n: 5, route: "Worker ⇄ Claude", body: "Each pass is a LangGraph pipeline. Its steps call the same functions as the buttons, so AI edits follow the same rules as a person's." },
          { n: 6, route: "FastAPI → Street View", body: "A free metadata call first, then one billed image call. Frames wait for a person to keep them." },
        ],
        note: "The worker is its own Railway service. It polls instead of using LISTEN because the database sits behind Supabase's transaction pooler. AI calls share a daily spend ceiling kept in Postgres.",
      },
      stack: [
        {
          group: "Frontend",
          items: [
            { name: "React", icon: "siReact" },
            { name: "TypeScript", icon: "siTypescript" },
            { name: "Vite", icon: "siVite" },
            { name: "TanStack", icon: "siTanstack" },
            { name: "Zod", icon: "siZod" },
            { name: "Leaflet", icon: "siLeaflet" },
            { name: "OpenLayers", icon: "siOpenlayers" },
          ],
        },
        {
          group: "Backend and data",
          items: [
            { name: "Python", icon: "siPython" },
            { name: "FastAPI", icon: "siFastapi" },
            { name: "SQLAlchemy", icon: "siSqlalchemy" },
            { name: "Pydantic", icon: "siPydantic" },
            { name: "PostgreSQL", icon: "siPostgresql" },
            { name: "Supabase", icon: "siSupabase" },
          ],
        },
        {
          group: "AI",
          items: [
            { name: "Claude SDK", icon: "siClaude" },
            { name: "LangChain", icon: "siLangchain" },
            { name: "LangGraph", icon: "/stack/langgraph.png" },
          ],
        },
        {
          group: "Geospatial",
          items: [
            { name: "OpenStreetMap", icon: "siOpenstreetmap" },
            { name: "USGS 3DEP LiDAR", icon: "/stack/usgs.svg" },
            { name: "Nearmap AI", icon: "/stack/nearmap.png" },
            { name: "laspy", icon: "/stack/laspy.png" },
            { name: "Google Street View", icon: "siGooglemaps" },
          ],
        },
        {
          group: "Infrastructure and testing",
          items: [
            { name: "Railway", icon: "siRailway" },
            { name: "Vercel", icon: "siVercel" },
            { name: "Docker", icon: "siDocker" },
            { name: "Sentry", icon: "siSentry" },
            { name: "Vitest", icon: "siVitest" },
            { name: "pytest", icon: "/stack/pytest.svg" },
          ],
        },
      ],
      deepDives: [
        {
          title: "Measuring buildings from free public data",
          problem:
            "Exterior pricing needs a footprint and a height for every building. The paid aerial source charged per property, on every bid.",
          difficulty:
            "Public data is uneven. LiDAR tiles are missing in places, a search per building multiplies the calls, Web Mercator distances stretch away from the equator, and a missing value must never look like a measured one.",
          approach: [
            "OpenStreetMap footprints from Overpass as the default detector. A failed lookup raises instead of returning no buildings.",
            "USGS 3DEP height-above-ground rasters through Planetary Computer: one STAC search per batch, each cloud-optimised tile opened once, the roof's 85th percentile as its height.",
            "Where no tile covers the site, public EPT point clouds on AWS, found through an index of 2,279 flights, with Web Mercator distances corrected by cos(latitude): 14% at Orlando.",
            "Roof pitch from COPC point clouds. Every value is MEASURED or ASSUMED, and a wall envelope with no measured height stays blank.",
            "Geospatial libraries load lazily, so a missing one degrades a value to ASSUMED instead of failing the request.",
          ],
          tradeoff:
            "OpenStreetMap is only as complete as its community mapping, so Nearmap AI stays available as a paid button, used at most once per property.",
          outcome:
            "The default path costs nothing in data. On one site, 12 of 16 heights from the two LiDAR sources agreed within 2 ft; on another with no Planetary Computer tile, the AWS source measured 14 houses at 11.9 to 13.5 ft. That is agreement between sources, not ground-truth accuracy.",
        },
        {
          title: "AI passes that survive a deploy",
          problem:
            "An AI pass drafts or revises a bid over several model calls and can run for minutes. Inside a web process it died whenever the service restarted, and dev was deployed 11 times in 34 hours on one day.",
          difficulty:
            "A pass must not run twice, must not be lost, and must not repeat steps that already changed the bid. The database sits behind Supabase's transaction pooler, which rules out LISTEN/NOTIFY.",
          approach: [
            "Each pass is a row in sales.rfp_passes. A separate worker service claims one with UPDATE … FOR UPDATE SKIP LOCKED LIMIT 1 and polls for the next.",
            "The worker refreshes a heartbeat while it runs, and a sweep returns passes with a stale heartbeat to the queue.",
            "On SIGTERM the worker releases its pass without spending an attempt, and the next worker resumes from the last finished step.",
            "One pass per bid at a time; later ones queue. The bid is snapshotted before each pass, and a final review step lists what changed.",
            "Steps call the same functions as the buttons, so an AI edit passes the same validation as a person's, and a person's work is kept and shown to the model.",
          ],
          tradeoff:
            "Polling adds a little latency and a steady trickle of light queries, in exchange for no new infrastructure: the queue lives in the Postgres the app already uses.",
          outcome:
            "A deploy now releases a running pass to the next worker instead of killing it, and every pass leaves a snapshot the estimator can go back to.",
        },
        {
          title: "Re-measuring without losing the estimator's edits",
          problem:
            "Quantities change after pricing has begun: a building is redrawn, a height corrected. By then the breakout holds the estimator's renamed lines, unit costs, notes and added lines.",
          difficulty:
            "Regenerating the breakout throws that work away; leaving it alone prices on stale quantities. The system has to know which part of each line came from the takeoff and which from a person.",
          approach: [
            "Each line stores the machine's own length and quantity, the figures the takeoff produced.",
            "On a re-measure, template lines are recomputed by key and AI-drafted lines by their factor. Only lines whose takeoff quantity changed are touched.",
            "Names, unit costs, notes and added lines stay as the person left them. Quantity is the one field where the takeoff wins.",
            "Changes are listed as new, changed and removed, from a read keyed on the bid's revision that calls no model.",
          ],
          tradeoff:
            "Because the takeoff wins on quantity, a quantity typed by hand on a measured line does not survive a re-measure. That keeps the breakout from drifting away from the measurements behind it.",
          outcome:
            "Approving changed quantities updates only the priced lines that depend on them, with no AI involved, and shows the estimator what moved.",
        },
        {
          title: "Keeping AI image reading honest",
          problem:
            "Claude can read storeys, entries, corridors and balconies from street photos, but a confident wrong reading becomes a wrong count and a wrong price.",
          difficulty:
            "Model output varies from run to run, a photo can show the wrong building, and there was no labelled data to score against.",
          approach: [
            "Street View frames start as pending. Only frames a person keeps reach the model or the photo push to CompanyCam.",
            "Readings are stored on the bid as suggestions and given to the breakout prompt. They never change a shape.",
            "Physical limits check each reading: no balconies on a carport or a one-storey building, no stack taller than the floors, corridors 4 to 12 ft. Doubtful readings are flagged, and every change is recorded.",
            "For paving, the AI lays add and deduct shapes beside the Nearmap outline instead of editing it: footprint plus adds minus deducts.",
            "An eval harness scores prompt variants A/B, at least five runs per building under a budget cap, against hand counts for seven properties that include only walls confirmed in independent photos. It writes nothing to bids.",
          ],
          tradeoff: "Suggestions need a person to act on them, so the AI saves reading time, not review time.",
          outcome:
            "No AI reading changes a quantity without a person, and prompt changes can be scored against seven hand-counted properties.",
        },
      ],
      delivered: [
        "The five-step Manual Estimating flow, front end and back end, live at app.outersuite.ai",
        "A free default path for building footprints, heights and roof pitch, with Nearmap AI as a paid option",
        "Durable AI passes on a Postgres queue and a separate worker service",
        "Line-level re-measure merge into an edited cost breakout",
        "A hand-count eval harness for AI building readings, covering 7 properties",
      ],
      metricsNote:
        "These are engineering facts from the codebase and its evaluation notes, not business outcomes. No adoption, time-saved or win-rate figures are shown because none were measured. The 12 of 16 figure is agreement between two LiDAR sources on one site, not accuracy against a tape measure.",
      learnings: [
        {
          title: "Make “unknown” a value",
          body: "Leaving a wall envelope blank instead of guessing kept every downstream number honest, and showed the estimator what was missing instead of hiding it in a total.",
        },
        {
          title: "Use the database you have",
          body: "A Postgres queue with SKIP LOCKED covered durable AI work without new infrastructure. The hard part was the release and resume rules, not the queue.",
        },
        {
          title: "Ground truth before prompts",
          body: "Hand counts limited to walls confirmed in independent photos took longer to build than the prompts, but they turned “looks right” into a score.",
        },
      ],
    },
  },
  {
    slug: "voyajur",
    name: "Voyajur",
    kind: "Vacation rental and property management",
    context: "Softpers, Forward Deployed Engineer",
    url: "https://voyajur.com/",
    image: "/work/voyajur.png",
    summary:
      "A direct-booking site for coastal vacation homes and small inns. It sells the same nights as the channel managers hosts already use, without ever selling them twice.",
    metrics: [
      { value: "4", label: "channel managers behind one adapter contract" },
      { value: "41/41", label: "filters extracted on a 14-sentence AI search set, both runs" },
      { value: "1.8 s", label: "median AI search parse, down from 4.3 s" },
      { value: "732", label: "backend tests across 74 files" },
    ],
    stack: ["Next.js", "Express", "GraphQL", "PostgreSQL", "Prisma", "Stripe Connect", "Google Gemini"],
    problem:
      "A host's calendar already lives in a channel manager that feeds Airbnb and VRBO. A direct-booking site is only useful if it can sell the same nights without ever selling them twice, take payment, refund by policy and pay the owner, across homes and inns with very different inventory.",
    solution:
      "One Express and GraphQL backend behind a guest site and an admin console. Every channel manager implements one adapter contract, Stripe's webhook decides what is paid, and background work runs on a job queue inside the same Postgres database.",
    contribution: [
      "Architected the platform on Next.js, Express, GraphQL, PostgreSQL and Prisma.",
      "Designed the reservation domain covering bookings, payments, messaging, reviews and operations.",
      "Implemented JWT authentication, RBAC and real-time authorization.",
      "Built Stripe payments with webhooks, refunds and reconciliation.",
    ],
    system: [
      { tier: "Client", nodes: ["Next.js guest + host app"] },
      { tier: "API", nodes: ["GraphQL on Express", "JWT auth + RBAC"] },
      { tier: "Reservation domain", nodes: ["Bookings", "Payments", "Messaging", "Reviews", "Operations"] },
      { tier: "Data + async", nodes: ["PostgreSQL + Prisma", "Postgres job queue", "Real-time communication"] },
      { tier: "External", nodes: ["Stripe + Connect", "Smily", "Guesty", "Hostaway", "iCal", "Google Gemini"] },
    ],
    challenges: [
      {
        title: "Keeping channels consistent",
        body: "Smily, Guesty, Hostaway and iCal sit behind one adapter contract. Scheduled pulls, signed webhooks and outbound pushes run on a job queue in Postgres.",
      },
      {
        title: "A payment becomes one booking",
        body: "Stripe's webhook and the browser share one idempotent fulfilment function, and the booking is written under a per-property lock with a re-check.",
      },
    ],
    results: [
      "Live at voyajur.com with whole-home, room-level and whole-inn booking",
      "Payments, tiered refunds and owner payouts after check-out through Stripe Connect",
      "Inbound and outbound sync with Smily, Guesty, Hostaway and iCal",
    ],
    // Sources: the Voyajur codebase ("wavehouse": BE-Backend, BE-Frontend, BE-Admin, Dec 2026) and screenshots taken
    // from voyajur.com. Counts were taken from the code (tests, models, queues). No traffic or revenue figures exist here.
    study: {
      type: "client product · marketplace",
      source: "Private client repository",
      heroCaption: "the live home page. Hosting and admin screens sit behind sign-in",
      walkthroughIntro:
        "Three workflows step by step: booking a stay, keeping calendars in sync, and the money after check-out. Real screens from voyajur.com follow.",
      architectureIntro:
        "One Express process on Render serves the API, real-time updates and the job poller. Everything durable, the queue included, lives in one Postgres database.",
      screens: [
        {
          title: "Ask in a sentence",
          body: "The search box accepts plain language. The sentence becomes location, guests, bedrooms and amenities filters, shown as chips the guest can remove, and the Ask Voyajur panel takes follow-ups.",
          value: "Guests describe the trip once instead of learning the filter form, and every filter the AI chose stays visible.",
          image: "/work/voyajur/search.jpg",
          alt: "Voyajur search results for a plain-language query, with filter chips for Half Moon Bay, 4 adults, 2+ bedrooms and Jacuzzi, and the Ask Voyajur chat panel.",
          caption: "“two bedroom place in Half Moon Bay with a hot tub for 4 adults”",
        },
        {
          title: "Book a whole home",
          body: "A listing shows nightly price, reviews, house details and check-in times. Dates and guests produce a full price breakdown before card payment through Stripe.",
          value: "The booking is confirmed by the payment itself, so a guest who closes the tab after paying still has a booking.",
          image: "/work/voyajur/property.jpg",
          alt: "A Voyajur listing page for an oceanfront home in Moss Beach, with a photo gallery and a booking panel showing US$229 per night.",
          caption: "a single-home listing",
        },
        {
          title: "Or rooms at an inn",
          body: "Inns list room types with their own price and count. A guest can book one room, several room types for the same dates, or the entire property.",
          value: "Small inns sell rooms directly without a separate booking engine, and the whole-property option stays open while no room is taken.",
          image: "/work/voyajur/rooms.jpg",
          alt: "The room picker on a Voyajur inn listing: room types with photos, nightly prices and Select room buttons, next to the booking panel.",
          caption: "room-level booking at an inn",
        },
      ],
      responsibilities: [
        "Reservation domain: bookings, availability, rooms and cancellations",
        "Stripe payments, refunds and Stripe Connect owner payouts",
        "Channel-manager sync with Smily, Guesty, Hostaway and iCal",
        "Background jobs, real-time updates, and auth with JWT sessions and roles",
      ],
      constraints: [
        {
          title: "Sync",
          body: "Availability changes on Airbnb, VRBO and in the channel manager while a guest is checking out here. Each provider has its own API, auth and webhook format, and some hosts only offer an iCal feed.",
        },
        {
          title: "Money",
          body: "Guests pay up front, the cancellation tier decides what comes back, and owners get their share minus a commission. A refund after an owner was paid has to be recovered, not just recorded.",
        },
        {
          title: "Inventory",
          body: "Some listings are a single home. Others are inns where each room type can be booked on its own, several at once, or the whole property together.",
        },
        {
          title: "Search",
          body: "Guests type sentences like “two bedrooms in Half Moon Bay with a hot tub for four”. A filter form makes them translate that themselves.",
        },
      ],
      decisions: [
        {
          answers: "Sync",
          title: "One adapter contract for every channel manager",
          body: "Smily, Guesty, Hostaway and iCal implement the same interface for availability, rates and bookings. Sync, webhooks and outbound pushes are written once against it.",
        },
        {
          answers: "Money",
          title: "Stripe's webhook decides what is paid",
          body: "One idempotent fulfilment function, reached from the webhook and the browser, turns a captured payment into a booking. Owners are paid through Stripe Connect only after check-out.",
        },
        {
          answers: "Inventory",
          title: "Booking scope is part of the data",
          body: "Every booking is UNIT, ROOM or WHOLE_PROPERTY, with room lines for multi-room stays. Availability, pricing and channel pushes all read the scope.",
        },
        {
          answers: "Search",
          title: "AI returns filters, not results",
          body: "Google Gemini turns a sentence into the same filters the search form uses, from a closed vocabulary. If the model fails, a deterministic parser takes over.",
        },
      ],
      flows: [
        {
          id: "book",
          label: "Book a stay",
          intro: "From a guest's sentence to a confirmed booking that closes the same nights on every channel.",
          steps: [
            {
              title: "Ask in a sentence",
              art: "search",
              hue: "blue",
              what: "The guest types what they want. Google Gemini maps it onto the property query's own filters, using only property types and amenities that exist in the database, and the result shows as removable chips.",
              value: "No invented amenity can return an empty page, and the guest can see and undo every choice the AI made.",
              tech: ["Google Gemini", "Zod", "GraphQL"],
            },
            {
              title: "Pick a home, rooms or the inn",
              art: "listing",
              hue: "mint",
              what: "A home is booked whole. At an inn the guest picks one or more room types, or the whole property. The booking records its scope: UNIT, ROOM or WHOLE_PROPERTY.",
              value: "Homes and inns share one booking flow, and availability is checked against the right inventory.",
              tech: ["Next.js", "Prisma"],
            },
            {
              title: "Pay by card",
              art: "payment",
              hue: "lavender",
              what: "The server prices the stay and creates a Stripe PaymentIntent. The amount is re-derived from the database, never taken from the browser.",
              value: "A tampered client cannot change what a stay costs.",
              tech: ["Stripe"],
            },
            {
              title: "Confirmed exactly once",
              art: "shield",
              hue: "peach",
              what: "Stripe's webhook and the browser both report success. Both call one fulfilment function keyed on the PaymentIntent, which writes booking and payment in one transaction under a per-property lock, re-checking the dates inside it.",
              value: "A paid stay becomes one booking, even when both reports land in the same second or the guest closes the tab.",
              tech: ["Stripe webhooks", "PostgreSQL"],
            },
            {
              title: "Calendars close",
              art: "calendar",
              hue: "cyan",
              what: "A confirmed booking queues one outbound push per active integration, retried up to five times with backoff. Voyajur also publishes an iCal feed per property.",
              value: "The nights stop being sellable elsewhere. Outbound push sits behind a switch, turned on per environment once verified against the live account.",
              tech: ["Job queue", "Smily", "iCal"],
            },
          ],
        },
        {
          id: "sync",
          label: "Stay in sync",
          intro: "How availability, rates and bookings from a host's channel manager reach Voyajur, and what happens when a provider misbehaves.",
          steps: [
            {
              title: "Connect a channel manager",
              art: "connect",
              hue: "blue",
              what: "An integration links a property to Smily, Guesty, Hostaway or an iCal URL. Every provider implements the same adapter interface.",
              value: "Sync logic is written once, and a new provider is one adapter file.",
              tech: ["TypeScript", "Adapter interface"],
            },
            {
              title: "Pull on a schedule",
              art: "queue",
              hue: "lavender",
              what: "A repeating job per integration pulls availability into blocked dates, rates into rate plans and bookings into the calendar, and writes a sync log.",
              value: "Voyajur's calendar converges on the channel manager even if a webhook is lost.",
              tech: ["Job queue", "Prisma"],
            },
            {
              title: "Webhooks between runs",
              art: "channels",
              hue: "peach",
              what: "Provider webhooks are checked against the integration's secret, stored as rows, and processed by a worker.",
              value: "A slow provider call never holds the HTTP response, and a failed event can be read and retried.",
              tech: ["Express", "Job queue"],
            },
            {
              title: "Tokens that rotate",
              art: "keyhole",
              hue: "coral",
              what: "Smily's refresh token rotates on every use, so refreshes take a Postgres advisory lock and save the new pair in the same transaction. A dead token marks the account for re-authorisation, and a missing scope stops retries.",
              value: "Two jobs refreshing at once cannot lock the host's account out.",
              tech: ["PostgreSQL advisory lock"],
            },
            {
              title: "History operators can read",
              art: "records",
              hue: "neutral",
              what: "The admin console shows each integration with its sync history.",
              value: "When a calendar looks wrong, operators can see what was pulled and when before anyone opens the code.",
              tech: ["Next.js admin"],
            },
          ],
        },
        {
          id: "money",
          label: "After the stay",
          intro: "Refunds, owner payouts, and what happens when the two collide.",
          steps: [
            {
              title: "Refund by policy",
              art: "timer",
              hue: "peach",
              what: "Each listing carries a cancellation tier: FLEXIBLE, MODERATE, LIMITED or FIRM. The tier and the date decide what a cancelling guest gets back.",
              value: "Refunds follow the published policy, not a judgment call.",
              tech: ["Stripe refunds"],
            },
            {
              title: "Pay the owner after check-out",
              art: "host",
              hue: "mint",
              what: "A daily job pays owners their share through Stripe Connect, minus the platform commission, and only for stays that have checked out.",
              value: "Owners are paid without manual work, and a cancellation never has to claw back money that already left.",
              tech: ["Stripe Connect", "Job queue"],
            },
            {
              title: "Recover a late refund",
              art: "shield",
              hue: "coral",
              what: "If a refund lands after payout, the transfer is reversed where Stripe allows it. Where it does not, admins are alerted.",
              value: "No refund silently comes out of the platform's pocket.",
              tech: ["Stripe Connect"],
            },
          ],
        },
      ],
      architecture: {
        columns: [
          { label: "Clients", x: 20, w: 180 },
          { label: "API · Render", x: 270, w: 230 },
          { label: "Supabase", x: 570, w: 190 },
          { label: "External", x: 830, w: 190 },
        ],
        nodes: [
          { id: "guest", label: "Guest site", sub: ["Next.js 16 · MapLibre", "search · book · host"], x: 20, y: 64, w: 180, h: 84 },
          { id: "admin", label: "Admin console", sub: ["Next.js 16", "operators · staff"], x: 20, y: 200, w: 180, h: 84 },
          {
            id: "api",
            label: "Express API",
            sub: ["Apollo GraphQL · JWT", "graphql-ws · Socket.IO", "webhook routes", "iCal export feed"],
            x: 270,
            y: 64,
            w: 230,
            h: 150,
            accent: true,
          },
          { id: "poller", label: "Job poller", sub: ["PgQueue · 5 queues", "7 workers · backoff"], x: 270, y: 300, w: 230, h: 96, accent: true },
          { id: "pg", label: "PostgreSQL", sub: ["Prisma · 56 models", "advisory locks"], x: 570, y: 236, w: 190, h: 84 },
          { id: "jobs", label: "jobs table", sub: ["the queue, same DB", "at-least-once"], x: 570, y: 356, w: 190, h: 84 },
          { id: "gemini", label: "Google Gemini", sub: ["filters, not results"], x: 830, y: 64, w: 190, h: 70 },
          { id: "stripe", label: "Stripe", sub: ["PaymentIntents", "Connect payouts"], x: 830, y: 170, w: 190, h: 84 },
          { id: "pms", label: "Channel managers", sub: ["Smily · Guesty", "Hostaway · iCal"], x: 830, y: 300, w: 190, h: 84 },
        ],
        edges: [
          { n: 1, points: [[200, 100], [270, 100]], at: [235, 100], both: true },
          { n: 2, points: [[200, 242], [235, 242], [235, 150], [270, 150]], at: [235, 196] },
          { n: 3, points: [[500, 96], [830, 96]], at: [665, 96], both: true },
          { n: 4, points: [[500, 196], [830, 196]], at: [665, 196], both: true },
          { n: 5, points: [[470, 214], [470, 278], [570, 278]], at: [520, 278], both: true },
          { n: 6, points: [[500, 380], [570, 380]], at: [535, 380], both: true },
          { n: 7, points: [[500, 338], [830, 338]], at: [665, 338], both: true },
        ],
        hops: [
          {
            n: 1,
            route: "Guest site ⇄ Express API",
            body: "GraphQL over HTTPS, live updates over graphql-ws and Socket.IO. Sessions use 15-minute access tokens with rotating refresh cookies.",
          },
          { n: 2, route: "Admin console → Express API", body: "The same API. Roles are GUEST, STAFF and ADMIN, and resolvers check ownership per listing." },
          {
            n: 3,
            route: "Express API ⇄ Google Gemini",
            body: "A guest's sentence plus the real vocabulary of property types and amenities. Filters come back, validated by Zod. Any failure falls back to a regex parser.",
          },
          {
            n: 4,
            route: "Express API ⇄ Stripe",
            body: "PaymentIntents and refunds go out. Signed webhooks come back, and one idempotent function turns a captured payment into a booking.",
          },
          {
            n: 5,
            route: "Express API ⇄ PostgreSQL",
            body: "Prisma on Supabase. Booking and payment are written in one transaction under a per-property advisory lock.",
          },
          {
            n: 6,
            route: "Job poller ⇄ jobs table",
            body: "Due jobs are claimed with a guarded PENDING → ACTIVE update. Workers run sync, outbound pushes, emails, notifications and the daily Stripe Connect payouts.",
          },
          {
            n: 7,
            route: "Workers ⇄ channel managers",
            body: "Scheduled pulls bring availability, rates and bookings in, and confirmed bookings go out. Provider webhooks land on the API, are stored, then worked here.",
          },
        ],
        note: "No Redis: the queue is a Postgres table and GraphQL pub/sub is in memory, which holds because there is one instance. Email goes through Resend.",
      },
      stack: [
        {
          group: "Frontend",
          items: [
            { name: "Next.js", icon: "siNextdotjs" },
            { name: "React", icon: "siReact" },
            { name: "TypeScript", icon: "siTypescript" },
            { name: "Tailwind CSS", icon: "siTailwindcss" },
            { name: "MapLibre", icon: "siMaplibre" },
          ],
        },
        {
          group: "Backend",
          items: [
            { name: "Node.js", icon: "siNodedotjs" },
            { name: "Express", icon: "siExpress" },
            { name: "GraphQL", icon: "siGraphql" },
            { name: "Socket.IO", icon: "siSocketdotio" },
            { name: "Zod", icon: "siZod" },
          ],
        },
        {
          group: "Data",
          items: [
            { name: "PostgreSQL", icon: "siPostgresql" },
            { name: "Prisma", icon: "siPrisma" },
            { name: "Supabase", icon: "siSupabase" },
          ],
        },
        {
          group: "Payments and integrations",
          items: [
            { name: "Stripe", icon: "siStripe" },
            { name: "Smily", icon: "/stack/smily.png" },
            { name: "Guesty", icon: "/stack/guesty.png" },
            { name: "Hostaway", icon: "/stack/hostaway.png" },
            { name: "Resend", icon: "siResend" },
            { name: "OpenStreetMap", icon: "siOpenstreetmap" },
          ],
        },
        { group: "AI", items: [{ name: "Google Gemini", icon: "/stack/gemini.svg" }] },
        {
          group: "Infrastructure and testing",
          items: [
            { name: "Render", icon: "siRender" },
            { name: "Vercel", icon: "siVercel" },
            { name: "Vitest", icon: "siVitest" },
            { name: "Pino", icon: "siPino" },
          ],
        },
      ],
      deepDives: [
        {
          title: "Channel sync without double bookings",
          problem:
            "A night sold on Voyajur has to close on Airbnb and VRBO, and a night sold there has to close here, across four providers with different APIs, auth and webhook formats.",
          difficulty:
            "Providers fail, rate-limit and retry their own webhooks. Smily's refresh tokens rotate on every refresh, so two processes refreshing at once can lock the account out for good.",
          approach: [
            "Inbound: one repeating sync job per integration pulls availability into blocked dates, rates into rate plans and bookings into the calendar, and writes a sync log the admin can read. Signed webhooks fill the gap between runs.",
            "Outbound: a confirmed booking creates one sync row per active integration, unique on booking and integration, pushed by a worker with five attempts and backoff. Voyajur also publishes an iCal feed per property.",
            "Smily tokens refresh under a Postgres advisory lock with a re-check, and the rotated pair is saved in the same transaction. A dead refresh token marks the account needs_reauth, and a missing OAuth scope stops retries.",
          ],
          tradeoff:
            "Single-room bookings at an inn are not pushed yet. The inns' integrations point at whole-inn rentals, so a room push would block the entire inn. Room bookings stay Voyajur-only until a channel partner provides room-level mapping.",
          outcome:
            "Four providers sit behind one adapter contract, and a new one is a single file. Outbound push sits behind a master switch, so it can be turned on per environment once verified against the live account.",
        },
        {
          title: "A payment that can only become one booking",
          problem:
            "Stripe's webhook and the guest's browser both report a successful payment, often within the same second, and Stripe retries webhooks it thinks failed.",
          difficulty:
            "Two paths racing can create two bookings, a tampered client can claim a different price, and the dates can be taken between payment and confirmation.",
          approach: [
            "One fulfilment function serves both paths, keyed on the PaymentIntent id, so a repeat finds the existing booking.",
            "Amounts are re-derived from the database and checked against what Stripe actually captured, never read from PaymentIntent metadata.",
            "Booking and payment are written in one transaction that takes pg_advisory_xact_lock on the property and re-checks for overlapping stays inside it.",
            "Owners are paid by a daily Stripe Connect job only after check-out. A refund after payout reverses the transfer where Stripe allows it and alerts admins where it does not.",
          ],
          tradeoff:
            "Paying owners after check-out delays their money by the length of the stay. In return, a cancellation never has to claw back money that already left the platform.",
          outcome:
            "The webhook is the authoritative path and the browser call is a shortcut, so closing the tab after paying still confirms the booking. Fulfilment, payouts and refund recovery each have their own test suites.",
        },
        {
          title: "Replacing Redis with a queue in Postgres",
          problem:
            "Background work (channel sync, outbound pushes, confirmation emails, notifications, payouts) ran on Bull, which needed a Redis instance next to the database.",
          difficulty:
            "Workers and resolvers already called Bull's API, and the replacement still had to give retries with backoff, delayed jobs, idempotent job ids, schedules and recovery from a crash mid-job.",
          approach: [
            "PgQueue implements the exact subset of Bull's API the code used, so no call site changed. Every job is a row in a jobs table.",
            "A poller claims a due job with an updateMany from PENDING to ACTIVE, so only the tick whose update counts one row runs it.",
            "Repeating jobs are one self-rearming row. A stale-lock sweep returns jobs stuck in ACTIVE for five minutes to the queue, which makes delivery at-least-once.",
            "Each queue sets its own policy: payouts get a single attempt because the daily job picks them up again, outbound pushes get five.",
          ],
          tradeoff:
            "The count-checked claim is only correct with one poller. Several instances would need SELECT … FOR UPDATE SKIP LOCKED, and the in-memory GraphQL pub/sub that replaced Redis pub/sub would need a shared transport.",
          outcome:
            "Redis left the stack. Five queues and seven workers run on the same Postgres that holds the data, with failed jobs kept and readable for debugging.",
        },
        {
          title: "AI search that cannot break search",
          problem: "Turn a guest's sentence into filters the property query already understands.",
          difficulty:
            "A model will invent an amenity like “Hot Tub” that matches zero listings, which reads as a broken site. Model names get retired, and a request shape that suits one model can be rejected by the next.",
          approach: [
            "The model gets a closed vocabulary: real property types and amenities from the database, with anything outside it dropped.",
            "Google Gemini's response schema is generated from the same Zod schema that validates the reply, so the two cannot drift apart.",
            "No key, an outage or a malformed reply each fall back to a deterministic regex parse. Requests are rate-limited per client.",
            "Thinking is set to minimal. Filter extraction does not need reasoning, and the default level once spent the whole output budget and returned nothing.",
          ],
          tradeoff:
            "Catching every failure kept search up but also hid one. When Google retired gemini-2.5-flash, every search quietly ran on the regex parser for weeks. The model now comes from configuration.",
          outcome:
            "On 14 hard guest sentences, 2 runs each, minimal thinking extracted 41 of 41 filters in both runs with a 1.8 s median, against 4.3 s at the default level.",
        },
      ],
      delivered: [
        "Live at voyajur.com with whole-home, room-level and whole-inn booking",
        "Card payments, refunds by cancellation tier, platform commission and automatic owner payouts after check-out",
        "Inbound and outbound sync with Smily, Guesty, Hostaway and iCal, plus an iCal export per property",
        "Redis removed: queues, schedules and real-time delivery run on Postgres and the API process",
        "Digital guidebooks with per-stay access and paid extras, built and tested in the codebase",
      ],
      metricsNote:
        "Counts taken from the codebase in December 2026. AI search figures come from a 14-sentence test set run twice. This is a private client product, so no traffic or revenue figures are published.",
      learnings: [
        {
          title: "A silent fallback needs an alarm",
          body: "Degrading gracefully kept search working through a retired model, and also hid the failure for weeks. Next: count fallback parses and alert when the rate jumps.",
        },
        {
          title: "Write down the ceiling",
          body: "One instance made the Postgres queue and in-memory pub/sub simple and correct. The code names what breaks when that changes, so scaling out starts from a known list, not an incident.",
        },
        {
          title: "Next: room-level channel mapping",
          body: "Inn rooms are sold on Voyajur only. A read-only SiteMinder Channels Plus integration against its test system is the first step toward room-level sync.",
        },
      ],
    },
  },
  {
    slug: "vynsite",
    name: "Vynsite",
    kind: "Automotive dealership SaaS",
    context: "Softpers, Forward Deployed Engineer",
    period: "Apr - Jun 2026",
    url: "https://vynsite.com/",
    image: "/work/vynsite.png",
    // Sources: the Vynsite backend and frontend repositories and their git history (reviewed Nov 2026). Scope is
    // limited to what Hassan's own commits show; auth, 2FA, admin, deal maker and the frontends were teammates' work.
    summary:
      "A multi-tenant platform where car dealerships price inventory against the market, see which cars shoppers actually engage with, and run a customer loyalty program. I built the backend for valuation, engagement analytics, AI pricing and search, and loyalty.",
    metrics: [
      { value: "3", label: "OpenAI features shipped: pricing advice, plain-English search, insight summaries" },
      { value: "10", label: "weighted shopper actions behind the engagement score" },
      { value: "12", label: "Prisma schema migrations authored" },
      { value: "6", label: "composite indexes added in a query-performance pass" },
    ],
    stack: ["Express", "TypeScript", "PostgreSQL", "Prisma", "OpenAI API", "MarketCheck API"],
    problem:
      "A dealership keeps asking three questions: is each car priced right for the local market, which cars are shoppers really interested in, and will this customer come back? The answers lived in third-party valuation sites, raw page-view counts and loyalty spreadsheets. And because many dealerships share one platform, none of them may see another's customers or inventory.",
    solution:
      "Vynsite puts inventory, shopper engagement and loyalty on one multi-tenant platform. Each car is valued from market comparables, shopper behaviour on vehicle pages becomes a score and a short list of alerts, AI suggests prices and answers plain-English inventory searches, and loyalty miles are earned with dealer approval.",
    contribution: [
      "MarketCheck valuation: comparables-first pricing with a fallback, a price rank, and a stored payload behind every number.",
      "Event-sourced engagement tracking, scoring and nightly aggregation in a dedicated Express module.",
      "OpenAI features: cached pricing advice, natural-language inventory search with a heuristic fallback, and hash-gated insight summaries.",
      "Loyalty earning, approvals, tiers and perks, and atomic vehicle-purchase rewards.",
      "Duplicate-aware customer matching and consent-based transfers between dealerships.",
      "A query-performance pass, and session storage that survives restarts.",
    ],
    system: [
      { tier: "Client", nodes: ["Dealer portal", "Customer portal", "Vehicle page tracker"] },
      { tier: "API", nodes: ["Express", "Passport sessions + roles", "Rate limiting"] },
      { tier: "Modules", nodes: ["Inventory + valuation", "Engagement", "AI", "Loyalty", "Customer match"] },
      { tier: "Data", nodes: ["PostgreSQL + Prisma", "In-process event bus + cron"] },
      { tier: "Providers", nodes: ["MarketCheck", "OpenAI", "NHTSA, EPA, Google", "Resend"] },
    ],
    challenges: [
      {
        title: "One engagement number on every screen",
        body: "Raw events from anonymous shoppers, one scoring path, and a nightly rollup, so the list, the card and competitor rows agree.",
      },
      {
        title: "Market values that aren't quietly wrong",
        body: "Removed silent provider defaults that pulled valuations low, and skip rather than guess when an input is missing.",
      },
    ],
    results: [
      "Valuation, engagement analytics, AI pricing and search, and loyalty shipped on the shared backend",
      "Customers move between dealerships only with their consent",
    ],
    study: {
      type: "B2B SaaS for car dealerships, team engagement",
      source: "Private client codebase",
      heroCaption: "the live customer portal sign-in. Dealer screens sit behind accounts, so the walkthrough below is drawn from the implementation",
      walkthroughIntro: "Three paths through the backend I built, from a car arriving on the lot to a decision on the dealer dashboard.",
      architectureIntro: "An Express monolith with in-process background work, one Postgres database, and a ring of external data providers.",
      responsibilities: [
        "Backend engineer on a five-person team. My work ran from April to June 2026",
        "Owned inventory valuation: the MarketCheck integration, imports and per-vehicle change history",
        "Designed and built the event-sourced engagement pipeline, from tracking endpoint to nightly rollup",
        "Built the OpenAI features: pricing advice, plain-English inventory search and insight summaries",
        "Built loyalty earning, approvals and tiers, and the cross-dealership customer transfer flow",
      ],
      constraints: [
        {
          title: "Tenant isolation",
          body: "Each dealership's customers and inventory are private to it, yet the same person can buy from several dealerships.",
        },
        {
          title: "Anonymous traffic",
          body: "Engagement comes from shoppers who never sign in. The tracking endpoint is public, so it has to absorb abuse and never reveal whether an id exists.",
        },
        {
          title: "Third-party data",
          body: "Market values come from MarketCheck. Its required inputs and defaults decide whether a valuation is right, and a wrong one raises no error.",
        },
        {
          title: "AI cost and trust",
          body: "Model calls cost money and time, and a dealer who sees one invented insight stops reading them.",
        },
      ],
      decisions: [
        {
          answers: "Tenant isolation",
          title: "Move customers by consent, not by lookup",
          body: "A dealer who finds a customer at another dealership sees a minimal preview and can request a transfer. The customer approves by email, and the move runs in one transaction.",
        },
        {
          answers: "Anonymous traffic",
          title: "Log raw events, derive everything else",
          body: "An append-only event log plus one session row per visit, behind a rate-limited endpoint that always answers 204. Scores and charts are computed from it, so the formula can change without losing history.",
        },
        {
          answers: "Third-party data",
          title: "Never guess a provider input",
          body: "Comparables run only with a real VIN, mileage and dealership ZIP. Otherwise the basic price endpoint, or no valuation at all. A missing number is better than a wrong one.",
        },
        {
          answers: "AI cost and trust",
          title: "Rules decide, the model writes",
          body: "Deterministic rules choose which car needs attention and why. The model only phrases it, and runs again only when the rule's inputs change. Pricing advice comes back as JSON and is cached per vehicle.",
        },
      ],
      flows: [
        {
          id: "price",
          label: "Price a car",
          intro: "From a vehicle landing in inventory to a pricing suggestion on the dealer's screen.",
          steps: [
            {
              title: "Vehicle lands",
              art: "cars",
              hue: "peach",
              what: "A dealer adds a car by hand, by bulk import, or through a scheduled CSV or XML feed. Every create, update, import and valuation is published as an inventory event.",
              value: "Downstream work (valuation, insights, the live dashboard) reacts to changes instead of polling for them.",
              tech: ["Express", "RxJS"],
            },
            {
              title: "Value from comparables",
              art: "gauge",
              hue: "peach",
              what: "MarketCheck's comparables endpoint returns a market price, MSRP and comparable listings, and a 0 to 1 price rank is computed from their price stats. The basic price endpoint is the fallback.",
              value: "The dealer sees where the car sits against similar cars nearby, not a single opaque number.",
              tech: ["MarketCheck API"],
            },
            {
              title: "Keep the history",
              art: "records",
              hue: "neutral",
              what: "Every field edit is written to a per-vehicle change log. A price change also clears the cached AI advice so it can't go stale.",
              value: "Anyone can see who changed a price, from what, and when.",
              tech: ["Prisma", "PostgreSQL"],
            },
            {
              title: "AI price advice",
              art: "carPicks",
              hue: "mint",
              what: "gpt-4o-mini gets year, make, model, trim, mileage, price, MSRP, cost, market value and loan-to-value, and returns JSON with a suggested price and a short reason. The result is cached on the vehicle row.",
              value: "Lower, hold or higher, with a 2% dead-band so a trivial gap reads as hold.",
              tech: ["OpenAI gpt-4o-mini", "JSON mode"],
            },
            {
              title: "Live on the dashboard",
              art: "dealerA",
              hue: "blue",
              what: "Inventory changes stream to the open dashboard over server-sent events, filtered to the dealer's own dealership.",
              value: "A valuation or import shows up without a refresh.",
              tech: ["Server-sent events"],
            },
          ],
        },
        {
          id: "demand",
          label: "Read demand",
          intro: "What an anonymous shopper does on a vehicle page, and how it becomes a reason to act.",
          steps: [
            {
              title: "Shopper visits",
              art: "visitor",
              hue: "blue",
              what: "The vehicle page records views, photo swipes, scroll depth, the payment calculator, trade-in input and lead forms, and sends them in batches of up to 50.",
              value: "Intent, not just traffic: a payment calculation says more than a page view.",
              tech: ["Public REST endpoint"],
            },
            {
              title: "Event log",
              art: "queue",
              hue: "blue",
              what: "One transaction appends the events and upserts a session row per visit with its duration and deepest scroll. Unknown dealer and vehicle pairs are dropped, and the caller always gets 204.",
              value: "A complete record to compute from, and nothing for a scraper to learn.",
              tech: ["PostgreSQL", "Raw SQL", "Throttler"],
            },
            {
              title: "Engagement score",
              art: "lens",
              hue: "lavender",
              what: "Ten weighted actions over the last 30 days, from a page view (1 point) to a lead (10), divided by page views and scaled to 0 to 100.",
              value: "One number per car that the list, the card and competitor rows all agree on.",
              tech: ["SQL aggregates"],
            },
            {
              title: "Nightly rollup",
              art: "calendar",
              hue: "neutral",
              what: "At 02:00 each day's events are rolled into a per-vehicle daily aggregate. An admin endpoint backfills any date.",
              value: "History charts read small daily rows instead of scanning raw events.",
              tech: ["@nestjs/schedule"],
            },
            {
              title: "Inventory alerts",
              art: "digest",
              hue: "peach",
              what: "Each active used car is checked against six prioritized rules (Aging Unit, High Views / No Leads, Engagement Down, Weak Market Position, High Interest, Pricing Opportunity) and gets at most one alert.",
              value: "A short list of cars to reprice, promote or follow up, highest priority first.",
              tech: ["Rule engine"],
            },
          ],
        },
        {
          id: "loyalty",
          label: "Keep the customer",
          intro: "A customer entered at the counter, matched, rewarded, and shown one consistent tier.",
          steps: [
            {
              title: "Dealer enters a customer",
              art: "dealerB",
              hue: "mint",
              what: "Staff type a name plus an email or phone. Email is trimmed and lower-cased and the phone cut to its last 10 digits before any comparison.",
              value: "Formatting differences don't hide a real match.",
              tech: ["class-validator"],
            },
            {
              title: "Match check",
              art: "search",
              hue: "lavender",
              what: "Existing customers at the same dealership come back first, ranked. Eight ordered rules, strongest first, decide whether someone already exists elsewhere.",
              value: "No duplicate customers, at this dealership or across the platform.",
              tech: ["Rule engine"],
            },
            {
              title: "Transfer by consent",
              art: "keyhole",
              hue: "coral",
              what: "A match at another dealership returns a minimal preview and a 10-minute match handle. The customer approves through an emailed link valid for 7 days; a decline starts a 30-day cooldown.",
              value: "A customer changes dealerships only when they say yes.",
              tech: ["Tokenized links", "Resend"],
            },
            {
              title: "Miles awarded",
              art: "payment",
              hue: "mint",
              what: "Service visits, referrals and purchases earn miles that wait for dealer approval, or auto-approve after a set number of hours. A purchase marks the car sold, adds it to the customer's garage and writes the miles in one transaction.",
              value: "Rewards that cost the dealer money stay under the dealer's control.",
              tech: ["Prisma transactions", "Hourly cron"],
            },
            {
              title: "One tier everywhere",
              art: "shield",
              hue: "neutral",
              what: "The tier is resolved live from the mile balance against one global set of bands, never read from a stored column.",
              value: "The dashboard, the redeem tab and the perks list always show the same tier.",
              tech: ["Single resolver"],
            },
          ],
        },
      ],
      architecture: {
        columns: [
          { label: "Clients", x: 20, w: 180 },
          { label: "Platform", x: 260, w: 220 },
          { label: "Data", x: 540, w: 200 },
          { label: "External services", x: 800, w: 220 },
        ],
        nodes: [
          { id: "dealer", label: "Dealer portal", sub: ["React SPA · live updates"], x: 20, y: 64, w: 180, h: 72 },
          { id: "customer", label: "Customer portal", sub: ["loyalty · garage"], x: 20, y: 150, w: 180, h: 72 },
          { id: "tracker", label: "Vehicle pages", sub: ["anonymous events"], x: 20, y: 236, w: 180, h: 72 },
          {
            id: "api",
            label: "Express API",
            sub: ["sessions · roles · rate limits", "inventory · valuation", "engagement · AI", "loyalty · customer match", "billing · leads · deals"],
            x: 260,
            y: 64,
            w: 220,
            h: 226,
            accent: true,
          },
          { id: "jobs", label: "In-process jobs", sub: ["RxJS inventory events", "02:00 engagement rollup", "hourly mile approvals"], x: 260, y: 330, w: 220, h: 116, accent: true },
          { id: "feeds", label: "Dealer feeds", sub: ["CSV / XML via SFTP, S3"], x: 540, y: 64, w: 200, h: 76 },
          { id: "pg", label: "PostgreSQL", sub: ["on Supabase", "Prisma 7 · 64 models", "session store"], x: 540, y: 250, w: 200, h: 150 },
          { id: "openai", label: "OpenAI", sub: ["gpt-4o-mini · JSON mode"], x: 800, y: 64, w: 220, h: 76 },
          { id: "mc", label: "MarketCheck", sub: ["comparables · price"], x: 800, y: 160, w: 220, h: 76 },
          { id: "prov", label: "Vehicle data", sub: ["NHTSA · EPA · Google"], x: 800, y: 256, w: 220, h: 76 },
          { id: "resend", label: "Resend", sub: ["email · delivery webhooks"], x: 800, y: 352, w: 220, h: 76 },
        ],
        edges: [
          { n: 1, points: [[200, 100], [260, 100]], at: [230, 100], both: true },
          { n: 2, points: [[200, 186], [260, 186]], at: [230, 186], both: true },
          { n: 3, points: [[200, 272], [260, 272]], at: [230, 272] },
          { n: 4, points: [[540, 102], [480, 102]], at: [510, 102] },
          { n: 5, points: [[480, 270], [540, 270]], at: [510, 270], both: true },
          { n: 6, points: [[370, 290], [370, 330]], at: [370, 310] },
          { n: 7, points: [[480, 388], [540, 388]], at: [510, 388] },
          { n: 8, points: [[480, 180], [770, 180], [770, 102], [800, 102]], at: [640, 180] },
          { n: 9, points: [[770, 180], [770, 198], [800, 198]], at: [785, 198] },
          { n: 10, points: [[770, 198], [770, 294], [800, 294]], at: [785, 294] },
          { n: 11, points: [[480, 230], [755, 230], [755, 390], [800, 390]], at: [640, 230], both: true },
        ],
        hops: [
          { n: 1, route: "Dealer portal ⇄ API", body: "Requests on a session cookie. Inventory changes stream back over server-sent events, filtered to the dealer's dealership." },
          { n: 2, route: "Customer portal ⇄ API", body: "Mile balance, tier, perks and garage, through the same session auth." },
          { n: 3, route: "Vehicle pages → API", body: "Public event batches of up to 50, rate-limited to 60 requests a minute per IP, always answered with 204." },
          { n: 4, route: "Dealer feeds → API", body: "Scheduled CSV and XML inventory drops from SFTP or S3, parsed and upserted as vehicles." },
          { n: 5, route: "API ⇄ PostgreSQL", body: "Prisma for domain data, raw SQL for event upserts and windowed aggregates. Sessions live here too, so a restart doesn't sign anyone out." },
          { n: 6, route: "API → jobs", body: "Every inventory create, update, import and valuation is published on an RxJS subject." },
          { n: 7, route: "Jobs → PostgreSQL", body: "The nightly engagement rollup, hourly auto-approval of pending miles, and AI insight summaries written back to the vehicle." },
          { n: 8, route: "API → OpenAI", body: "Pricing advice, plain-English search and insight summaries, all as JSON, each with a fallback when the call fails." },
          { n: 9, route: "API → MarketCheck", body: "Comparables first, basic price as fallback. Endpoint, status and raw payload are stored with each valuation." },
          { n: 10, route: "API → vehicle data", body: "VIN decoding and safety ratings from NHTSA, fuel economy from EPA, geocoding and GA4 from Google." },
          { n: 11, route: "API ⇄ Resend", body: "Transactional email out, signed delivery webhooks back." },
        ],
        note: "Accent marks where my work sat. Auth and two-factor sign-in, admin, the deal maker, vehicle-data integrations and the frontends were built by teammates.",
      },
      stack: [
        {
          group: "Frontend (team)",
          items: [
            { name: "React", icon: "siReact" },
            { name: "TypeScript", icon: "siTypescript" },
            { name: "Vite", icon: "siVite" },
            { name: "Tailwind CSS", icon: "siTailwindcss" },
            { name: "shadcn/ui", icon: "siShadcnui" },
            { name: "TanStack Query", icon: "siReactquery" },
            { name: "Zod", icon: "siZod" },
          ],
        },
        {
          group: "Backend",
          items: [
            { name: "Node.js", icon: "siNodedotjs" },
            { name: "Express", icon: "siExpress" },
            { name: "Passport", icon: "siPassport" },
            { name: "RxJS", icon: "siReactivex" },
          ],
        },
        {
          group: "Data and storage",
          items: [
            { name: "PostgreSQL", icon: "siPostgresql" },
            { name: "Prisma", icon: "siPrisma" },
            { name: "Supabase", icon: "siSupabase" },
          ],
        },
        {
          group: "AI and market data",
          items: [
            { name: "OpenAI", icon: "/stack/openai.mono.svg" },
            { name: "MarketCheck", icon: "/stack/marketcheck.svg" },
          ],
        },
        {
          group: "Integrations",
          items: [
            { name: "NHTSA vPIC", icon: "/stack/nhtsa.svg" },
            { name: "fueleconomy.gov", icon: "/stack/fueleconomy.ico" },
            { name: "Google Maps", icon: "siGooglemaps" },
            { name: "Google Analytics", icon: "siGoogleanalytics" },
            { name: "Resend", icon: "siResend" },
          ],
        },
        {
          group: "Hosting and testing",
          items: [
            { name: "Render", icon: "siRender" },
            { name: "Vercel", icon: "siVercel" },
            { name: "Jest", icon: "siJest" },
          ],
        },
      ],
      deepDives: [
        {
          title: "One engagement number on every screen",
          problem:
            "Dealers saw engagement in three places: the inventory list, the vehicle card and competitor rows. The old system bumped a few daily counters, so it couldn't say how long anyone stayed or how far they scrolled, and the three places disagreed.",
          difficulty:
            "The data comes from anonymous browsers hitting a public endpoint, in batches and out of order. And each screen had grown its own query over a different source and time window.",
          approach: [
            "Replaced the counters with an append-only event log (view, photo, scroll, start deal, payment calculator, trade-in, lead, heartbeat, session end) plus one session row per visit.",
            "Heartbeats upsert the session in the same transaction as the events: ON CONFLICT on the session id, duration overwritten, scroll depth kept with GREATEST so a late heartbeat can't shrink it.",
            "Hardened the public endpoint: at most 50 events per batch, 60 requests a minute per IP, the dealer and vehicle pair checked against a 5-minute cache, bad pairs dropped silently, 204 on every outcome.",
            "One scoring path: ten weighted actions per page view, scaled to 0 to 100. A shared window helper and one batch query feed the list, the card and competitor rows.",
            "A 02:00 cron rolls each day into a per-vehicle aggregate for charts, with an admin endpoint to backfill any date.",
          ],
          tradeoff:
            "Scoring from raw events costs more at read time than reading a counter; a composite index on the event table came in the later performance pass. The validation cache lives in process memory, so each API instance keeps its own.",
          outcome: "The list, the card and competitor rows report the same score, and every score can be explained action by action.",
        },
        {
          title: "Market values that aren't quietly wrong",
          problem: "Dealers price against MarketCheck valuations, and valuations were coming back low with no error.",
          difficulty:
            "The integration filled missing inputs with defaults: trim “Base”, ZIP 90210, mileage 1. Each one produced a plausible, wrong number. Test rows with future model years were also leaking into comparables.",
          approach: [
            "Made the comparables endpoint primary (market price, MSRP, comparable count, price stats) and the basic price endpoint the fallback, with a 0 to 1 price rank computed from the comparables.",
            "Removed every biasing default. Comparables are skipped when VIN, ZIP or mileage is missing, trim is left out when unknown, and basic price retries without the VIN on a decode error.",
            "Capped comparable model years at next year, and exposed the matching criteria (year and mileage tolerance, radius) so the UI can show what “comparable” means.",
            "Stored endpoint, status and raw payload with each valuation, redacted the API key from failure logs, and stamped a valuation type so a re-run could retry only the rows that failed.",
          ],
          tradeoff: "Some cars now show no comparables valuation instead of a guessed one. In a pricing tool, missing is the better failure than wrong.",
          outcome: "Valuations come only from real inputs, and each one traces back to the endpoint and payload that produced it.",
        },
        {
          title: "Moving a customer between dealerships without leaking them",
          problem:
            "A customer belongs to one dealership, but people move and buy elsewhere. Dealers entering an existing customer were creating duplicates, at their own dealership or at another.",
          difficulty:
            "Isolation means one dealer must not browse another's customers. Matching has to survive formatting differences, a transfer needs the customer's consent, and two decisions can race.",
          approach: [
            "Normalize first, then run eight match rules in order, strongest first, so the recorded reason is the strongest signal.",
            "Duplicates at the dealer's own dealership come first: ranked, the top two or three shown, or exactly one when the identity is certain.",
            "A match elsewhere returns a minimal preview and a single-use match handle that expires in 10 minutes, so a transfer request can only follow a real search.",
            "The customer approves or declines through a tokenized email link valid for 7 days. A decline starts a 30-day cooldown.",
            "Approval runs in one transaction behind a conditional update on a still-pending request, so a second decision gets a conflict instead of a double move.",
          ],
          tradeoff:
            "A move starts the customer at the new dealership's default tier with a fresh mile balance. Simpler and safer than merging loyalty ledgers across tenants, at the cost of the customer's history.",
          outcome: "Dealers stop creating duplicates, and a customer changes dealerships only when they agree to.",
        },
        {
          title: "AI summaries without paying for noise",
          problem: "Dealers wanted one sentence on each car that needs attention. Calling a model on every inventory change is slow, costly and noisy.",
          difficulty:
            "Inventory changes in bursts (one feed import touches hundreds of rows), each summary must match the current numbers, and a model asked to find problems will find some.",
          approach: [
            "An RxJS subject publishes every inventory change. The same stream drives server-sent events to the dealer UI, filtered by dealership.",
            "An insight service subscribes and runs a deterministic rule evaluator first. The model only phrases the facts of the rule that fired.",
            "The rule's inputs are bucketed and hashed with SHA-256. Same hash, no model call, so one extra page view doesn't regenerate a summary.",
            "Work runs through a serial promise queue, so bulk imports neither burst the rate limit nor interleave writes.",
            "Later reworked into six prioritized alerts. Alerts that would need history the system doesn't track were left out rather than approximated.",
          ],
          tradeoff:
            "The event bus, queue and caches live in process, which is right for one API instance. Several instances would need Redis pub/sub or a job queue.",
          outcome: "Each flagged car gets at most one alert, highest priority first, and the model runs only when the facts behind it change.",
        },
      ],
      delivered: [
        "MarketCheck valuation with comparables, fallback, price rank and stored payloads",
        "Inventory import, per-vehicle change log and live inventory updates over SSE",
        "Event-sourced engagement tracking, weighted score and nightly rollup",
        "AI pricing advice, plain-English inventory search and insight summaries",
        "Six prioritized inventory alerts on the dealer dashboard",
        "Loyalty earning, dealer approvals with optional auto-approve, tier perks and annual coupons",
        "Vehicle-purchase rewards: sold status, garage entry and miles in one transaction",
        "Duplicate-aware customer matching and consent-based transfers between dealerships",
        "Dealer billing snapshot and two package tiers",
        "Performance pass: N+1 billing queries batched, 6 composite indexes, env-gated slow-query logging",
        "Postgres-backed sessions with a working Remember me",
      ],
      metricsNote:
        "Counts come from the repository's code and git history (reviewed Nov 2026). No production usage or latency figures were recorded, so none are quoted. Vynsite is live, and the team kept shipping after my part ended in June 2026.",
      learnings: [
        {
          title: "Stored derived state goes stale",
          body: "A customer's tier was saved once at enrollment and read on some screens, while others computed it from miles, so two tabs showed different tiers. Now one resolver computes it from the source every time.",
        },
        {
          title: "A default is a silent guess",
          body: "Every placeholder sent to MarketCheck returned a believable number. I now treat a missing input as a reason to skip, not something to fill in.",
        },
        {
          title: "Next: work that survives scale-out",
          body: "The event bus, insight queue and caches assume one API instance. Moving them to Redis pub/sub or a job queue is the step before running more than one.",
        },
      ],
    },
  },
];

// Smaller builds. Facts are limited to the resume, so these case studies are shorter on purpose.
export const moreProjects: Project[] = [
  {
    slug: "hilo-atos",
    name: "Hilo ATOS",
    kind: "Aviation training and operations platform",
    context: "Softpers, Forward Deployed Engineer",
    summary:
      "A multi-tenant platform for aviation training and operations, with Claude-assisted scheduling and documents.",
    metrics: [
      { value: "Multi-tenant", label: "training and operations" },
      { value: "Claude", label: "scheduling and document assistance" },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe Connect", "AWS S3", "SendGrid", "Google Calendar", "Claude"],
    problem:
      "Training operations span scheduling, payments, documents, email and FAA data, for several organizations on one platform, in whichever hosting environment they run.",
    solution:
      "A multi-tenant Next.js and PostgreSQL platform with a portable backend, integrations for payments, storage, email, calendars and FAA data, and Claude for scheduling and document assistance.",
    contribution: [
      "Architected the multi-tenant platform on Next.js, TypeScript and PostgreSQL.",
      "Built a portable backend that runs in both serverless and traditional environments.",
      "Integrated Stripe Connect, AWS S3, SendGrid, Google Calendar and FAA data sources.",
      "Delivered AI-powered scheduling and document assistance with Anthropic Claude.",
    ],
    system: [
      { tier: "Client", nodes: ["Next.js + TypeScript", "Multi-tenant"] },
      { tier: "Backend", nodes: ["Portable backend", "Serverless or traditional"] },
      { tier: "Data + AI", nodes: ["PostgreSQL", "Claude: scheduling + documents"] },
      { tier: "Integrations", nodes: ["Stripe Connect", "AWS S3", "SendGrid", "Google Calendar", "FAA data"] },
    ],
    challenges: [
      {
        title: "One backend, two hosting models",
        body: "The backend is portable: the same code runs in serverless and traditional environments.",
      },
    ],
    results: [
      "Payments, storage, email, calendars and FAA data integrated into one platform",
      "AI scheduling and document assistance with Anthropic Claude",
    ],
  },
  {
    slug: "wordley",
    name: "Wordley.ai",
    kind: "AI NLP analyzer",
    context: "Personal project",
    url: "https://wordleyai.netlify.app/",
    image: "/work/wordley.png",
    summary: "NLP analyzer for sentiment, tone, emotion, summaries and entities. 120+ users in its first month.",
    metrics: [{ value: "120+", label: "users in the first month" }],
    stack: ["React", "FastAPI", "Hugging Face", "Open-source LLMs"],
    problem:
      "Sentiment, tone, emotion, a summary and named entities are five separate analyses. Running them one by one is slow.",
    solution:
      "One React interface over a FastAPI backend that runs Hugging Face and open-source models for all five.",
    contribution: [
      "Built the React frontend and the FastAPI backend.",
      "Wired Hugging Face and open-source LLMs for sentiment, tone, emotion, summarization and entity extraction.",
    ],
    system: [
      { tier: "Client", nodes: ["React app"] },
      { tier: "API", nodes: ["FastAPI"] },
      { tier: "Models", nodes: ["Hugging Face", "Open-source LLMs"] },
      { tier: "Output", nodes: ["Sentiment", "Tone", "Emotion", "Summary", "Entities"] },
    ],
    challenges: [],
    results: ["120+ users in the first month"],
  },
  {
    slug: "recaller",
    name: "Recaller",
    kind: "AI knowledge base",
    context: "Personal project",
    url: "https://recallerai.netlify.app/",
    image: "/work/recaller.png",
    summary: "AI knowledge base with contextual Q&A and summaries over uploaded documents.",
    metrics: [],
    stack: ["React", "Flask", "Vector embeddings", "Similarity search", "DeepSeek"],
    problem: "Answers buried in uploaded documents are slow to find by reading.",
    solution:
      "Documents are embedded as vectors. A question retrieves the most similar passages, and DeepSeek answers or summarizes from them.",
    contribution: [
      "Built the React frontend and the Flask backend.",
      "Implemented vector embeddings and similarity search over uploaded documents.",
      "Used DeepSeek for contextual Q&A and summarization.",
    ],
    system: [
      { tier: "Client", nodes: ["React app", "Document upload"] },
      { tier: "API", nodes: ["Flask"] },
      { tier: "Retrieval", nodes: ["Vector embeddings", "Similarity search"] },
      { tier: "Generation", nodes: ["DeepSeek"] },
      { tier: "Output", nodes: ["Contextual Q&A", "Summaries"] },
    ],
    challenges: [],
    results: ["Contextual Q&A and summarization over uploaded documents"],
  },
  {
    slug: "safelinks",
    name: "Safelinks",
    kind: "Temporary-link microservice",
    context: "Personal project",
    url: "https://safelinks.netlify.app/",
    image: "/work/safelinks.png",
    summary: "Temporary-link microservice with token-based access and automatic expiry.",
    metrics: [],
    stack: ["Node.js", "Express", "Redis", "Firestore", "Docker", "Cloud Run"],
    problem: "A shared link should only work for people holding its token, and should stop working on its own.",
    solution:
      "An Express service issues token-protected links that expire automatically, backed by Redis and Firestore and deployed on Google Cloud Run.",
    contribution: [
      "Built the Node.js and Express service.",
      "Implemented token-based access and automatic expiration.",
      "Containerized it with Docker and deployed it on Google Cloud Run.",
    ],
    system: [
      { tier: "Client", nodes: ["Web app"] },
      { tier: "Service", nodes: ["Node.js + Express", "Token-based access", "Automatic expiry"] },
      { tier: "Data", nodes: ["Redis", "Firestore"] },
      { tier: "Runtime", nodes: ["Docker", "Google Cloud Run"] },
    ],
    challenges: [],
    results: ["Secure temporary links with automatic expiration, live on Google Cloud Run"],
  },
  {
    slug: "respoon",
    name: "Respoon",
    kind: "Community food-sharing platform",
    context: "Personal project",
    url: "https://respoon.netlify.app/",
    image: "/work/respoon.png",
    summary: "Food-sharing platform with location-based discovery and real-time chat.",
    metrics: [],
    stack: ["React", "Flask", "PostgreSQL", "Socket.IO"],
    problem: "Food that someone wants to share is only useful to people nearby who hear about it in time.",
    solution:
      "Geolocation-based discovery shows what is shared nearby, and real-time chat over Socket.IO connects the people involved.",
    contribution: [
      "Built the React frontend and the Flask and PostgreSQL backend.",
      "Implemented geolocation-based discovery with filtering and pagination.",
      "Built real-time chat with Socket.IO.",
    ],
    system: [
      { tier: "Client", nodes: ["React app", "Geolocation discovery", "Filters + pagination"] },
      { tier: "API", nodes: ["Flask API", "Socket.IO chat"] },
      { tier: "Data", nodes: ["PostgreSQL"] },
    ],
    challenges: [],
    results: ["Geolocation discovery, real-time chat, filtering and pagination"],
  },
];

export const allProjects = [...projects, ...moreProjects];

export const capabilities = [
  {
    name: "AI engineering",
    thesis: "Retrieval first, generation second. A model answers from your data or it does not answer.",
    proof: "RAG with chunking, embeddings, MMR re-ranking and persona-aware prompts. Claude, Gemini and OpenAI features in production, streamed over SSE.",
    tools: ["Qdrant", "SentenceTransformers", "Claude", "Gemini", "OpenAI"],
  },
  {
    name: "Backend and systems",
    thesis: "Push slow work to queues, keep money in Decimal, and let webhooks drive state.",
    proof: "FastAPI and Express services. Redis queues, Pub/Sub pipelines, webhooks, RBAC, 2FA and multi-tenant isolation.",
    tools: ["FastAPI", "Express", "PostgreSQL", "Redis", "GraphQL"],
  },
  {
    name: "Product engineering",
    thesis: "Own the whole path from schema to billing, because that is where products break.",
    proof: "Shipped auth, admin, Stripe subscriptions and metered quotas, and 7-system integrations for startups.",
    tools: ["Next.js", "Supabase", "Stripe", "Salesforce"],
  },
  {
    name: "Frontend",
    thesis: "Interfaces for real work: maps, takeoffs, streaming chat and voice.",
    proof: "Interactive geospatial takeoffs on Leaflet and OpenLayers, streaming assistants, real-time apps.",
    tools: ["React", "TypeScript", "TanStack Query", "Leaflet"],
  },
  {
    name: "Cloud and infrastructure",
    thesis: "Small images, structured logs, health checks. Production should tell you what is wrong.",
    proof: "Docker on Railway and Cloud Run, GCP Cloud Functions and Pub/Sub, Sentry and PostHog.",
    tools: ["Docker", "GCP", "Railway", "Vercel", "Sentry"],
  },
] as const;

// Roles and bullets verbatim from the resume. Do not summarize.
export type Role = {
  company: string;
  url: string;
  logo: string;
  role: string;
  period: string;
  type: string;
  about?: string;
  groups: { title?: string; slug?: string; bullets: string[] }[];
};

export const experience: Role[] = [
  {
    company: "Softpers",
    url: "https://softpers.com/",
    logo: "/logos/softpers.svg",
    role: "Software Engineer | Forward Deployed Engineer",
    period: "Sep 2025 - Present",
    type: "Full-time",
    groups: [
      {
        title: "Outersuite: Construction Proposals & Cost Estimation",
        slug: "outersuite",
        bullets: [
          "Made a zero-cost geospatial pipeline the default for building measurement, using OSM building footprints and USGS 3DEP LiDAR for building tracing and height extraction, with paid Nearmap AI kept as an opt-in used at most once per property. Built interactive takeoff workflows on top of it using TypeScript, Leaflet, OpenLayers and TanStack Query.",
          "Built Claude-powered estimating features: AI passes that draft a bid's scope, RFIs, submittals and cost breakout from the client's bid documents (PDF, XLSX, DOCX) as structured output, bid overviews and change summaries, an AI unit-cost picker, and batched CSI-division classification of the unit-cost book, each landing as a suggestion an estimator accepts.",
        ],
      },
      {
        title: "Vynsite: Automotive Dealership & Customer Engagement",
        slug: "vynsite",
        bullets: [
          "Architected a multi-tenant automotive SaaS platform using Express, TypeScript, PostgreSQL, and Prisma for dealership operations, loyalty, referrals, inventory, and lead management.",
        ],
      },
      {
        title: "Voyajur: Vacation Rental & Property Management",
        slug: "voyajur",
        bullets: [
          "Engineered a Postgres job queue, real-time communication, and channel-manager integrations for Smily, Guesty, Hostaway, and iCal.",
        ],
      },
      {
        title: "Hilo ATOS: Aviation Training & Operations Platform",
        slug: "hilo-atos",
        bullets: [
          "Architected a multi-tenant aviation training and operations platform using Next.js, TypeScript, and PostgreSQL, with a portable backend that runs in both serverless and traditional environments.",
        ],
      },
    ],
  },
  {
    company: "Folklore",
    url: "https://folklore.la/",
    logo: "/logos/folklore.png",
    role: "Founding Software Engineer",
    period: "Oct 2025 - May 2026",
    type: "Contract",
    about:
      "Folklore (formerly Echotree) is an AI-powered memory and legacy platform that turns a person's stories, voice, and personality into an interactive digital Heirloom that loved ones can talk to and learn from.",
    groups: [
      {
        title: "Folklore: Interactive Family Memory & Digital Legacy",
        slug: "folklore",
        bullets: [
          "Architected and built a production AI platform that converts interview transcripts into voice-enabled conversational personas, serving 20+ active users, supporting 5+ client families, and powering 60+ live AI personas.",
          "Solely architected and developed a standalone FastAPI-based RAG microservice using Qdrant, SentenceTransformers, and Google Gemini API, reducing hallucinations by 70% compared to general-purpose AI responses.",
          "Implemented real-time conversational and voice experiences using speech-to-text, ElevenLabs TTS, and encrypted audio caching (AES-256-GCM), reducing voice response latency by 65% and lowering TTS infrastructure costs by 45%.",
        ],
      },
    ],
  },
  {
    company: "Arrivy",
    url: "https://www.arrivy.com/",
    logo: "/logos/arrivy.png",
    role: "Software Development Engineer - I",
    period: "Feb 2025 - Aug 2025",
    type: "Full-time",
    about:
      "Arrivy is a field service coordination platform that streamlines customer communication, crew management, and operational logistics in real time.",
    groups: [
      {
        bullets: [
          "Developed and deployed Google Cloud Functions and Pub/Sub pipelines to enable real-time crew attendance tracking, logging schedules, and work hours with high reliability and a scalable architecture.",
          "Leveraged Redis queues to run background tasks asynchronously, implementing caching to cut user-facing latency by over 60% during PDF processing.",
          "Implemented dynamic PDF generation and compression pipelines using puppeteer and ghostscript4js libraries, optimizing the process and reducing PDF sizes by 80% without loss in quality.",
        ],
      },
    ],
  },
  {
    company: "Educative",
    url: "https://www.educative.io/",
    logo: "/logos/educative.png",
    role: "Technical Content Engineer",
    period: "Jul 2023 - Jan 2025",
    type: "Full-time",
    groups: [
      {
        bullets: [
          "Curated React and Node.js technical content and hands-on projects covering REST APIs, databases, authentication, and production deployment, improving learner engagement and course completion.",
          "Contributed to AI mock interviewers through prompt engineering, model testing, and feedback optimization across multiple ML models.",
          "Integrated Generative AI and LLMs into coding widgets for real-time mentorship, while building Docker-based browser environments for thousands of concurrent users, increasing engagement by 25%.",
        ],
      },
    ],
  },
];
