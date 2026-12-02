import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import JournalPage from "@/pages/JournalPage";

export const Route = createFileRoute("/$lang/journal/")({
  head: ({ params }) => ({
    meta: [
      { title: "Journal — Ravolution AB | Notes on platforms, IP and ventures" },
      { name: "description", content: "The Ravolution AB journal: field notes on platform building, patent strategy and the ventures we operate — starting with BizMeet and the end of random networking." },
      { property: "og:title", content: "Journal — Ravolution AB" },
      { property: "og:description", content: "Field notes on platform building, patent strategy and the ventures we operate." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/journal/` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <JournalPage />
    </LanguageSync>
  ),
});
