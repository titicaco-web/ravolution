/**
 * ClassOfUnicorns cost models after acceptance (SEK, excl. VAT).
 * Each model = one-time starting fee + the same monthly membership.
 * Price IDs are the payment catalogue's stable lookup keys.
 */
export const COU_MONTHLY_PRICE_ID = "cou_monthly_sek";

export const COU_PLANS = [
  { id: "share10", share: 10, start: 39000, startPriceId: "cou_start_10_once" },
  { id: "share5", share: 5, start: 89000, startPriceId: "cou_start_5_once" },
  { id: "share0", share: 0, start: 149000, startPriceId: "cou_start_0_once" },
] as const;

export const COU_MONTHLY = 14900;
export const COU_AI_INCLUDED = 4900;

export type CouPlanId = (typeof COU_PLANS)[number]["id"];

export function couPlan(id: string) {
  return COU_PLANS.find((p) => p.id === id);
}

/** Line items for one checkout: the starting fee and the monthly membership. */
export function couLineItems(id: string): string[] {
  const plan = couPlan(id);
  if (!plan) throw new Error("Unknown plan");
  return [plan.startPriceId, COU_MONTHLY_PRICE_ID];
}

export const formatSek = (n: number) => `${n.toLocaleString("en-US")} SEK`;
