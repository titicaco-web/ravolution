import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import AngelInvestor from "@/pages/AngelInvestor";

export const Route = createFileRoute("/$lang/angel-investor")({
  head: ({ params }) => ({
    meta: [
      { title: "Angel Partnership — Build-for-Equity | Ravolution AB" },
      { name: "description", content: "Partner with Ravolution AB as an angel: we contribute build, IP, brand and go-to-market for equity in early-stage platforms. No cash investment." },
      { property: "og:title", content: "Angel Partnership — Build-for-Equity | Ravolution AB" },
      { property: "og:description", content: "Partner with Ravolution AB as an angel: we contribute build, IP, brand and go-to-market for equity in early-stage platforms. No cash investment." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/angel-investor` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <AngelInvestor />
    </LanguageSync>
  ),
});
