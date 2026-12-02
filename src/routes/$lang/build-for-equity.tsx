import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import BuildForEquity from "@/pages/BuildForEquity";

export const Route = createFileRoute("/$lang/build-for-equity")({
  head: ({ params }) => ({
    meta: [
      { title: "Build-for-Equity Model | How It Works | Ravolution" },
      { name: "description", content: "Learn how Ravolution's build-for-equity model works. We invest senior product, engineering, IP and patent strategy in exchange for equity—structured for pre-seed to seed startups building complex platforms." },
      { property: "og:title", content: "Build-for-Equity Model | How It Works | Ravolution" },
      { property: "og:description", content: "Understand the build-for-equity model: how a Swedish venture studio invests execution capacity for equity in complex startups." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/build-for-equity` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <BuildForEquity />
    </LanguageSync>
  ),
});
