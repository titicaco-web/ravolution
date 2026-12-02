import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import TermsOfService from "@/pages/TermsOfService";

export const Route = createFileRoute("/$lang/terms-of-service")({
  head: ({ params }) => ({
    meta: [
      { title: "Terms of Service | Ravolution AB" },
      { name: "description", content: "The terms that govern use of the Ravolution AB website, forms and services, including liability, intellectual property and governing law." },
      { property: "og:title", content: "Terms of Service | Ravolution AB" },
      { property: "og:description", content: "The terms that govern use of the Ravolution AB website, forms and services, including liability, intellectual property and governing law." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/terms-of-service` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <TermsOfService />
    </LanguageSync>
  ),
});
