import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import PatentStrategyForStartups from "@/pages/PatentStrategyForStartups";

export const Route = createFileRoute("/$lang/patent-strategy-for-startups")({
  head: ({ params }) => ({
    meta: [
      { title: "Patent Strategy for Startups | IP Protection from Day One | Ravolution" },
      { name: "description", content: "How Ravolution helps startups build defensible IP from day one. Prior-art research, claim direction, filing support and long-term patent strategy integrated into product development." },
      { property: "og:title", content: "Patent Strategy for Startups | Ravolution" },
      { property: "og:description", content: "Build defensible IP from day one. Prior-art research, claim direction and filing support as part of a venture studio build-for-equity model." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/patent-strategy-for-startups` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <PatentStrategyForStartups />
    </LanguageSync>
  ),
});
