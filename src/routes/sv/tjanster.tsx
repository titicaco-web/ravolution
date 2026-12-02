import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import ServicesPage from "@/pages/ServicesPage";

export const Route = createFileRoute("/sv/tjanster")({
  head: () => ({
    meta: [
      { title: "Tjänster — Bygga, varumärke och patent | Ravolution AB" },
      { name: "description", content: "Ravolution AB designar, bygger, varumärkesutvecklar och patenterar digitala plattformar tillsammans med grundare, från utveckling till IP-strategi." },
      { property: "og:title", content: "Tjänster — Bygga, varumärke och patent | Ravolution AB" },
      { property: "og:description", content: "Ravolution AB designar, bygger, varumärkesutvecklar och patenterar digitala plattformar tillsammans med grundare, från utveckling till IP-strategi." },
      { property: "og:url", content: "https://ravolution.se/sv/tjanster" },
    ],
  }),
  component: () => (
    <LanguageSync>
      <ServicesPage />
    </LanguageSync>
  ),
});
