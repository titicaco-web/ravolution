/**
 * During the beta, ClassOfUnicorns.com (and www.) points at this site and is sent to the
 * beta page. Temporary (302) so browsers and search engines don't cache it: after the beta
 * the domain becomes its own site.
 */
export const COU_BETA_TARGET = "https://ravolution.se/en/classofunicorns";
const HOSTS = new Set(["classofunicorns.com", "www.classofunicorns.com"]);

export function classOfUnicornsRedirect(request: Request): Response | null {
  const raw = request.headers.get("x-forwarded-host") ?? new URL(request.url).host;
  const host = raw.split(",")[0]!.trim().toLowerCase().replace(/:\d+$/, "");
  if (!HOSTS.has(host)) return null;
  return new Response(null, { status: 302, headers: { location: COU_BETA_TARGET, "cache-control": "no-store" } });
}
