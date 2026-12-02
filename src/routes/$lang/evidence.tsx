import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import EvidencePage from "@/pages/EvidencePage";

export const Route = createFileRoute("/$lang/evidence")({
  head: ({ params }) => ({
    meta: [
      { title: "IP & Evidence Register | Ravolution AB" },
      { name: "description", content: "Ravolution AB's IP and evidence register: patent assets by invention and mission, owner, status and jurisdiction, plus the basis behind every performance claim." },
      { property: "og:title", content: "IP & Evidence Register | Ravolution AB" },
      { property: "og:description", content: "Patent assets by invention and mission, owner, status, jurisdiction — and the methodology behind every claim." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/evidence` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <EvidencePage />
    </LanguageSync>
  ),
});
