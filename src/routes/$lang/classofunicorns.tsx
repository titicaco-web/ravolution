import { createFileRoute, notFound } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import ClassOfUnicornsPage from "@/pages/ClassOfUnicornsPage";
import { couCopy, isCouLang, type CouLang } from "@/components/classofunicorns/cou-copy";
import { couAlternates, couLandingJsonLd, couUrl } from "@/components/classofunicorns/cou-seo";

// Beta in English and Swedish. Canonical stays on ravolution.se until ClassOfUnicorns.com launches
// (see docs/classofunicorns/seo-strategy.md for the 301 plan).
export const Route = createFileRoute("/$lang/classofunicorns")({
  beforeLoad: ({ params }) => {
    if (!isCouLang(params.lang)) throw notFound();
  },
  head: ({ params }) => {
    const lang = (isCouLang(params.lang) ? params.lang : "en") as CouLang;
    const c = couCopy[lang];
    const url = couUrl(lang);
    return {
      meta: [
        { title: c.htmlTitle },
        { name: "description", content: c.metaDescription },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:title", content: c.htmlTitle },
        { property: "og:description", content: c.metaDescription },
        { property: "og:locale", content: lang === "sv" ? "sv_SE" : "en_GB" },
        { property: "og:site_name", content: "Ravolution" },
        { name: "twitter:card", content: "summary" },
        { name: "robots", content: "index, follow, max-snippet:-1" },
      ],
      links: [{ rel: "canonical", href: url }, ...couAlternates(couUrl)],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(couLandingJsonLd(lang)) }],
    };
  },
  component: Page,
});

function Page() {
  const { lang } = Route.useParams();
  return (
    <LanguageSync>
      <ClassOfUnicornsPage lang={isCouLang(lang) ? lang : "en"} />
    </LanguageSync>
  );
}
