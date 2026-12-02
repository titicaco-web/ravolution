import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import StoryPage from "@/pages/StoryPage";

export const Route = createFileRoute("/$lang/story")({
  head: ({ params }) => ({
    meta: [
      { title: "Ravolution AB — Twenty-seven years of building what didn't exist yet" },
      { name: "description", content: "From a 1998 aircraft patent to an invention company shipping patented platforms today — the story of Ivan Daza and Ravolution AB." },
      { property: "og:title", content: "Ravolution AB — Twenty-seven years of building what didn't exist yet" },
      { property: "og:description", content: "From a 1998 aircraft patent to an invention company shipping patented platforms today — the story of Ivan Daza and Ravolution AB." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/story` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <StoryPage />
    </LanguageSync>
  ),
});
