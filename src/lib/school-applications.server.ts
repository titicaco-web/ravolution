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

export async function storeSchoolApplication(a: SchoolApplication, f: typeof fetch = fetch): Promise<string> {
  const res = await f(`${THECREATOR_API}/rest/v1/rpc/school_application_submit`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      apikey: THECREATOR_PUBLISHABLE_KEY,
      authorization: `Bearer ${THECREATOR_PUBLISHABLE_KEY}`,
    },
    body: JSON.stringify(schoolApplicationPayload(a)),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(/Too many applications/.test(text) ? "Too many applications, try again later." : `Could not store application (${res.status}).`);
  }
  return (await res.json()) as string;
}
