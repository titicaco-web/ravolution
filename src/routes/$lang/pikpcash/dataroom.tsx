import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import PikpCashDataRoomPage from "@/pages/PikpCashDataRoomPage";

export const Route = createFileRoute("/$lang/pikpcash/dataroom")({
  head: ({ params }) => ({
    meta: [
      { title: "PikpCash® Data Room — Ravolution AB" },
      { name: "description", content: "PikpCash data room — the 2017 model: investor materials, player economics, scenarios and round structure, reproduced unchanged for provenance." },
      { property: "og:title", content: "PikpCash® Data Room — Ravolution AB" },
      { property: "og:description", content: "PikpCash data room — the 2017 model: investor materials, player economics, scenarios and round structure, reproduced unchanged for provenance." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/pikpcash/dataroom` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <PikpCashDataRoomPage />
    </LanguageSync>
  ),
});
