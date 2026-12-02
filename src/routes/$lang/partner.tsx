import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import PartnerPage from "@/pages/PartnerPage";

export const Route = createFileRoute("/$lang/partner")({
  head: ({ params }) => ({
    meta: [
      { title: "Partner with Ravolution AB — We Build, Brand & Protect Early-Stage Startups" },
      { name: "description", content: "Ravolution partners with early-stage founders — building product, brand, IP and go-to-market for equity. No cash investments. Apply or send your deck." },
      { property: "og:title", content: "Partner with Ravolution AB — We Build, Brand & Protect Early-Stage Startups" },
      { property: "og:description", content: "We don't just back startups. We build them — product, brand, IP and go-to-market, for equity." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/partner` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <PartnerPage />
    </LanguageSync>
  ),
});
