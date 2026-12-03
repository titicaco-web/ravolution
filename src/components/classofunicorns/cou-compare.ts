/**
 * Comparison page copy (EN/SV). Facts about other programmes are as published by them,
 * checked 3 December 2026, with links so readers can verify. Ranges for "typical" programmes
 * follow Steve Blank's description of accelerators (5–10%) and venture studios (30–80%).
 */
import type { CouLang } from "./cou-copy";

export type CompareCopy = {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  heads: readonly string[];
  rows: readonly { k: string; v: readonly string[] }[];
  tableNote: string;
  fiTitle: string;
  fiBody: readonly string[];
  fiSourceLabel: string;
  choosingTitle: string;
  choosing: readonly { who: string; pick: string }[];
  sourcesTitle: string;
  sources: readonly { label: string; href: string }[];
  checked: string;
  cta: string;
  back: string;
};

export const compareCopy: Record<CouLang, CompareCopy> = {
  en: {
    title: "ClassOfUnicorns vs accelerators, venture studios and university programmes",
    description:
      "How the startup school that builds your startup compares with accelerators, venture studios, university programmes and Founder Institute: who builds the product, equity, cost and what you learn.",
    eyebrow: "Comparison",
    h1: "ClassOfUnicorns compared with accelerators, venture studios and university programmes",
    intro:
      "There are thousands of accelerators and about a thousand venture studios worldwide. They solve different problems. Here is an honest comparison, so you can choose the right one, even if it isn't us.",
    heads: ["", "ClassOfUnicorns", "Typical accelerator", "Typical venture studio", "University programme (e.g. KTH Innovation)"],
    rows: [
      { k: "What you get", v: ["A course for every step and the actual build of your startup", "A programme, mentors, a network and often funding", "A team that co-founds and builds the company", "Workshops, coaching and a community"] },
      { k: "Who builds the product", v: ["AI agents and Ravolution's advisors, with you leading", "You and your team", "The studio's team", "You and your team"] },
      { k: "Share of your company", v: ["10%, 5% or 0%: you choose", "Often 5–10%", "Often 30–80%", "Usually none"] },
      { k: "Cash investment", v: ["No: you get build, IP and advice instead", "Often", "Often", "Rarely"] },
      { k: "Cost to you", v: ["39,000–149,000 SEK start + 14,900 SEK/month for 3–12 months (excl. VAT)", "Usually free; some charge a fee", "Usually free; paid in equity", "Free"] },
      { k: "Security standard for the product", v: ["Ravolution Build Standard: ISO 27001-aligned, GDPR by design, attack test before launch", "Up to you", "Varies by studio", "Up to you"] },
      { k: "Patents and IP", v: ["Patentability check; patents filed through Ravolution where it fits", "Rarely", "Sometimes", "Sometimes, via the university"] },
      { k: "Who it fits", v: ["Founders who want to build a real company now and learn the craft while doing it", "Teams with a product who want capital and a network", "Founders happy to share most of the company", "Students and researchers"] },
    ],
    tableNote: "\"Typical\" ranges vary by programme; check each programme's own terms.",
    fiTitle: "ClassOfUnicorns and Founder Institute",
    fiBody: [
      "Founder Institute describes itself as the world's largest pre-seed accelerator and runs a Nordics programme from Stockholm. Its FI Agentic Accelerator is ten sessions plus a Funding Day: an AI-personalised curriculum, mentors, and free AI agents to help you do the work yourself. The Nordics Spring 2026 entrance fee was $399, and mentors share in the outcome through FI's Equity Collective.",
      "ClassOfUnicorns is different in kind: the product is built with you, by AI agents and Ravolution's advisors, to a security standard, and the course is the explanation of what is being built. It costs more, because you get a build team, not only a curriculum. If you want a low-cost programme and will build everything yourself, Founder Institute is a good choice. If you want the company built with you, choose ClassOfUnicorns.",
    ],
    fiSourceLabel: "Founder Institute's own pages",
    choosingTitle: "Which one fits you?",
    choosing: [
      { who: "You can build the product yourself and want capital and a network", pick: "An accelerator" },
      { who: "You are a student or researcher and want free support", pick: "Your university's programme" },
      { who: "You are happy to give most of the company to a team that builds it", pick: "A venture studio" },
      { who: "You want the company built with you, keep most or all of it, and learn every step", pick: "ClassOfUnicorns" },
    ],
    sourcesTitle: "Sources",
    sources: [
      { label: "Steve Blank: Is a venture studio right for you? (accelerators 5–10%, studios 30–80%)", href: "https://steveblank.com/2023/01/17/is-a-venture-studio-right-for-you/" },
      { label: "Founder Institute: Nordics programme", href: "https://fi.co/sweden" },
      { label: "Founder Institute: Nordics programme dates and application", href: "https://fi.co/apply/stockholm" },
      { label: "KTH Innovation (free, takes no equity)", href: "https://www.kth.se/launch" },
      { label: "University of East Anglia: venture studio study (1,000+ studios)", href: "https://www.uea.ac.uk/about/news/article/the-business-of-building-businesses" },
    ],
    checked: "Facts about other programmes checked 3 December 2026.",
    cta: "Deliver your idea",
    back: "← ClassOfUnicorns",
  },
  sv: {
    title: "ClassOfUnicorns jämfört med acceleratorer, venture studios och universitetsprogram",
    description:
      "Så står sig startupskolan som bygger din startup mot acceleratorer, venture studios, universitetsprogram och Founder Institute: vem som bygger produkten, ägarandel, kostnad och vad du lär dig.",
    eyebrow: "Jämförelse",
    h1: "ClassOfUnicorns jämfört med acceleratorer, venture studios och universitetsprogram",
    intro:
      "Det finns tusentals acceleratorer och omkring tusen venture studios i världen. De löser olika problem. Här är en ärlig jämförelse, så att du kan välja rätt, även om det inte är vi.",
    heads: ["", "ClassOfUnicorns", "Typisk accelerator", "Typisk venture studio", "Universitetsprogram (t.ex. KTH Innovation)"],
    rows: [
      { k: "Vad du får", v: ["En kurs för varje steg och själva bygget av din startup", "Ett program, mentorer, nätverk och ofta kapital", "Ett team som grundar och bygger bolaget med dig", "Workshops, coachning och en gemenskap"] },
      { k: "Vem bygger produkten", v: ["AI-agenter och Ravolutions rådgivare, med dig som ledare", "Du och ditt team", "Studions team", "Du och ditt team"] },
      { k: "Andel av ditt bolag", v: ["10 %, 5 % eller 0 %: du väljer", "Ofta 5–10 %", "Ofta 30–80 %", "Oftast ingen"] },
      { k: "Kontant investering", v: ["Nej: du får bygge, IP och rådgivning i stället", "Ofta", "Ofta", "Sällan"] },
      { k: "Kostnad för dig", v: ["39 000–149 000 SEK i start + 14 900 SEK/månad i 3–12 månader (exkl. moms)", "Oftast gratis; vissa tar en avgift", "Oftast gratis; betalas med ägarandel", "Gratis"] },
      { k: "Säkerhetsstandard för produkten", v: ["Ravolution Build Standard: i linje med ISO 27001, GDPR från start, attacktest före lansering", "Upp till dig", "Varierar mellan studios", "Upp till dig"] },
      { k: "Patent och IP", v: ["Patenterbarhetskontroll; patent söks via Ravolution när det passar", "Sällan", "Ibland", "Ibland, via universitetet"] },
      { k: "Vem det passar", v: ["Grundare som vill bygga ett riktigt bolag nu och lära sig hantverket under tiden", "Team med en produkt som vill ha kapital och nätverk", "Grundare som gärna delar större delen av bolaget", "Studenter och forskare"] },
    ],
    tableNote: "\"Typiska\" intervall varierar mellan program; kontrollera varje programs egna villkor.",
    fiTitle: "ClassOfUnicorns och Founder Institute",
    fiBody: [
      "Founder Institute beskriver sig som världens största pre-seed-accelerator och driver ett Nordenprogram från Stockholm. Deras FI Agentic Accelerator består av tio träffar plus en Funding Day: en AI-anpassad kursplan, mentorer och gratis AI-agenter som hjälper dig att göra jobbet själv. Anmälningsavgiften för Nordics Spring 2026 var 399 USD, och mentorerna delar i utfallet via FI:s Equity Collective.",
      "ClassOfUnicorns är något annat: produkten byggs med dig, av AI-agenter och Ravolutions rådgivare, enligt en säkerhetsstandard, och kursen förklarar det som byggs. Det kostar mer, eftersom du får ett byggteam, inte bara en kursplan. Vill du ha ett billigt program och bygga allt själv är Founder Institute ett bra val. Vill du att bolaget byggs med dig, välj ClassOfUnicorns.",
    ],
    fiSourceLabel: "Founder Institutes egna sidor",
    choosingTitle: "Vad passar dig?",
    choosing: [
      { who: "Du kan bygga produkten själv och vill ha kapital och nätverk", pick: "En accelerator" },
      { who: "Du är student eller forskare och vill ha gratis stöd", pick: "Ditt universitets program" },
      { who: "Du ger gärna större delen av bolaget till ett team som bygger det", pick: "En venture studio" },
      { who: "Du vill att bolaget byggs med dig, behålla det mesta eller allt, och lära dig varje steg", pick: "ClassOfUnicorns" },
    ],
    sourcesTitle: "Källor",
    sources: [
      { label: "Steve Blank: Is a venture studio right for you? (ägarandelar)", href: "https://steveblank.com/2023/01/17/is-a-venture-studio-right-for-you/" },
      { label: "Founder Institute: Nordenprogrammet", href: "https://fi.co/sweden" },
      { label: "Founder Institute: Nordenprogrammets datum och ansökan", href: "https://fi.co/apply/stockholm" },
      { label: "KTH Innovation (gratis, tar ingen ägarandel)", href: "https://www.kth.se/launch" },
      { label: "University of East Anglia: studie om venture studios (1 000+ studios)", href: "https://www.uea.ac.uk/about/news/article/the-business-of-building-businesses" },
    ],
    checked: "Uppgifter om andra program kontrollerade 3 december 2026.",
    cta: "Skicka in din idé",
    back: "← ClassOfUnicorns",
  },
};
