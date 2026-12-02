import type Stripe from "stripe";

/** True when this email already has a live membership for the programme (and offer, if given). */
export async function hasActiveSubscription(stripe: Stripe, email: string, programme: string, offer?: string): Promise<boolean> {
  const customers = await stripe.customers.list({ email, limit: 10 });
  for (const c of customers.data) {
    const subs = await stripe.subscriptions.list({ customer: c.id, status: "all", limit: 20 });
    for (const s of subs.data) {
      if (!["active", "trialing", "past_due"].includes(s.status)) continue;
      if (s.metadata?.["programme"] !== programme) continue;
      if (offer && s.metadata?.["offer"] !== offer) continue;
      return true;
    }
  }
  return false;
}
