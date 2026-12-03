/**
 * ClassOfUnicorns SEO and AI-search helpers: URLs, hreflang and schema.org JSON-LD.
 * During the beta the canonical pages live on ravolution.se; ClassOfUnicorns.com redirects here.
 */
import { COU_PLANS, COU_MONTHLY, COU_AI_INCLUDED } from "@/lib/cou-pricing";
import { COU_LESSONS, type Lesson } from "./cou-lessons";
import { couCopy, COU_LANGS, type CouLang } from "./cou-copy";

export const SITE = "https://ravolution.se";
export const couUrl = (lang: CouLang) => `${SITE}/${lang}/classofunicorns`;
export const couCompareUrl = (lang: CouLang) => `${SITE}/${lang}/classofunicorns/compare`;
export const couLearnUrl = () => `${SITE}/en/classofunicorns/learn`;
export const couLessonUrl = (slug: string) => `${SITE}/en/classofunicorns/learn/${slug}`;

/** Application deadline and course facts (owner decisions, 3 Dec 2026). */
export const COU_DEADLINE_ISO = "2027-01-15";
const ORG_ID = `${SITE}/#organization`;
const SCHOOL_ID = `${SITE}/en/classofunicorns#school`;
const COURSE_ID = `${SITE}/en/classofunicorns#course`;
const IVAN_ID = `${SITE}/en/about#ivan-daza`;

export function couAlternates(path: (l: CouLang) => string) {
  return [
    ...COU_LANGS.map((l) => ({ rel: "alternate", hrefLang: l, href: path(l) })),
    { rel: "alternate", hrefLang: "x-default", href: path("en") },
  ];
}

const school = (lang: CouLang) => ({
  "@type": "EducationalOrganization",
  "@id": SCHOOL_ID,
  name: "ClassOfUnicorns",
  alternateName: "ClassOfUnicorns School",
  slogan: couCopy[lang].category,
  description: couCopy[lang].answer,
  url: couUrl(lang),
  sameAs: ["https://classofunicorns.com"],
  parentOrganization: { "@type": "Organization", "@id": ORG_ID, name: "Ravolution AB", url: SITE },
  founder: { "@id": IVAN_ID },
  areaServed: "Worldwide",
  address: { "@type": "PostalAddress", addressLocality: "Stockholm", addressCountry: "SE" },
});

const ivan = {
  "@type": "Person",
  "@id": IVAN_ID,
  name: "Ivan Daza",
  jobTitle: "Founder and CEO, Ravolution AB",
  worksFor: { "@id": ORG_ID },
  url: `${SITE}/en/about`,
  sameAs: ["https://www.linkedin.com/in/ivandaza"],
  description: "Swedish inventor and founder; programming since 1981, building platforms since 1998, 28 patents and 369 claims.",
};

const course = (lang: CouLang) => {
  const c = couCopy[lang];
  return {
    "@type": "Course",
    "@id": COURSE_ID,
    name: lang === "sv" ? "ClassOfUnicorns: startupskolan som bygger din startup" : "ClassOfUnicorns: the startup school that builds your startup",
    description: c.answer,
    inLanguage: "en",
    url: couUrl(lang),
    provider: { "@id": SCHOOL_ID },
    educationalLevel: "Beginner to advanced founders",
    teaches: COU_LESSONS.map((l) => l.title),
    syllabusSections: COU_LESSONS.map((l) => ({ "@type": "Syllabus", name: l.title, description: l.description, url: couLessonUrl(l.slug) })),
    hasCourseInstance: {
      "@type": "CourseInstance",
      name: lang === "sv" ? "Första kullen" : "First cohort",
      courseMode: "Online",
      courseWorkload: "P3M/P12M",
      applicationDeadline: COU_DEADLINE_ISO,
      instructor: { "@id": IVAN_ID },
      location: { "@type": "VirtualLocation", url: "https://thecreator.ravolution.se" },
    },
    offers: COU_PLANS.map((p) => ({
      "@type": "Offer",
      category: "Paid",
      name: `Share ${p.share}% with the school`,
      price: String(p.start),
      priceCurrency: "SEK",
      description: `Starting cost ${p.start} SEK excl. VAT, then ${COU_MONTHLY} SEK per month for 3–12 months including ${COU_AI_INCLUDED} SEK of AI operations. Offered after acceptance.`,
      priceSpecification: [
        { "@type": "UnitPriceSpecification", price: String(p.start), priceCurrency: "SEK", valueAddedTaxIncluded: false, name: "Starting cost" },
        { "@type": "UnitPriceSpecification", price: String(COU_MONTHLY), priceCurrency: "SEK", unitCode: "MON", valueAddedTaxIncluded: false, name: "Monthly" },
      ],
      url: couUrl(lang),
    })),
  };
};

const faq = (lang: CouLang) => ({
  "@type": "FAQPage",
  mainEntity: couCopy[lang].faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const breadcrumbs = (items: { name: string; url: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
});

/** Landing page graph: school, course with offers, FAQ, founder, breadcrumbs. */
export function couLandingJsonLd(lang: CouLang) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      school(lang),
      course(lang),
      faq(lang),
      ivan,
      breadcrumbs([
        { name: "Ravolution", url: `${SITE}/${lang}` },
        { name: "ClassOfUnicorns", url: couUrl(lang) },
      ]),
    ],
  };
}

export function couCompareJsonLd(lang: CouLang, title: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: title, description, url: couCompareUrl(lang), about: { "@id": SCHOOL_ID }, inLanguage: lang, dateModified: "2026-12-03" },
      breadcrumbs([
        { name: "ClassOfUnicorns", url: couUrl(lang) },
        { name: lang === "sv" ? "Jämförelse" : "Comparison", url: couCompareUrl(lang) },
      ]),
    ],
  };
}

export function couLearnIndexJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "ClassOfUnicorns lessons",
        itemListElement: COU_LESSONS.map((l, i) => ({ "@type": "ListItem", position: i + 1, name: l.title, url: couLessonUrl(l.slug) })),
      },
      breadcrumbs([
        { name: "ClassOfUnicorns", url: couUrl("en") },
        { name: "Lessons", url: couLearnUrl() },
      ]),
    ],
  };
}

export function couLessonJsonLd(l: Lesson) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: l.title,
        description: l.description,
        url: couLessonUrl(l.slug),
        author: { "@id": IVAN_ID, "@type": "Person", name: "Ivan Daza" },
        publisher: { "@id": ORG_ID, "@type": "Organization", name: "Ravolution AB" },
        isPartOf: { "@id": COURSE_ID },
        datePublished: "2026-12-03",
        inLanguage: "en",
        timeRequired: "PT3M",
      },
      breadcrumbs([
        { name: "ClassOfUnicorns", url: couUrl("en") },
        { name: "Lessons", url: couLearnUrl() },
        { name: l.title, url: couLessonUrl(l.slug) },
      ]),
    ],
  };
}
