import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createTheCreatorCheckout } from "./thecreator-checkout.server";

export const startTheCreatorCheckout = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z
      .object({
        offer: z.enum(["discovery", "pro"]),
        name: z.string().trim().min(1).max(200),
        email: z.string().trim().email().max(320),
        company: z.string().trim().max(200).optional(),
        returnUrl: z.string().url().max(500),
        environment: z.enum(["sandbox", "live"]),
      })
      .parse(d),
  )
  .handler(async ({ data }) => createTheCreatorCheckout(data));
