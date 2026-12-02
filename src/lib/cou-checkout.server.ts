import { type StripeEnv, createStripeClient, getStripeErrorMessage } from "./stripe.server";
import { hasActiveSubscription } from "./active-subscription.server";
import { couLineItems, couPlan } from "./cou-pricing";

type Input = {
  plan: string;
  name: string;
  email: string;
  company?: string | undefined;
  returnUrl: string;
  environment: StripeEnv;
};

/** One subscription checkout: starting fee on the first invoice + monthly membership. */
export async function createCouCheckout(data: Input): Promise<{ clientSecret: string } | { error: string }> {
  try {
    const plan = couPlan(data.plan);
    if (!plan) return { error: "Unknown plan" };
    const stripe = createStripeClient(data.environment);

    if (await hasActiveSubscription(stripe, data.email, "classofunicorns")) {
      return { error: "This email already has an active ClassOfUnicorns membership. Contact ivan.daza@ravolution.se to change it." };
    }

    const lookupKeys = couLineItems(data.plan);
    const prices = await stripe.prices.list({ lookup_keys: lookupKeys, limit: 10 });
    const ordered = lookupKeys.map((k) => prices.data.find((p) => p.lookup_key === k));
    if (ordered.some((p) => !p)) return { error: "Price not found" };

    // Prices are quoted excluding VAT; VAT is added on top at checkout.
    for (const p of ordered) {
      if (p && (!p.tax_behavior || p.tax_behavior === "unspecified")) {
        await stripe.prices.update(p.id, { tax_behavior: "exclusive" });
      }
    }

    const existing = await stripe.customers.list({ email: data.email, limit: 1 });
    const customerId =
      existing.data[0]?.id ??
      (await stripe.customers.create({ email: data.email, name: data.name })).id;

    const metadata = {
      programme: "classofunicorns",
      plan: plan.id,
      equity_share: String(plan.share),
      student_name: data.name,
      company: data.company ?? "",
      managed_payments: "false",
    };

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      ui_mode: "embedded_page",
      return_url: data.returnUrl,
      customer: customerId,
      line_items: ordered.map((p) => ({ price: p!.id, quantity: 1 })),
      automatic_tax: { enabled: true },
      tax_id_collection: { enabled: true },
      customer_update: { address: "auto", name: "auto" },
      billing_address_collection: "required",
      metadata,
      subscription_data: { metadata },
    });

    return { clientSecret: session.client_secret ?? "" };
  } catch (error) {
    console.error("ClassOfUnicorns checkout failed:", error);
    return { error: getStripeErrorMessage(error) };
  }
}
