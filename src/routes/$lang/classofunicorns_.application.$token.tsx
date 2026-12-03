import { createFileRoute, notFound, useRouter } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import ClassOfUnicornsApplicantPage from "@/pages/ClassOfUnicornsApplicantPage";
import { getApplicantViewFn } from "@/lib/school-applicant.functions";

const TOKEN_RE = /^[A-Za-z0-9_-]{40,64}$/;

// Private, per-applicant page reached only by the link in their email. Never indexed,
// and the token is not leaked to other sites through the Referer header.
export const Route = createFileRoute("/$lang/classofunicorns_/application/$token")({
  beforeLoad: ({ params }) => {
    if (params.lang !== "en") throw notFound();
  },
  loader: async ({ params }) => {
    if (!TOKEN_RE.test(params.token)) return { view: null };
    try {
      return { view: await getApplicantViewFn({ data: { token: params.token } }) };
    } catch {
      return { view: null };
    }
  },
  head: () => ({
    meta: [
      { title: "Your ClassOfUnicorns application | Ravolution AB" },
      { name: "robots", content: "noindex, nofollow, noarchive" },
      { name: "referrer", content: "no-referrer" },
    ],
  }),
  staleTime: 0,
  component: ApplicantRoute,
});

function ApplicantRoute() {
  const { view } = Route.useLoaderData();
  const { token } = Route.useParams();
  const router = useRouter();
  return (
    <LanguageSync>
      <ClassOfUnicornsApplicantPage token={token} view={view} refresh={() => void router.invalidate()} />
    </LanguageSync>
  );
}
