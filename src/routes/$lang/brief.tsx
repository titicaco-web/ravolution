import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import BriefPage from "@/pages/BriefPage";

export const Route = createFileRoute("/$lang/brief")({
  head: ({ params }) => ({
    meta: [
      { title: "Send a Project Brief | Ravolution AB" },
      { name: "description", content: "Share your platform idea, files and goals with Ravolution AB. We review every brief and reply with a scoped proposal for building it together." },
      { property: "og:title", content: "Send a Project Brief | Ravolution AB" },
      { property: "og:description", content: "Share your platform idea, files and goals with Ravolution AB. We review every brief and reply with a scoped proposal for building it together." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/brief` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <BriefPage />
    </LanguageSync>
  ),
});
