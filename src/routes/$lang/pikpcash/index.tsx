import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import PikpCashFlagshipPage from "@/pages/PikpCashFlagshipPage";

export const Route = createFileRoute("/$lang/pikpcash/")({
  head: ({ params }) => ({
    meta: [
      { title: "PikpCash® — First-Job Infrastructure | Ravolution AB" },
      { name: "description", content: "PikpCash® turns direct sales into first-job infrastructure: paid work, live coaching, an embedded curriculum, verified skills and level-based progression for young people with no experience." },
      { property: "og:title", content: "PikpCash® — First-Job Infrastructure | Ravolution AB" },
      { property: "og:description", content: "Make “no experience” a temporary condition — not a barrier to work. PikpCash® combines paid work, live education, verified experience and career progression." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/pikpcash/` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <PikpCashFlagshipPage />
    </LanguageSync>
  ),
});
