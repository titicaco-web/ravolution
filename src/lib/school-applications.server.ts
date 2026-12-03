/**
 * Stores ClassOfUnicorns applications in TheCreator (owner-only review), via the
 * throttled public RPC `school_application_submit`. The key below is TheCreator's
 * publishable (browser-safe) key; it can only call that function. Server-only module.
 */
const THECREATOR_API = "https://c--76d48b6e-206f-4799-9bb6-24ad3e41ac12-prod.lovable.cloud";
const THECREATOR_PUBLISHABLE_KEY = "sb_publishable_NYkz8WyB_2WCwzXbPHL3gQ_ol_bjEeG";

export type SchoolApplication = { name: string; email: string; idea: string; link?: string; kind?: "application" | "pitch_feedback" };

export function schoolApplicationPayload(a: SchoolApplication) {
  const link = (a.link ?? "").trim();
  return {
    _name: a.name.trim().slice(0, 200),
    _email: a.email.trim().slice(0, 320),
    _idea: a.idea.trim().slice(0, 4000),
    _link: link.startsWith("https://") ? link.slice(0, 500) : null,
    _kind: a.kind ?? "application",
  };
}

/** Applicant's private page on ravolution.se. The token is the only key to it. */
export const applicantUrl = (token: string) => `https://ravolution.se/en/classofunicorns/application/${token}`;
export const applicantPath = (token: string) => `/en/classofunicorns/application/${token}`;

/** Calls one of TheCreator's public school RPCs (publishable key; each RPC checks its own rules). */
export async function schoolRpc<T>(fn: string, args: Record<string, unknown>, f: typeof fetch = fetch): Promise<T> {
  const res = await f(`${THECREATOR_API}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      apikey: THECREATOR_PUBLISHABLE_KEY,
      authorization: `Bearer ${THECREATOR_PUBLISHABLE_KEY}`,
    },
    body: JSON.stringify(args),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    let message = "";
    try {
      message = String((JSON.parse(text) as { message?: unknown }).message ?? "");
    } catch {
      /* not JSON */
    }
    if (/Too many applications/.test(message)) throw new Error("Too many applications, try again later.");
    throw new Error(message && message.length < 200 ? message : `Request failed (${res.status}).`);
  }
  const body = await res.text();
  return (body ? JSON.parse(body) : null) as T;
}

/** Stores an application; returns its id and the one-time token for the applicant's private page. */
export async function storeSchoolApplication(
  a: SchoolApplication,
  f: typeof fetch = fetch,
): Promise<{ id: string; token: string }> {
  return schoolRpc<{ id: string; token: string }>("school_application_submit", schoolApplicationPayload(a), f);
}

export type ApplicantView = {
  first_name: string;
  kind: "application" | "pitch_feedback";
  status: "in_review" | "accepted" | "declined" | "answered" | "withdrawn";
  created_at: string;
  idea: string;
  link: string | null;
  additions: { at: string; text: string }[];
  withdrawn_at: string | null;
  decision_note?: string | null;
  decided_at?: string | null;
  can_add_info: boolean;
  email?: string;
};

export const TOKEN_RE = /^[A-Za-z0-9_-]{40,64}$/;
