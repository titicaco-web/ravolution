import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import ServicesPage from "@/pages/ServicesPage";

export const Route = createFileRoute("/es/servicios")({
  head: () => ({
    meta: [
      { title: "Servicios — Construimos, marca y patentes | Ravolution AB" },
      { name: "description", content: "Ravolution AB diseña, construye, crea marcas y patenta plataformas digitales junto a fundadores, desde la ingeniería hasta la estrategia de PI." },
      { property: "og:title", content: "Servicios — Construimos, marca y patentes | Ravolution AB" },
      { property: "og:description", content: "Ravolution AB diseña, construye, crea marcas y patenta plataformas digitales junto a fundadores, desde la ingeniería hasta la estrategia de PI." },
      { property: "og:url", content: "https://ravolution.se/es/servicios" },
    ],
  }),
  component: () => (
    <LanguageSync>
      <ServicesPage />
    </LanguageSync>
  ),
});
