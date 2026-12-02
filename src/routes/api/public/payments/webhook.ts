import { createFileRoute } from "@tanstack/react-router";
import { type StripeEnv, verifyWebhook } from "@/lib/stripe.server";
import { deliverForm } from "@/lib/forms.server";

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

async function notifySubscription(sub: any, env: StripeEnv, status: string) {
  const m = sub.metadata ?? {};
  if (m.programme !== "classofunicorns") return;
  await deliverForm("cou-payment-received", {
    name: m.student_name || "",
    company: m.company || "",
    equityShare: `${m.equity_share ?? "?"}%`,
    status,
    environment: env === "live" ? "live" : "test",
    subscription: sub.id,
  });
}

async function handleWebhook(req: Request, env: StripeEnv) {
  const event = await verifyWebhook(req, env);
  const obj = event.data.object;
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
    case "customer.subscription.updated":
      if (obj.cancel_at_period_end && event.data.previous_attributes?.cancel_at_period_end === false) {
        await notifySubscription(obj, env, "cancellation requested (ends at end of paid month)");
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
