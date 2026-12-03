import { createFileRoute, notFound } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import ClassOfUnicornsComparePage from "@/pages/ClassOfUnicornsComparePage";
import { compareCopy } from "@/components/classofunicorns/cou-compare";
import { isCouLang, type CouLang } from "@/components/classofunicorns/cou-copy";
import { couAlternates, couCompareJsonLd, couCompareUrl } from "@/components/classofunicorns/cou-seo";

export const Route = createFileRoute("/$lang/classofunicorns_/compare")({
  beforeLoad: ({ params }) => {
    if (!isCouLang(params.lang)) throw notFound();
  },
  head: ({ params }) => {
    const lang = (isCouLang(params.lang) ? params.lang : "en") as CouLang;
    const c = compareCopy[lang];
    const url = couCompareUrl(lang);
    return {
      meta: [
        { title: `${c.title} | ClassOfUnicorns` },
        { name: "description", content: c.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:title", content: c.title },
        { property: "og:description", content: c.description },
        { name: "twitter:card", content: "summary" },
        { name: "robots", content: "index, follow, max-snippet:-1" },
      ],
      links: [{ rel: "canonical", href: url }, ...couAlternates(couCompareUrl)],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(couCompareJsonLd(lang, c.title, c.description)) }],
    };
  },
  component: Page,
});

function Page() {
  const { lang } = Route.useParams();
  return (
    <LanguageSync>
      <ClassOfUnicornsComparePage lang={isCouLang(lang) ? lang : "en"} />
    </LanguageSync>
  );
}
