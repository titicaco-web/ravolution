import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import BlogPodcast from "@/pages/BlogPodcast";

export const Route = createFileRoute("/$lang/blog")({
  head: ({ params }) => ({
    meta: [
      { title: "Blog & Podcast — Articles by Ivan Daza | Ravolution AB" },
      { name: "description", content: "Articles, interviews and podcast episodes from Ravolution AB and founder Ivan Daza on invention, patents, platforms and entrepreneurship." },
      { property: "og:title", content: "Blog & Podcast — Articles by Ivan Daza | Ravolution AB" },
      { property: "og:description", content: "Articles, interviews and podcast episodes from Ravolution AB and founder Ivan Daza on invention, patents, platforms and entrepreneurship." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/blog` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <BlogPodcast />
    </LanguageSync>
  ),
});
