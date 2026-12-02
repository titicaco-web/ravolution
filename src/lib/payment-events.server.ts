import type { StripeEnv } from "./stripe.server";

export type PaymentEventRow = {
  stripe_event_id: string;
  event_type: string;
  environment: StripeEnv;
  programme?: string | null;
  plan?: string | null;
  customer_email?: string | null;
  stripe_customer_id?: string | null;
  stripe_subscription_id?: string | null;
  amount_minor?: number | null;
  currency?: string | null;
  status?: string | null;
};

/** Records each Stripe event once. Returns false when the event was already processed (Stripe retry). */
export async function recordPaymentEvent(row: PaymentEventRow): Promise<boolean> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("payment_events").insert(row);
  if (error) {
    if (error.code === "23505") return false;
    console.error("payment_events insert failed:", error.message);
  }
  return true;
}

/** Subscription metadata lives on different invoice fields depending on API version. */
export function invoiceSubscriptionMeta(inv: any): { meta: Record<string, string>; subscription: string | null } {
  const details = inv?.parent?.subscription_details ?? inv?.subscription_details ?? {};
  const sub = details.subscription ?? inv?.subscription ?? null;
  return { meta: details.metadata ?? inv?.lines?.data?.[0]?.metadata ?? {}, subscription: typeof sub === "string" ? sub : sub?.id ?? null };
}

/** A first invoice is part of checkout (already announced); only later cycles are renewals. */
export function isRenewal(inv: any): boolean {
  return inv?.billing_reason === "subscription_cycle";
}
