import { useCallback } from "react";
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import { useServerFn } from "@tanstack/react-start";
import { getStripe, getStripeEnvironment } from "@/lib/stripe";
import { startCouCheckout } from "@/lib/cou-checkout.functions";
import type { CouPlanId } from "@/lib/cou-pricing";

type Props = { plan: CouPlanId; name: string; email: string; company: string };

export default function CouCheckout({ plan, name, email, company }: Props) {
  const start = useServerFn(startCouCheckout);
  const fetchClientSecret = useCallback(async () => {
    const result = await start({
      data: {
        plan,
        name,
        email,
        ...(company ? { company } : {}),
        returnUrl: `${window.location.origin}/en/classofunicorns/accepted?session_id={CHECKOUT_SESSION_ID}`,
        environment: getStripeEnvironment(),
      },
    });
    if ("error" in result) throw new Error(result.error);
    if (!result.clientSecret) throw new Error("Checkout could not start");
    return result.clientSecret;
  }, [start, plan, name, email, company]);

  return (
    <div id="checkout" className="rounded-[20px] overflow-hidden bg-white">
      <EmbeddedCheckoutProvider stripe={getStripe()} options={{ fetchClientSecret }}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
}
