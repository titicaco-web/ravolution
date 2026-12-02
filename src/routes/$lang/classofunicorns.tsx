import { createFileRoute, notFound } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import ClassOfUnicornsPage from "@/pages/ClassOfUnicornsPage";
import { COU_DESCRIPTION, COU_TITLE, COU_URL } from "@/components/classofunicorns/classofunicorns-copy";

// Beta: English only. Moves to ClassOfUnicorns.com after the beta.
export const Route = createFileRoute("/$lang/classofunicorns")({
  beforeLoad: ({ params }) => {
    if (params.lang !== "en") throw notFound();
  },
  head: () => ({
    meta: [
      { title: COU_TITLE },
      { name: "description", content: COU_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: COU_URL },
      { property: "og:title", content: COU_TITLE },
      { property: "og:description", content: COU_DESCRIPTION },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "index, follow, max-snippet:-1" },
    ],
    links: [{ rel: "canonical", href: COU_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: "ClassOfUnicorns",
          url: COU_URL,
          description: COU_DESCRIPTION,
          parentOrganization: { "@type": "Organization", name: "Ravolution AB", url: "https://ravolution.se" },
        }),
      },
    ],
  }),
  component: () => (
    <LanguageSync>
      <ClassOfUnicornsPage />
    </LanguageSync>
  ),
});
