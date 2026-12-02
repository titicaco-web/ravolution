import { createFileRoute } from "@tanstack/react-router";
import { type StripeEnv, verifyWebhook } from "@/lib/stripe.server";
import { deliverForm } from "@/lib/forms.server";
import { invoiceSubscriptionMeta, isRenewal, recordPaymentEvent } from "@/lib/payment-events.server";

const sek = (minor: number | null | undefined) => `${((minor ?? 0) / 100).toLocaleString("en-US")} SEK`;

async function notifyOwner(session: any, env: StripeEnv, status: string) {
  const m = session.metadata ?? {};
  if (m.programme === "thecreator") {
    await deliverForm("thecreator-payment-received", {
      name: m.student_name || session.customer_details?.name || "",
      email: session.customer_details?.email || "",
      company: m.company || "",
      offer: m.offer || "",
      amountPaidToday: sek(session.amount_total),
      status,
      environment: env === "live" ? "live" : "test",
      checkoutSession: session.id,
    });
    return;
  }
  if (m.programme !== "classofunicorns") return;
  await deliverForm("cou-payment-received", {
    name: m.student_name || session.customer_details?.name || "",
    email: session.customer_details?.email || "",
    company: m.company || "",
    equityShare: `${m.equity_share ?? "?"}%`,
    amountPaidToday: sek(session.amount_total),
    status,
    environment: env === "live" ? "live" : "test",
    checkoutSession: session.id,
  });
}

async function notifySubscription(sub: any, env: StripeEnv, status: string, extra: Record<string, string> = {}) {
  const m = sub.metadata ?? {};
  const common = { name: m.student_name || "", company: m.company || "", status, environment: env === "live" ? "live" : "test", subscription: sub.id ?? "", ...extra };
  if (m.programme === "thecreator") {
    await deliverForm("thecreator-payment-received", { ...common, offer: m.offer || "" });
  } else if (m.programme === "classofunicorns") {
    await deliverForm("cou-payment-received", { ...common, equityShare: `${m.equity_share ?? "?"}%` });
  }
}

function rowFor(event: any, env: StripeEnv) {
  const o = event.data.object ?? {};
  const isInvoice = String(event.type).startsWith("invoice.");
  const inv = isInvoice ? invoiceSubscriptionMeta(o) : null;
  const meta = inv?.meta ?? o.metadata ?? {};
  return {
    stripe_event_id: String(event.id ?? `${event.type}:${o.id}`),
    event_type: String(event.type),
    environment: env,
    programme: meta.programme ?? null,
    plan: meta.plan ?? meta.offer ?? null,
    customer_email: o.customer_details?.email ?? o.customer_email ?? null,
    stripe_customer_id: typeof o.customer === "string" ? o.customer : o.customer?.id ?? null,
    stripe_subscription_id: inv?.subscription ?? (o.object === "subscription" ? o.id : typeof o.subscription === "string" ? o.subscription : null),
    amount_minor: o.amount_total ?? o.amount_paid ?? o.amount_due ?? null,
    currency: o.currency ?? null,
    status: o.status ?? o.payment_status ?? null,
  };
}

async function handleWebhook(req: Request, env: StripeEnv) {
  const event = (await verifyWebhook(req, env)) as any;
  const obj = event.data.object;
  // Idempotency: Stripe retries deliver the same event id; process it once.
  if (!(await recordPaymentEvent(rowFor(event, env)))) return;
  switch (event.type) {
    case "checkout.session.completed":
      await notifyOwner(obj, env, obj.payment_status === "unpaid" ? "pending (bank payment)" : "paid");
      break;
    case "checkout.session.async_payment_succeeded":
      await notifyOwner(obj, env, "paid (bank payment settled)");
      break;
    case "checkout.session.async_payment_failed":
      await notifyOwner(obj, env, "FAILED (bank payment)");
      break;
    case "invoice.paid": {
      if (!isRenewal(obj)) break;
      const { meta, subscription } = invoiceSubscriptionMeta(obj);
      await notifySubscription({ id: subscription, metadata: meta }, env, "renewed (monthly payment received)", { amount: sek(obj.amount_paid), email: obj.customer_email || "" });
      break;
    }
    case "invoice.payment_failed": {
      const { meta, subscription } = invoiceSubscriptionMeta(obj);
      await notifySubscription({ id: subscription, metadata: meta }, env, "MONTHLY PAYMENT FAILED (Stripe retries automatically)", { amount: sek(obj.amount_due), email: obj.customer_email || "" });
      break;
    }
    case "customer.subscription.updated":
      if (obj.cancel_at_period_end && event.data.previous_attributes?.cancel_at_period_end === false) {
        await notifySubscription(obj, env, "cancellation requested (ends at end of paid month)");
      } else if (obj.status === "past_due" && event.data.previous_attributes?.status) {
        await notifySubscription(obj, env, "past due");
      }
      break;
    case "customer.subscription.deleted":
      await notifySubscription(obj, env, "membership ended");
      break;
    default:
      console.log("Unhandled payment event:", event.type);
  }
}

export const Route = createFileRoute("/api/public/payments/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const rawEnv = new URL(request.url).searchParams.get("env");
        if (rawEnv !== "sandbox" && rawEnv !== "live") {
          return Response.json({ received: true, ignored: "invalid env" });
        }
        try {
          await handleWebhook(request, rawEnv);
          return Response.json({ received: true });
        } catch (e) {
          console.error("Webhook error:", e);
          return new Response("Webhook error", { status: 400 });
        }
      },
    },
  },
});
