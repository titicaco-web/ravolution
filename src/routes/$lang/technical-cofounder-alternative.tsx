import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import TechnicalCofounderAlternative from "@/pages/TechnicalCofounderAlternative";

export const Route = createFileRoute("/$lang/technical-cofounder-alternative")({
  head: ({ params }) => ({
    meta: [
      { title: "Technical Co-Founder Alternative | Invention Team for Equity | Ravolution" },
      { name: "description", content: "Why an invention company's team can be a better alternative to a technical co-founder. Ravolution contributes product, engineering and IP strategy for equity—structured, accountable and scalable." },
      { property: "og:title", content: "Technical Co-Founder Alternative | Ravolution" },
      { property: "og:description", content: "Get a full invention team instead of searching for a technical co-founder. Product, engineering, IP and patent strategy—for equity." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/technical-cofounder-alternative` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <TechnicalCofounderAlternative />
    </LanguageSync>
  ),
});
