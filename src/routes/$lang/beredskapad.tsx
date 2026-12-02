import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import BeredskapadPage from "@/pages/BeredskapadPage";

export const Route = createFileRoute("/$lang/beredskapad")({
  head: ({ params }) => ({
    meta: [
      { title: "Beredskapad.se – Digital Crisis Preparedness Platform for Acquisition" },
      { name: "description", content: "Beredskapad is a Swedish digital platform concept for crisis preparedness, combining education, assessments, checklists and practical guidance. The project is available for acquisition." },
      { property: "og:title", content: "Beredskapad.se – Digital Crisis Preparedness Platform for Acquisition" },
      { property: "og:description", content: "A Swedish digital crisis preparedness platform concept — education, assessments and practical guidance. Available for acquisition." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/beredskapad` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <BeredskapadPage />
    </LanguageSync>
  ),
});
