import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createCouCheckout } from "./cou-checkout.server";

export const startCouCheckout = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z
      .object({
        plan: z.enum(["share10", "share5", "share0"]),
        name: z.string().trim().min(1).max(200),
        email: z.string().trim().email().max(320),
        company: z.string().trim().max(200).optional(),
        returnUrl: z.string().url().max(500),
        environment: z.enum(["sandbox", "live"]),
      })
      .parse(d),
  )
  .handler(async ({ data }) => createCouCheckout(data));
