import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import Founder from "@/pages/Founder";

export const Route = createFileRoute("/$lang/about")({
  head: ({ params }) => ({
    meta: [
      { title: "Ivan Daza | Founder & Inventor | Ravolution AB" },
      { name: "description", content: "Ivan Daza — Swedish tech inventor & founder of Ravolution AB. 28 patents across language learning, voice security, AI trade & K1–K9 education." },
      { property: "og:title", content: "Ivan Daza — Founder & Tech Inventor, Ravolution AB" },
      { property: "og:description", content: "Swedish tech inventor with 28 patents. Founder of Ravolution AB — building deep tech platforms in language, voice security, AI trade and education." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/about` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <Founder />
    </LanguageSync>
  ),
});
