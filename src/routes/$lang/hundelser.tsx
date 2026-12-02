import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import HundelserPage from "@/pages/HundelserPage";

export const Route = createFileRoute("/$lang/hundelser")({
  head: ({ params }) => ({
    meta: [
      { title: "Hundelser.se – Swedish Dog Community Platform for Acquisition" },
      { name: "description", content: "Hundelser is a Swedish social platform for dog owners, combining community content, dog profiles, friendships, activities, challenges and marketplace potential. The platform is available for acquisition." },
      { property: "og:title", content: "Hundelser.se – Swedish Dog Community Platform for Acquisition" },
      { property: "og:description", content: "A Swedish social platform for dog owners — profiles, community content, friendships, activities, challenges and marketplace opportunities. Available for acquisition." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/hundelser` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <HundelserPage />
    </LanguageSync>
  ),
});
