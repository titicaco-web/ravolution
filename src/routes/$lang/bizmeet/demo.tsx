import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import BizMeetDemoPage from "@/pages/BizMeetDemoPage";

export const Route = createFileRoute("/$lang/bizmeet/demo")({
  head: ({ params }) => ({
    meta: [
      { title: "BizMeet™ Live Demo | White-Label Community Platform — Ravolution AB" },
      { name: "description", content: "Explore a live BizMeet demo: AI matchmaking, 1-to-1 meetings, events and community — all under your own brand." },
      { property: "og:title", content: "BizMeet™ Live Demo — Ravolution AB" },
      { property: "og:description", content: "Explore a live BizMeet demo: matchmaking, meetings, events and community under your own brand." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/bizmeet/demo` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <BizMeetDemoPage />
    </LanguageSync>
  ),
});
