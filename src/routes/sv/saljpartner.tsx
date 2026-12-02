import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import SalesPartnerPage from "@/pages/SalesPartnerPage";

export const Route = createFileRoute("/sv/saljpartner")({
  head: () => ({
    meta: [
      { title: "Säljpartnerprogram | Ravolution AB" },
      { name: "description", content: "Bli säljpartner till Ravolution AB och tjäna provision på att introducera patenterade plattformar och build-for-equity-samarbeten för företag." },
      { property: "og:title", content: "Säljpartnerprogram | Ravolution AB" },
      { property: "og:description", content: "Bli säljpartner till Ravolution AB och tjäna provision på att introducera patenterade plattformar och build-for-equity-samarbeten för företag." },
      { property: "og:url", content: "https://ravolution.se/sv/saljpartner" },
    ],
  }),
  component: () => (
    <LanguageSync>
      <SalesPartnerPage />
    </LanguageSync>
  ),
});
