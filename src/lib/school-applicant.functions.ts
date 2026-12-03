import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const token = z.string().regex(/^[A-Za-z0-9_-]{40,64}$/);

/** The applicant's own view, by private token. Returns null for an unknown token. */
export const getApplicantViewFn = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({ token }).parse(input))
  .handler(async ({ data }) => {
    const { schoolRpc } = await import("./school-applications.server");
    type V = import("./school-applications.server").ApplicantView;
    return schoolRpc<V | null>("school_application_view", { _token: data.token });
  });

export const addApplicantInfoFn = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({ token, text: z.string().trim().min(1).max(2000) }).parse(input))
  .handler(async ({ data }) => {
    const { schoolRpc } = await import("./school-applications.server");
    await schoolRpc("school_application_add_info", { _token: data.token, _text: data.text });
    return { ok: true } as const;
  });

export const withdrawApplicationFn = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({ token }).parse(input))
  .handler(async ({ data }) => {
    const { schoolRpc } = await import("./school-applications.server");
    await schoolRpc("school_application_withdraw", { _token: data.token });
    return { ok: true } as const;
  });
