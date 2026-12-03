/**
 * The ClassOfUnicorns course: one short lesson per step (about three minutes each).
 * Draft by Claude, 3 Dec 2026, for Ivan Daza to review and extend with his own experience.
 * Published at /en/classofunicorns/learn/<slug>; lessons 0 and 1 are also on the applicant page.
 */
export type Lesson = {
  slug: string;
  step: number;
  tag: string;
  title: string;
  description: string;
  why: string;
  how: readonly string[];
  example: string;
  checklist: readonly string[];
  gate: string;
};

export const COU_LESSONS: readonly Lesson[] = [
  {
    slug: "venture-studio-what-you-own",
    step: 0,
    tag: "Lesson 0 · 3 min",
    title: "What a venture studio does, and what you own",
    description: "Who does what and who owns what when you build a startup with a venture studio, before you sign anything.",
    why: "Before you join, you should know exactly who does what and who owns what. Most founder–partner conflicts start with assumptions that were never written down.",
    how: [
      "A venture studio co-builds companies. Ravolution brings the platform, the method, AI agents, advisors and, where it fits, patents and brand work.",
      "You lead the company. You make the decisions that matter, and the company is registered in your name.",
      "In ClassOfUnicorns you choose how to pay: more up front and a smaller share for the school, or less up front and a larger share. With the 0% model you keep everything.",
      "Everything that is promised is logged in TheCreator, so both sides can see what was delivered.",
    ],
    example:
      "Two founders split a company 50/50 on a handshake. A year later one has done most of the work. With roles, shares and commitments written down from day one, that conversation never becomes a conflict.",
    checklist: [
      "I know which cost model I would choose, and why",
      "I know what I am expected to do myself each week",
      "I have read the agreement before I sign it",
    ],
    gate: "Accepted by the school.",
  },
  {
    slug: "finding-a-real-problem",
    step: 1,
    tag: "Lesson 1 · 3 min",
    title: "Finding a real problem",
    description: "How to find a startup problem people will pay to solve, and write it in your customer's own words.",
    why: "Most startups fail because they build something nobody needs badly enough to pay for. The first gate in the course is a problem written in your customer's own words.",
    how: [
      "Talk to people who have the problem, not to friends who like your idea.",
      "Ask about the last time it happened: what they did, what it cost them, what they tried. Not whether they would use your product.",
      "Write down their exact words. If you can't quote a customer, you don't have the problem yet, only a guess.",
      "Look for pain that already costs time or money today. That is what people pay to remove.",
    ],
    example:
      "\"Would you use an app for receipts?\" gets a polite yes. \"When did you last need a receipt you couldn't find?\" gets a story: \"Last month, for a warranty claim. I lost 2,000 kronor.\" The story is evidence; the yes is not.",
    checklist: [
      "I have spoken to at least five people who have the problem",
      "I can quote at least three of them",
      "I know what the problem costs them today",
    ],
    gate: "The problem written in the customer's own words.",
  },
  {
    slug: "validate-a-startup-idea",
    step: 2,
    tag: "Lesson 2 · 3 min",
    title: "Validating your idea: evidence over opinions",
    description: "How to validate a startup idea with interviews, competitors, market size and a pricing test before you build.",
    why: "Validation decides whether the next months are worth spending. Opinions are free and usually polite; evidence costs the customer something, like time, a signature or money.",
    how: [
      "Run at least ten structured interviews and score how often the problem comes up and how much it hurts.",
      "Map the alternatives people use today, including spreadsheets and doing nothing. That is your real competition.",
      "Size the market from the bottom up: how many customers you can reach, times what they would pay. Not a percentage of a big number.",
      "Test the price before the product: a landing page with a price, a pre-order or a letter of intent.",
    ],
    example:
      "Fifty people say \"great idea\". Three sign a letter of intent at 500 kronor a month. The three are the validation; the fifty are noise.",
    checklist: [
      "I have at least ten interviews written up",
      "I know the three main alternatives and why they fall short",
      "At least one customer has committed something: time, a signature or money",
    ],
    gate: "A go/no-go memo backed by evidence.",
  },
  {
    slug: "plan-what-not-to-build",
    step: 3,
    tag: "Lesson 3 · 3 min",
    title: "Planning the MVP: what not to build",
    description: "How to scope a minimum viable product, check patents and GDPR early, and set a build plan you can actually deliver.",
    why: "Most first versions are too big. Every feature you leave out is time you get back for customers, and every risk you find on paper is cheaper than one you find in production.",
    how: [
      "Write the one job the MVP must do for the customer, and cut everything that doesn't serve it.",
      "Check early whether your idea can be protected. A patent search before you publish can be worth more than a feature.",
      "List what personal data you will handle and why. GDPR by design is cheaper than GDPR afterwards.",
      "Agree the business model now: who pays, how much, how often.",
    ],
    example:
      "A founder wants accounts, chat, payments and an admin panel. The customer only needs a weekly report. The MVP becomes the report, built in two weeks instead of three months.",
    checklist: [
      "The MVP does one job, in one sentence",
      "I know what personal data I handle, and why",
      "I know whether there is something worth protecting with a patent",
    ],
    gate: "Specification and risks approved.",
  },
  {
    slug: "build-an-mvp-safely",
    step: 4,
    tag: "Lesson 4 · 3 min",
    title: "Building the MVP safely",
    description: "How AI agents and advisors build a startup MVP to a real security standard, with tests, checks and an attack test before launch.",
    why: "Speed without safety becomes expensive the day you have real customers. Investors and enterprise buyers ask about security early; a product built to a standard answers before they ask.",
    how: [
      "AI agents propose and debate solutions, compare them with what exists globally, and build in small, reviewed steps.",
      "Every change is tested, and automated checks look for leaked secrets, vulnerable dependencies and insecure code.",
      "The product follows the Ravolution Build Standard: ISO 27001-aligned security, GDPR by design, on certified infrastructure.",
      "Before launch, the staging version is attacked on purpose to find what a real attacker would find.",
    ],
    example:
      "An automated check finds an API key committed to the code a week before launch. It is revoked in ten minutes. Found after launch, it could have cost the company its customers' trust.",
    checklist: [
      "Every change is reviewed and tested",
      "The security checks run on every change",
      "The attack test on staging is done and its findings are fixed",
    ],
    gate: "Build Standard checklist green and attack test on staging passed.",
  },
  {
    slug: "paid-pilots-vs-free-trials",
    step: 5,
    tag: "Lesson 5 · 3 min",
    title: "Paid pilots vs free trials",
    description: "Why a small paid pilot with one agreed metric beats a free trial, and how to set one up with your first customers.",
    why: "A free trial proves interest. A paid pilot proves value. Investors know the difference, and so do you after the first invoice.",
    how: [
      "Start with three to five pilot customers who have the problem most.",
      "Agree one metric in advance that decides whether the pilot worked, for example 20% fewer returns.",
      "Charge something, even a small amount. Payment changes how seriously both sides take it.",
      "Meet weekly, measure, and write down what you learn. The log is your proof.",
    ],
    example:
      "Ten free trials end with \"interesting, let's talk next quarter\". Three paid pilots at 5,000 kronor end with two renewals and a reference customer.",
    checklist: [
      "I have three to five pilot customers",
      "The success metric was agreed before the pilot started",
      "At least one pilot is paid",
    ],
    gate: "A metric defined in advance is hit.",
  },
  {
    slug: "how-investors-think",
    step: 6,
    tag: "Lesson 6 · 3 min",
    title: "How investors think",
    description: "What investors look for in an early-stage startup, and how a deck, an investment memo and a data room built from evidence make the raise easier.",
    why: "Investors buy risk reduction. Every claim you can back with evidence removes a reason to say no.",
    how: [
      "Lead with the problem and the proof that customers pay to solve it, not with the technology.",
      "Build the deck and the investment memo from the evidence you already logged: interviews, pilots, metrics.",
      "Keep a data room ready: company documents, agreements, financials, product and security.",
      "Target investors who invest at your stage and in your sector. Write each message yourself; nothing is sent automatically.",
    ],
    example:
      "Two founders pitch the same idea. One says \"the market is huge\". The other shows three paying pilots and a log of every promise kept. The second gets the meeting.",
    checklist: [
      "Every number in my deck has a source",
      "My data room is complete",
      "I have a list of investors who invest at my stage and in my sector",
    ],
    gate: "You approve every message to investors. Nothing is sent automatically.",
  },
  {
    slug: "running-the-company",
    step: 7,
    tag: "Lesson 7 · 3 min",
    title: "Running the company: promised vs delivered",
    description: "How to run a young company on weekly metrics, logged decisions and a record of what was promised and what was delivered.",
    why: "Growth exposes every weak routine. Companies that measure weekly and keep their promises visible build trust with customers, team and investors.",
    how: [
      "Pick three to five numbers that show whether the company is healthy, and look at them every week.",
      "Log every important decision with its reason, so the next person understands why.",
      "Record what you promise customers, investors and your team, and check it against what you delivered.",
      "Review monthly what to stop doing. Focus is what you say no to.",
    ],
    example:
      "A team misses three promised dates in a row without noticing. With a promised-vs-delivered log, the pattern shows after the first miss and gets fixed.",
    checklist: [
      "I look at the same key numbers every week",
      "Important decisions are logged with a reason",
      "I can show what was promised and what was delivered",
    ],
    gate: "Ongoing, logged in the Trust Ledger.",
  },
];

export const lessonBySlug = (slug: string) => COU_LESSONS.find((l) => l.slug === slug);
