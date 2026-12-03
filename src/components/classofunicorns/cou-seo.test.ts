import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync, existsSync } from "node:fs";
import { couCopy, COU_LANGS } from "./cou-copy";
import { compareCopy } from "./cou-compare";
import { COU_LESSONS, lessonBySlug } from "./cou-lessons";
import { APPLICANT_LESSONS } from "./applicant-lessons";
import { couLandingJsonLd, couLessonJsonLd, couAlternates, couUrl, COU_DEADLINE_ISO } from "./cou-seo";
import { COU_PLANS, COU_MONTHLY } from "@/lib/cou-pricing";

type AnyObj = Record<string, unknown>;
const get = (o: unknown, k: string): unknown => (o as AnyObj)[k];
const shape = (o: unknown): unknown =>
  Array.isArray(o) ? o.length : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, shape(v)])) : typeof o;

describe("ClassOfUnicorns copy", () => {
  test("English and Swedish have the same structure", () => {
    const { learnNote: _a, ...en } = couCopy.en;
    const { learnNote: _b, ...sv } = couCopy.sv;
    assert.deepEqual(shape(sv), shape(en));
    assert.deepEqual(shape(compareCopy.sv), shape(compareCopy.en));
  });

  test("category term is used in titles in both languages", () => {
    assert.match(couCopy.en.htmlTitle.toLowerCase(), /the startup school that builds your startup/);
    assert.match(couCopy.sv.htmlTitle.toLowerCase(), /startupskolan som bygger din startup/);
  });

  test("prices and deadline in the FAQ match the price list", () => {
    for (const lang of COU_LANGS) {
      const faq = couCopy[lang].faqs.find((f) => /cost|kostar/i.test(f.q));
      assert.ok(faq, `cost FAQ missing (${lang})`);
      const text = faq.a.replace(/[\s,]/g, "");
      for (const p of COU_PLANS) assert.ok(text.includes(String(p.start)), `${p.start} missing (${lang})`);
      assert.ok(text.includes(String(COU_MONTHLY)));
    }
    assert.ok(couCopy.en.faqs.some((f) => f.a.includes("15 January 2027")));
    assert.ok(couCopy.sv.faqs.some((f) => f.a.includes("15 januari 2027")));
  });

  test("no cash-investment claim", () => {
    const all = JSON.stringify(couCopy) + JSON.stringify(compareCopy);
    assert.doesNotMatch(all, /we invest (cash|money)|vi investerar (pengar|kontant)/i);
  });

  test("every step links to an existing lesson", () => {
    for (const lang of COU_LANGS) for (const s of couCopy[lang].steps) assert.ok(lessonBySlug(s.slug), s.slug);
    assert.deepEqual(COU_LESSONS.map((l) => l.step), [0, 1, 2, 3, 4, 5, 6, 7]);
    assert.deepEqual(APPLICANT_LESSONS.map((l) => l.id), COU_LESSONS.slice(0, 2).map((l) => l.slug));
  });
});

describe("ClassOfUnicorns structured data", () => {
  const graph = couLandingJsonLd("en")["@graph"] as AnyObj[];
  const byType = (t: string) => graph.find((g) => g["@type"] === t);

  test("course has the deadline and three offers matching the price list", () => {
    const course = byType("Course");
    assert.equal(get(get(course, "hasCourseInstance"), "applicationDeadline"), COU_DEADLINE_ISO);
    assert.equal(COU_DEADLINE_ISO, "2027-01-15");
    const offers = get(course, "offers") as AnyObj[];
    assert.deepEqual(offers.map((o) => Number(o["price"])), COU_PLANS.map((p) => p.start));
    for (const o of offers) {
      assert.equal(o["priceCurrency"], "SEK");
      assert.ok(String(o["description"]).includes(String(COU_MONTHLY)));
    }
  });

  test("FAQPage mirrors the visible FAQ", () => {
    const qs = (get(byType("FAQPage"), "mainEntity") as AnyObj[]).map((q) => q["name"]);
    assert.deepEqual(qs, couCopy.en.faqs.map((f) => f.q));
  });

  test("school, founder and breadcrumbs are present and serialisable", () => {
    assert.equal(get(byType("EducationalOrganization"), "name"), "ClassOfUnicorns");
    assert.equal(get(byType("Person"), "name"), "Ivan Daza");
    assert.ok(byType("BreadcrumbList"));
    for (const lang of COU_LANGS) JSON.parse(JSON.stringify(couLandingJsonLd(lang)));
    for (const l of COU_LESSONS) assert.equal(get((couLessonJsonLd(l)["@graph"] as AnyObj[])[0], "headline"), l.title);
  });

  test("hreflang covers en, sv and x-default", () => {
    assert.deepEqual(couAlternates(couUrl).map((a) => a.hrefLang), ["en", "sv", "x-default"]);
  });
});

describe("ClassOfUnicorns discoverability files", () => {
  test("sitemap lists landing (en, sv), compare and every lesson", () => {
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    for (const path of ["/en/classofunicorns", "/sv/classofunicorns", "/en/classofunicorns/compare", "/sv/classofunicorns/compare", "/en/classofunicorns/learn"])
      assert.ok(sitemap.includes(`<loc>https://ravolution.se${path}</loc>`), path);
    for (const l of COU_LESSONS) assert.ok(sitemap.includes(`<loc>https://ravolution.se/en/classofunicorns/learn/${l.slug}</loc>`), l.slug);
  });

  test("llms files name the category and link compare and lessons", () => {
    for (const f of ["public/llms.txt", "public/llm.txt", "public/llms-full.txt"]) {
      if (!existsSync(f)) continue;
      const t = readFileSync(f, "utf8").toLowerCase();
      assert.ok(t.includes("the startup school that builds your startup"), f);
      assert.ok(t.includes("/en/classofunicorns/compare"), f);
      assert.ok(t.includes("/en/classofunicorns/learn"), f);
    }
  });
});
