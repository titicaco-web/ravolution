import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import MetadataMachinePage from "@/pages/MetadataMachinePage";

export const Route = createFileRoute("/$lang/metadatamachine")({
  head: ({ params }) => ({
    meta: [
      { title: "Metadata Machine | Name & Date of Birth Reading | Ravolution AB" },
      { name: "description", content: "Free metadata machine — enter your full name and date of birth to reveal your Pythagorean numerology profile (Life Path, Expression, Soul Urge) and open a deeper reading in ChatGPT or Grok." },
      { property: "og:title", content: "Metadata Machine — Name & Date of Birth Reading" },
      { property: "og:description", content: "Discover the symbolic metadata encoded in your name and birth date. Free tool, plus a one-click prompt for ChatGPT and Grok." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/metadatamachine` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <MetadataMachinePage />
    </LanguageSync>
  ),
});
