import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import PrivacyPolicy from "@/pages/PrivacyPolicy";

export const Route = createFileRoute("/$lang/privacy-policy")({
  head: ({ params }) => ({
    meta: [
      { title: "Privacy Policy | Ravolution AB" },
      { name: "description", content: "How Ravolution AB collects, uses and protects personal data submitted through this website, in line with GDPR, and how to exercise your rights." },
      { property: "og:title", content: "Privacy Policy | Ravolution AB" },
      { property: "og:description", content: "How Ravolution AB collects, uses and protects personal data submitted through this website, in line with GDPR, and how to exercise your rights." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/privacy-policy` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <PrivacyPolicy />
    </LanguageSync>
  ),
});
