import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import ServicesPage from "@/pages/ServicesPage";

export const Route = createFileRoute("/$lang/services")({
  head: ({ params }) => ({
    meta: [
      { title: "Services — Build, Brand & Protect Platforms | Ravolution AB" },
      { name: "description", content: "Ravolution AB designs, builds, brands and patents digital platforms with founders, from product engineering to IP strategy and go-to-market." },
      { property: "og:title", content: "Services — Build, Brand & Protect Platforms | Ravolution AB" },
      { property: "og:description", content: "Ravolution AB designs, builds, brands and patents digital platforms with founders, from product engineering to IP strategy and go-to-market." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/services` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <ServicesPage />
    </LanguageSync>
  ),
});
