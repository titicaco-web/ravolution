import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import AlarmSolePage from "@/pages/AlarmSolePage";

export const Route = createFileRoute("/$lang/alarmsole")({
  head: ({ params }) => ({
    meta: [
      { title: "AlarmSole™ | Connected Footwear Safety Platform — Ravolution" },
      { name: "description", content: "AlarmSole is a patent-pending connected footwear safety platform that turns a deliberate foot gesture into SOS, live location and emergency workflows. Built by Ravolution AB." },
      { property: "og:title", content: "AlarmSole™ — Connected Footwear · Personal Safety · Patent Pending" },
      { property: "og:description", content: "A discreet connected safety sole activated through the foot — sending SOS, live location and app-based emergency workflows." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/alarmsole` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <AlarmSolePage />
    </LanguageSync>
  ),
});
