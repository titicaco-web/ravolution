import { createFileRoute } from "@tanstack/react-router";
import DraknastePage from "@/pages/DraknastePage";

export const Route = createFileRoute("/$lang/eaktiebok-draknaste")({
  head: ({ params }) => ({
    meta: [
      { title: "Digital Share Register — Draknäste | Ravolution AB" },
      { name: "description", content: "A digital share register (e-aktiebok) demo for Draknäste companies, built by Ravolution AB to keep ownership records clear and up to date." },
      { property: "og:title", content: "Digital Share Register — Draknäste | Ravolution AB" },
      { property: "og:description", content: "A digital share register (e-aktiebok) demo for Draknäste companies, built by Ravolution AB to keep ownership records clear and up to date." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/eaktiebok-draknaste` },
    ],
  }),
  component: DraknastePage,
});
