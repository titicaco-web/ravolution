import { type StripeEnv, createStripeClient, getStripeErrorMessage } from "./stripe.server";
import { hasActiveSubscription } from "./active-subscription.server";
import { THECREATOR_OFFERS, type TheCreatorOfferId } from "./thecreator-pricing";

type Input = { offer: TheCreatorOfferId; name: string; email: string; company?: string | undefined; returnUrl: string; environment: StripeEnv };

export async function createTheCreatorCheckout(data: Input): Promise<{ clientSecret: string } | { error: string }> {
  try {
    const offer = THECREATOR_OFFERS[data.offer];
    const stripe = createStripeClient(data.environment);
    if (offer.recurring && (await hasActiveSubscription(stripe, data.email, "thecreator", data.offer))) {
      return { error: "This email already has an active TheCreator Pro subscription. Contact ivan.daza@ravolution.se to change it." };
    }
    const prices = await stripe.prices.list({ lookup_keys: [offer.priceId], limit: 1 });
    const price = prices.data[0];
    if (!price) return { error: "Price not found" };
    if (!price.tax_behavior || price.tax_behavior === "unspecified") {
      await stripe.prices.update(price.id, { tax_behavior: "exclusive" });
    }
    const existing = await stripe.customers.list({ email: data.email, limit: 1 });
    const customerId = existing.data[0]?.id ?? (await stripe.customers.create({ email: data.email, name: data.name })).id;
    const metadata = { programme: "thecreator", offer: data.offer, student_name: data.name, company: data.company ?? "", managed_payments: "false" };

    const session = await stripe.checkout.sessions.create({
      mode: offer.recurring ? "subscription" : "payment",
      ui_mode: "embedded_page",
      return_url: data.returnUrl,
      customer: customerId,
      line_items: [{ price: price.id, quantity: 1 }],
      automatic_tax: { enabled: true },
      tax_id_collection: { enabled: true },
      customer_update: { address: "auto", name: "auto" },
      billing_address_collection: "required",
      metadata,
      ...(offer.recurring ? { subscription_data: { metadata } } : { payment_intent_data: { description: offer.name, metadata } }),
    });
    return { clientSecret: session.client_secret ?? "" };
  } catch (error) {
    console.error("TheCreator checkout failed:", error);
    return { error: getStripeErrorMessage(error) };
  }
}
