import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import SalesPartnerPage from "@/pages/SalesPartnerPage";

export const Route = createFileRoute("/$lang/sales-partner")({
  head: ({ params }) => ({
    meta: [
      { title: "Sales Partner Programme | Ravolution AB" },
      { name: "description", content: "Join Ravolution AB as a sales partner and earn commission introducing patented platforms and build-for-equity partnerships to companies." },
      { property: "og:title", content: "Sales Partner Programme | Ravolution AB" },
      { property: "og:description", content: "Join Ravolution AB as a sales partner and earn commission introducing patented platforms and build-for-equity partnerships to companies." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/sales-partner` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <SalesPartnerPage />
    </LanguageSync>
  ),
});
