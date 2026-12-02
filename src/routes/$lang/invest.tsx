import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import InvestPage from "@/pages/InvestPage";

export const Route = createFileRoute("/$lang/invest")({
  head: ({ params }) => ({
    meta: [
      { title: "Invest in Ravolution AB — 28 Patents, 369 Claims" },
      { name: "description", content: "Explore Ravolution AB's patent-backed invention portfolio of 28 patents and 369 claims, and request a private investor briefing with the founder." },
      { property: "og:title", content: "Invest in Ravolution AB — 28 Patents, 369 Claims" },
      { property: "og:description", content: "Explore Ravolution AB's patent-backed invention portfolio of 28 patents and 369 claims, and request a private investor briefing with the founder." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/invest` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <InvestPage />
    </LanguageSync>
  ),
});
