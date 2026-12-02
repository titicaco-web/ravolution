import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import SalesPartnerPage from "@/pages/SalesPartnerPage";

export const Route = createFileRoute("/es/socio-comercial")({
  head: () => ({
    meta: [
      { title: "Programa de socios comerciales | Ravolution AB" },
      { name: "description", content: "Únete a Ravolution AB como socio comercial y gana comisiones presentando plataformas patentadas y alianzas de construcción por participación." },
      { property: "og:title", content: "Programa de socios comerciales | Ravolution AB" },
      { property: "og:description", content: "Únete a Ravolution AB como socio comercial y gana comisiones presentando plataformas patentadas y alianzas de construcción por participación." },
      { property: "og:url", content: "https://ravolution.se/es/socio-comercial" },
    ],
  }),
  component: () => (
    <LanguageSync>
      <SalesPartnerPage />
    </LanguageSync>
  ),
});
