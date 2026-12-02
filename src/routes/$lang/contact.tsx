import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import ContactPage from "@/pages/ContactPage";

export const Route = createFileRoute("/$lang/contact")({
  head: ({ params }) => ({
    meta: [
      { title: "Contact Ravolution | Talk to Ravolution AB" },
      { name: "description", content: "Contact Ravolution AB about platform partnerships, licensing, acquisitions or investment. Direct line to founder Ivan Daza and the Ravolution team." },
      { property: "og:title", content: "Contact Ravolution | Talk to Ravolution AB" },
      { property: "og:description", content: "Contact Ravolution AB about platform partnerships, licensing, acquisitions or investment." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/contact` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <ContactPage />
    </LanguageSync>
  ),
});
