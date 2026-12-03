/**
 * ClassOfUnicorns — beta page on ravolution.se (/en/classofunicorns), later ClassOfUnicorns.com.
 * Copy approved by Ivan Daza, 2 Dec 2026. Prices exclude VAT.
 */
export const COU_URL = "https://ravolution.se/en/classofunicorns";
export const COU_DOMAIN = "classofunicorns.com";
/** First cohort application deadline (owner decision 3 Dec 2026). */
export const COU_DEADLINE = "15 January 2027";

export const COU_TITLE = "ClassOfUnicorns — a startup school that builds your company | Ravolution";
export const COU_DESCRIPTION =
  "A startup school run by Ravolution AB: learning platform, advisors and the TheCreator Founder Operating System. Deliver your idea; accepted students build a real startup in 3–12 months.";

export const COU_STATS = [
  { n: "12 months", t: "is the target, from idea to a launched startup" },
  { n: "8 steps", t: "each one gated by evidence, each one a lesson" },
  { n: "28 patents", t: "and 369 claims behind the studio that teaches you" },
  { n: "1 unicorn", t: "is the goal. We hope it's yours.", dark: true },
] as const;

export const COU_PLATFORMS = [
  { tag: "01 · Learning platform", h: "Entrepreneurship, step by step", p: "A short lesson for every step: why it matters, how to do it, an example and a checklist." },
  { tag: "02 · Advisor platform", h: "Teachers who are co-founders", p: "We know a lot and love to share it. Expect methods, ideas and some harsh strategic advice." },
  { tag: "03 · Startup school", h: "Your case, this semester", p: "You study your own company. Every assignment is a piece of your startup, not a made-up exercise." },
  { tag: "04 · Founder Operating System", h: "TheCreator does the heavy lifting", p: "AI agents build, research and report inside your rules and budget. MVP, pitch deck, investor outreach: all in one workspace.", gold: true },
] as const;

export const COU_PRINCIPLES = [
  ["Do", "AI agents and you do the work"],
  ["Prove", "an evidence gate before the next step"],
  ["Decide", "the AI council recommends, you approve"],
  ["Learn", "a short lesson explains the step"],
] as const;

export const COU_STEPS = [
  { tag: "Step 0 · Apply", h: "Idea brief and founder profile", gate: "accepted by the school.", lesson: "what a venture studio does, and what you own." },
  { tag: "Step 1 · Imagine", h: "Problem, customer, why you", gate: "the problem written in the customer's own words.", lesson: "finding a real problem." },
  { tag: "Step 2 · Validate", h: "Interviews, competitors, market, pricing test", gate: "a go/no-go memo.", lesson: "evidence over opinions." },
  { tag: "Step 3 · Plan", h: "Business model, MVP spec, patent and legal check", gate: "spec and risks approved.", lesson: "scope, and what not to build." },
  { tag: "Step 4 · Build MVP", h: "Agents debate, compare with the global market, then build", gate: "Build Standard checklist green, attack test on staging.", lesson: "how software gets built safely." },
  { tag: "Step 5 · Pilot", h: "First 3–5 users, ideally paying", gate: "a metric defined in advance is hit.", lesson: "paid pilots vs free trials." },
  { tag: "Step 6 · Fundraise", h: "Pitch deck, investment memo, data room, investor list", gate: "you approve every message. Nothing is sent automatically.", lesson: "how investors think." },
  { tag: "Step 7 · Grow", h: "Weekly metrics, decisions, promised vs delivered", gate: "ongoing, logged in the Trust Ledger.", lesson: "running the company." },
] as const;

/** Shown only after acceptance (not on the public page). Checkout prices: src/lib/cou-pricing.ts. */
export const COU_MODELS = [
  { share: 10, start: 39000, monthly: 14900, aiIncluded: 4900 },
  { share: 5, start: 89000, monthly: 14900, aiIncluded: 4900 },
  { share: 0, start: 149000, monthly: 14900, aiIncluded: 4900 },
] as const;
