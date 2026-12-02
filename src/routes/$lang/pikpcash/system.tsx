import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import PikpCashPage from "@/pages/PikpCashPage";

export const Route = createFileRoute("/$lang/pikpcash/system")({
  head: ({ params }) => ({
    meta: [
      { title: "PikpCash® | Direct Sales Gamification Platform — Ravolution" },
      { name: "description", content: "PikpCash turns selling into a game and every address into a point of sale. A direct-sales platform concept by Ravolution AB, documented since 2017." },
      { property: "og:title", content: "PikpCash® — Direct Sales Gamification Platform" },
      { property: "og:description", content: "Every address on the planet is a point of sale. PikpCash turns selling into a game and young people into a global, self-organising salesforce." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/pikpcash/system` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <PikpCashPage />
    </LanguageSync>
  ),
});
