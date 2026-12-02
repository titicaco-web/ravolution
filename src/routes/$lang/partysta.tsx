import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import PartystaPage from "@/pages/PartystaPage";

export const Route = createFileRoute("/$lang/partysta")({
  head: ({ params }) => ({
    meta: [
      { title: "Partysta.com | Party Planning Platform for Acquisition" },
      { name: "description", content: "Partysta is a social event-planning platform for invitations, guest coordination, budgets, shared responsibilities and event memories. Available for acquisition." },
      { property: "og:title", content: "Partysta.com — Plan, Celebrate and Share the Memories" },
      { property: "og:description", content: "Explore the acquisition opportunity behind Partysta, a digital platform bringing invitations, guest coordination, party planning and shared memories together." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/partysta` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <PartystaPage />
    </LanguageSync>
  ),
});
