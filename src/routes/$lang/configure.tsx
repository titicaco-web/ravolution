import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import ConfigurePage from "@/pages/ConfigurePage";

export const Route = createFileRoute("/$lang/configure")({
  head: ({ params }) => ({
    meta: [
      { title: "Platform Builder | Scope & Cost Your Product — Ravolution" },
      { name: "description", content: "Configure the modules your platform needs — AI, payments, dashboards, apps — and get an instant scope estimate from Ravolution's venture studio team." },
      { property: "og:title", content: "Platform Builder | Scope & Cost Your Product — Ravolution" },
      { property: "og:description", content: "Pick your modules, get an instant scope estimate, and submit your spec to Ravolution's build team." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/configure` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <ConfigurePage />
    </LanguageSync>
  ),
});
