import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import XportMatchPage from "@/pages/XportMatchPage";

export const Route = createFileRoute("/$lang/xportmatch")({
  head: ({ params }) => ({
    meta: [
      { title: "XportMatch.com | AI Export Matchmaking Platform for Acquisition" },
      { name: "description", content: "XportMatch is an AI-native B2B platform for market intelligence, international buyer discovery, export matchmaking and opportunity management. Available for acquisition." },
      { property: "og:title", content: "XportMatch.com — AI-Native Export Matchmaking" },
      { property: "og:description", content: "Explore the acquisition opportunity behind XportMatch, a B2B platform connecting export companies with relevant international markets, buyers and commercial partners." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/xportmatch` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <XportMatchPage />
    </LanguageSync>
  ),
});
