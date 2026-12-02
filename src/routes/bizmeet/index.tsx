import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import BizMeetPage from "@/pages/BizMeetPage";

export const Route = createFileRoute("/bizmeet/")({
  head: () => ({
    meta: [
      { title: "BizMeet™ | White-Label Event & Community Platform — Ravolution" },
      { name: "description", content: "Turn your event or professional community into a year-round business network. Bizmeet connects the right people before, during and after an event — under your own brand." },
      { property: "og:title", content: "BizMeet™ — White-Label Event & Community Platform" },
      { property: "og:description", content: "Turn your event or professional community into a year-round business network. Under your own brand." },
      { property: "og:url", content: "https://ravolution.se/bizmeet/" },
    ],
  }),
  component: () => (
    <LanguageSync>
      <BizMeetPage />
    </LanguageSync>
  ),
});
