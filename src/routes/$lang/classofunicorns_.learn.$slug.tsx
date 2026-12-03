import { createFileRoute, notFound } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import { ClassOfUnicornsLesson } from "@/pages/ClassOfUnicornsLearnPage";
import { lessonBySlug } from "@/components/classofunicorns/cou-lessons";
import { couLessonJsonLd, couLessonUrl } from "@/components/classofunicorns/cou-seo";

export const Route = createFileRoute("/$lang/classofunicorns_/learn/$slug")({
  beforeLoad: ({ params }) => {
    if (params.lang !== "en" || !lessonBySlug(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const l = lessonBySlug(params.slug);
    if (!l) return {};
    const title = `${l.title} | ClassOfUnicorns lesson`;
    const url = couLessonUrl(l.slug);
    return {
      meta: [
        { title },
        { name: "description", content: l.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:title", content: l.title },
        { property: "og:description", content: l.description },
        { property: "article:author", content: "Ivan Daza" },
        { name: "twitter:card", content: "summary" },
        { name: "robots", content: "index, follow, max-snippet:-1" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(couLessonJsonLd(l)) }],
    };
  },
  component: Page,
});

function Page() {
  const { slug } = Route.useParams();
  const l = lessonBySlug(slug);
  if (!l) return null;
  return (
    <LanguageSync>
      <ClassOfUnicornsLesson lesson={l} />
    </LanguageSync>
  );
}
