import { createFileRoute, notFound } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import { ClassOfUnicornsLearnIndex } from "@/pages/ClassOfUnicornsLearnPage";
import { couLearnIndexJsonLd, couLearnUrl } from "@/components/classofunicorns/cou-seo";

const TITLE = "How to build a startup in eight steps: free lessons | ClassOfUnicorns";
const DESCRIPTION =
  "Free three-minute lessons from ClassOfUnicorns, the startup school that builds your startup: finding a real problem, validating an idea, building an MVP safely, paid pilots, investors and more.";

// Lessons are published in English during the beta.
export const Route = createFileRoute("/$lang/classofunicorns_/learn/")({
  beforeLoad: ({ params }) => {
    if (params.lang !== "en") throw notFound();
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: couLearnUrl() },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "index, follow, max-snippet:-1" },
    ],
    links: [{ rel: "canonical", href: couLearnUrl() }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(couLearnIndexJsonLd()) }],
  }),
  component: () => (
    <LanguageSync>
      <ClassOfUnicornsLearnIndex />
    </LanguageSync>
  ),
});
