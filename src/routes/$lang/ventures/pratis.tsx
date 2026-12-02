import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import PratisPage from "@/pages/PratisPage";

export const Route = createFileRoute("/$lang/ventures/pratis")({
  head: ({ params }) => ({
    meta: [
      { title: "Pratis | Swedish AI Companion for Older Adults — Ravolution AB" },
      { name: "description", content: "Pratis is a calm, Swedish-speaking AI companion for lonely older adults — a voice that remembers you and is simply there to talk. A Ravolution venture co-owned with Susanne Örtegren, currently seeking investors." },
      { property: "og:title", content: "Pratis — A calm, Swedish-speaking AI companion for older adults" },
      { property: "og:description", content: "Companionship, not care. A Ravolution venture co-owned with Susanne Örtegren, currently seeking investors." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/ventures/pratis` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <PratisPage />
    </LanguageSync>
  ),
});
