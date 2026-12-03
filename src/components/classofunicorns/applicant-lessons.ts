/**
 * Free lessons for applicants (draft by Claude, 3 Dec 2026; Ivan to review and add his own experience).
 * Each is about three minutes: why, how, an example and a checklist.
 */
export const APPLICANT_LESSONS = [
  {
    id: "lesson-0",
    tag: "Lesson 0 · 3 min",
    title: "What a venture studio does, and what you own",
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
  },
  {
    id: "lesson-1",
    tag: "Lesson 1 · 3 min",
    title: "Finding a real problem",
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
  },
] as const;
