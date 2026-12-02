import { createFileRoute, notFound } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import CouAcceptedPage from "@/components/classofunicorns/CouAcceptedPage";

const TITLE = "ClassOfUnicorns — accepted students | Ravolution AB";
const DESCRIPTION = "Cost models and enrolment for students accepted to ClassOfUnicorns, the startup school by Ravolution AB.";

// Unlisted page shared with accepted students only; never indexed.
export const Route = createFileRoute("/$lang/classofunicorns_/accepted")({
  validateSearch: (search: Record<string, unknown>): { session_id?: string } =>
    typeof search["session_id"] === "string" ? { session_id: search["session_id"] } : {},
  beforeLoad: ({ params }) => {
    if (params.lang !== "en") throw notFound();
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AcceptedRoute,
});

function AcceptedRoute() {
  const { session_id } = Route.useSearch();
  return (
    <LanguageSync>
      <CouAcceptedPage sessionId={session_id} />
    </LanguageSync>
  );
}
