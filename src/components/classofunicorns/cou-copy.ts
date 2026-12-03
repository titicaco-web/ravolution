/**
 * ClassOfUnicorns landing page copy, English and Swedish (beta on ravolution.se).
 * Category line used everywhere: "the startup school that builds your startup".
 * Prices exclude VAT and must match src/lib/cou-pricing.ts.
 */
export type CouLang = "en" | "sv";
export const COU_LANGS: readonly CouLang[] = ["en", "sv"];
export const isCouLang = (l: string): l is CouLang => l === "en" || l === "sv";

export type CouCopy = {
  htmlTitle: string;
  metaDescription: string;
  category: string;
  nav: { school: string; steps: string; council: string; compare: string; learn: string; founder: string; apply: string };
  eyebrow: string;
  h1: string;
  intro: string;
  answer: string;
  cohort: { deadline: string; first: string; time: string };
  payNote: string;
  notReady: string;
  notReadyLink: string;
  stats: readonly { n: string; t: string; dark?: boolean }[];
  schoolTitle: string;
  schoolTitleAccent: string;
  platforms: readonly { tag: string; h: string; p: string; gold?: boolean }[];
  stepsEyebrow: string;
  stepsTitle: string;
  principles: readonly (readonly [string, string])[];
  steps: readonly { tag: string; h: string; gate: string; lesson: string; slug: string }[];
  gateLabel: string;
  lessonLabel: string;
  councilTitle: string;
  councilAccent: string;
  council: { advisors: [string, string, string]; chair: [string, string, string]; final: [string, string, string] };
  compareEyebrow: string;
  compareTitle: string;
  compareBody: string;
  compareRows: readonly { k: string; cou: string; acc: string; studio: string }[];
  compareHeads: { cou: string; acc: string; studio: string };
  compareLink: string;
  learnEyebrow: string;
  learnTitle: string;
  learnBody: string;
  learnLink: string;
  learnNote?: string;
  founderEyebrow: string;
  founderTitle: string;
  founderBody: readonly string[];
  founderRole: string;
  storyLink: string;
  aboutLink: string;
  faqTitle: string;
  faqs: readonly { q: string; a: string }[];
  applyTitle: string;
  applySteps: readonly (readonly [string, string])[];
  applyAim: string;
  form: {
    name: string; email: string; idea: string; ideaPh: string; link: string; submit: string; sending: string;
    deadlineNote: string; privacy: string; privacyLink: string; error: string;
    thanksTitle: string; thanksBody: string; privateLink: string; privateLinkText: string; privateLinkAfter: string;
  };
  feedback: {
    eyebrow: string; title: string; body: string; pitch: string; pitchPh: string; deck: string; submit: string;
    thanksTitle: string; thanksBody: string; privacy: string;
  };
  footer: string;
  footerLinks: { trust: string; thecreator: string; privacy: string };
};

const DEADLINE_EN = "15 January 2027";
const DEADLINE_SV = "15 januari 2027";

export const couCopy: Record<CouLang, CouCopy> = {
  en: {
    htmlTitle: "ClassOfUnicorns — the startup school that builds your startup | Ravolution",
    metaDescription:
      "The startup school that builds your startup: learn every step while AI agents and Ravolution's advisors build your MVP, pilots and investor material with you. First cohort, apply by 15 January 2027.",
    category: "The startup school that builds your startup",
    nav: { school: "The school", steps: "The 8 steps", council: "AI council", compare: "Compare", learn: "Lessons", founder: "Founder's note", apply: "Deliver your idea" },
    eyebrow: "The startup school that builds your startup",
    h1: "We run this school until one of our students builds a unicorn.",
    intro:
      "Our idea is simple. You bring the idea, the brainpower and the vision. We bring teachers, advisors and our Founder Operating System, TheCreator. During the course we deliver a real startup together.",
    answer:
      "ClassOfUnicorns is the startup school that builds your startup. Run by Ravolution AB in Stockholm, it combines a short course for every step with the actual build: AI agents and advisors create your MVP to a real security standard, run your first pilots and prepare your investor material, while you lead the company. You pay more up front or share 5–10% with the school; with the 0% model you keep everything.",
    cohort: { deadline: `Apply by ${DEADLINE_EN}`, first: "First cohort", time: "Applying takes about 5 minutes, 2 if your pitch is ready" },
    payNote: "You pay only once you're accepted and choose to join. If it's a no, we tell you why.",
    notReady: "Not ready yet?",
    notReadyLink: "Send us your pitch and get personal feedback →",
    stats: [
      { n: "12 months", t: "is the target, from idea to a launched startup" },
      { n: "8 steps", t: "each one gated by evidence, each one a lesson" },
      { n: "28 patents", t: "and 369 claims behind the studio that teaches you" },
      { n: "1 unicorn", t: "is the goal. We hope it's yours.", dark: true },
    ],
    schoolTitle: "Not just a course.",
    schoolTitleAccent: "The actual build of your startup.",
    platforms: [
      { tag: "01 · Learning platform", h: "Entrepreneurship, step by step", p: "A short lesson for every step: why it matters, how to do it, an example and a checklist." },
      { tag: "02 · Advisor platform", h: "Teachers who are co-founders", p: "We know a lot and love to share it. Expect methods, ideas and some harsh strategic advice." },
      { tag: "03 · Startup school", h: "Your case, this semester", p: "You study your own company. Every assignment is a piece of your startup, not a made-up exercise." },
      { tag: "04 · Founder Operating System", h: "TheCreator does the heavy lifting", p: "AI agents build, research and report inside your rules and budget. MVP, pitch deck, investor outreach: all in one workspace.", gold: true },
    ],
    stepsEyebrow: "The default setup every project gets",
    stepsTitle: "Eight steps. Do, prove, decide, learn.",
    principles: [
      ["Do", "AI agents and you do the work"],
      ["Prove", "an evidence gate before the next step"],
      ["Decide", "the AI council recommends, you approve"],
      ["Learn", "a short lesson explains the step"],
    ],
    steps: [
      { tag: "Step 0 · Apply", h: "Idea brief and founder profile", gate: "accepted by the school.", lesson: "what a venture studio does, and what you own.", slug: "venture-studio-what-you-own" },
      { tag: "Step 1 · Imagine", h: "Problem, customer, why you", gate: "the problem written in the customer's own words.", lesson: "finding a real problem.", slug: "finding-a-real-problem" },
      { tag: "Step 2 · Validate", h: "Interviews, competitors, market, pricing test", gate: "a go/no-go memo.", lesson: "evidence over opinions.", slug: "validate-a-startup-idea" },
      { tag: "Step 3 · Plan", h: "Business model, MVP spec, patent and legal check", gate: "spec and risks approved.", lesson: "scope, and what not to build.", slug: "plan-what-not-to-build" },
      { tag: "Step 4 · Build MVP", h: "Agents debate, compare with the global market, then build", gate: "Build Standard checklist green, attack test on staging.", lesson: "how software gets built safely.", slug: "build-an-mvp-safely" },
      { tag: "Step 5 · Pilot", h: "First 3–5 users, ideally paying", gate: "a metric defined in advance is hit.", lesson: "paid pilots vs free trials.", slug: "paid-pilots-vs-free-trials" },
      { tag: "Step 6 · Fundraise", h: "Pitch deck, investment memo, data room, investor list", gate: "you approve every message. Nothing is sent automatically.", lesson: "how investors think.", slug: "how-investors-think" },
      { tag: "Step 7 · Grow", h: "Weekly metrics, decisions, promised vs delivered", gate: "ongoing, logged in the Trust Ledger.", lesson: "running the company.", slug: "running-the-company" },
    ],
    gateLabel: "Gate",
    lessonLabel: "Lesson",
    councilTitle: "Several AIs argue.",
    councilAccent: "One decides. You approve.",
    council: {
      advisors: ["Advisors", "ChatGPT, Grok and Gemini each propose", "On every important decision, each one gives a proposal and the risks it sees. Replit can join as a builder for apps and mockups."],
      chair: ["Chair", "Claude weighs it and writes the recommendation", "Where the others disagreed, and why, is recorded in the open."],
      final: ["Final call", "You and your teacher", "A human approves. The decision log keeps everything."],
    },
    compareEyebrow: "How we compare",
    compareTitle: "A venture studio's build, at an accelerator's equity, with a course included.",
    compareBody:
      "Accelerators give you a programme and mentors; you build the product yourself. Venture studios build it with you but usually take a large share of the company. ClassOfUnicorns builds it with you, teaches you every step, and lets you choose how much to share.",
    compareHeads: { cou: "ClassOfUnicorns", acc: "Typical accelerator", studio: "Typical venture studio" },
    compareRows: [
      { k: "Who builds the product", cou: "AI agents and Ravolution's advisors, with you leading", acc: "You and your team", studio: "The studio's team" },
      { k: "Share of your company", cou: "10%, 5% or 0%: you choose", acc: "Often 5–10%", studio: "Often 30–80%" },
      { k: "Course included", cou: "Yes, a lesson for every step", acc: "Workshops and mentoring", studio: "Rarely" },
      { k: "Security standard for the product", cou: "Ravolution Build Standard: ISO 27001-aligned, GDPR by design", acc: "Up to you", studio: "Varies" },
    ],
    compareLink: "See the full comparison →",
    learnEyebrow: "Free lessons",
    learnTitle: "The course, step by step",
    learnBody: "Every step of the school comes with a three-minute lesson. Read them free, before you apply.",
    learnLink: "Read all eight lessons →",
    founderEyebrow: "A note from the founder",
    founderTitle: "I haven't founded a unicorn yet. That irritates me.",
    founderBody: [
      "Not because of the money. Simply because I know I have the capacity, and I have been close several times. Some ideas were stolen. Others were interrupted by co-owners. And some died of my own stupidity, like writing an article describing Skype three years before it existed. It would have been slightly smarter to keep my mouth shut and build it myself.",
      "So the idea of this school is to launch one or several unicorns together with our students. I dearly hope you are the one.",
    ],
    founderRole: "Founder, ClassOfUnicorns and Ravolution AB. Coding since 1981.",
    storyLink: "Read the story",
    aboutLink: "About Ravolution",
    faqTitle: "Questions and answers",
    faqs: [
      { q: "What is ClassOfUnicorns?", a: "The startup school that builds your startup. Run by Ravolution AB in Stockholm, it combines a short lesson for every step with the actual build of your company: AI agents and advisors create the MVP, run the first pilots and prepare the investor material, while you lead the company." },
      { q: "How is it different from an accelerator?", a: "Accelerators give you a programme, mentors and often funding, and you build the product yourself. In ClassOfUnicorns the product is built with you, to a real security standard, and the course explains every step as you go. Ravolution does not invest cash." },
      { q: "How is it different from a venture studio?", a: "Venture studios also build with you, but usually take a large share of the company, often 30–80%. In ClassOfUnicorns you choose: share 10%, 5% or nothing with the school, and pay more up front the less you share." },
      { q: "What does it cost?", a: "After acceptance you choose one of three models: share 10% and pay 39,000 SEK to start, share 5% and pay 89,000 SEK, or share 0% and pay 149,000 SEK. All three add 14,900 SEK per month for 3–12 months, including 4,900 SEK of AI operations each month. Prices exclude VAT. You pay only once you're accepted and choose to join." },
      { q: "Do I need a technical co-founder?", a: "No. AI agents and Ravolution's advisors build the MVP with you, to the Ravolution Build Standard: ISO 27001-aligned security and GDPR by design, on certified infrastructure." },
      { q: "When is the deadline?", a: `Apply to the first cohort by ${DEADLINE_EN}. Applying takes about five minutes, two if your pitch is ready. You get an answer by email and on your private page; if it's a no, a short note on why.` },
      { q: "Where does it take place?", a: "The work happens online in TheCreator, Ravolution's Founder Operating System, so you can join from anywhere. Ravolution is based in Stockholm, Sweden." },
      { q: "Who owns the company?", a: "You do. The company is yours and you lead it. Depending on the model you choose, ClassOfUnicorns School, run by Ravolution AB, holds 10%, 5% or nothing." },
      { q: "Is my idea kept private?", a: "Yes. Your application is read by Ivan Daza and the teachers, and reviewed with the AI models in our AI council. It is never published." },
    ],
    applyTitle: "Start by delivering your idea here.",
    applySteps: [
      [`1. You apply by ${DEADLINE_EN}.`, "Tell us the idea and who you are. About 5 minutes, 2 if your pitch is ready."],
      ["2. We respond shortly.", ""],
      ["3. Accepted?", "We show you the cost models. You pay only if you choose to join; then we activate you and your concept as a student in the first cohort, with your own case in the class."],
      ["Not accepted?", "You get a short note on why."],
    ],
    applyAim: "The aim is a launched startup within 12 months, built to become a unicorn. If it doesn't get there, we can assure you that you will learn a lot.",
    form: {
      name: "Your name", email: "Email", idea: "Your idea", ideaPh: "What is it, who is it for, and why you?",
      link: "Link to a deck, repo or website (optional)", submit: "Deliver your idea", sending: "Sending…",
      deadlineNote: `Apply by ${DEADLINE_EN}. You pay only once you're accepted and choose to join.`,
      privacy: "Your idea stays private and is only read by the ClassOfUnicorns team. See our", privacyLink: "privacy policy",
      error: "Something went wrong. Please try again, or email ivan.daza@ravolution.se.",
      thanksTitle: "Thank you. Your idea is with us.",
      thanksBody: "We'll respond shortly. If you're accepted, we'll show you the cost models. If not, you'll get a short note on why.",
      privateLink: "Follow it on your private page:", privateLinkText: "open my page", privateLinkAfter: ". Bookmark it; the link is your key, so keep it to yourself.",
    },
    feedback: {
      eyebrow: "Not ready to apply yet?", title: "Send us your pitch. Get honest feedback.",
      body: "You'll get feedback from the founder personally, together with our AI council: ChatGPT, Grok and Gemini each challenge your pitch, Claude sums up what to fix, and Ivan tells you what he really thinks. Free, and no obligation to apply.",
      pitch: "Your pitch", pitchPh: "The problem, who has it, your solution, and why now", deck: "Link to your deck (optional, https://)",
      submit: "Send my pitch for feedback", thanksTitle: "Thank you. Your pitch is with us.",
      thanksBody: `You'll get personal feedback by email. When you're ready, apply by ${DEADLINE_EN}.`,
      privacy: "Your pitch stays private. It is read by Ivan and reviewed with the AI models in our AI council. See our",
    },
    footer: "ClassOfUnicorns is a beta programme by Ravolution AB, Stockholm. It moves to ClassOfUnicorns.com after the beta.",
    footerLinks: { trust: "Trust", thecreator: "TheCreator", privacy: "Privacy" },
  },
  sv: {
    htmlTitle: "ClassOfUnicorns — startupskolan som bygger din startup | Ravolution",
    metaDescription:
      "Startupskolan som bygger din startup: lär dig varje steg medan AI-agenter och Ravolutions rådgivare bygger din MVP, dina piloter och ditt investerarmaterial med dig. Första kullen, ansök senast 15 januari 2027.",
    category: "Startupskolan som bygger din startup",
    nav: { school: "Skolan", steps: "De 8 stegen", council: "AI-rådet", compare: "Jämför", learn: "Lektioner", founder: "Grundarens ord", apply: "Skicka in din idé" },
    eyebrow: "Startupskolan som bygger din startup",
    h1: "Vi driver den här skolan tills en av våra elever bygger en unicorn.",
    intro:
      "Vår idé är enkel. Du står för idén, hjärnkraften och visionen. Vi står för lärare, rådgivare och vårt Founder Operating System, TheCreator. Under kursen levererar vi ett riktigt startupbolag tillsammans.",
    answer:
      "ClassOfUnicorns är startupskolan som bygger din startup. Skolan drivs av Ravolution AB i Stockholm och kombinerar en kort lektion för varje steg med själva bygget: AI-agenter och rådgivare tar fram din MVP enligt en riktig säkerhetsstandard, kör dina första piloter och förbereder ditt investerarmaterial, medan du leder bolaget. Du betalar mer i början eller delar 5–10 % med skolan; med 0 %-modellen behåller du allt.",
    cohort: { deadline: `Ansök senast ${DEADLINE_SV}`, first: "Första kullen", time: "Att ansöka tar cirka 5 minuter, 2 om din pitch är klar" },
    payNote: "Du betalar först när du är antagen och väljer att gå med. Blir det ett nej får du veta varför.",
    notReady: "Inte redo än?",
    notReadyLink: "Skicka din pitch och få personlig återkoppling →",
    stats: [
      { n: "12 månader", t: "är målet, från idé till lanserad startup" },
      { n: "8 steg", t: "vart och ett kräver evidens, vart och ett är en lektion" },
      { n: "28 patent", t: "och 369 patentkrav bakom studion som undervisar dig" },
      { n: "1 unicorn", t: "är målet. Vi hoppas att det blir din.", dark: true },
    ],
    schoolTitle: "Inte bara en kurs.",
    schoolTitleAccent: "Själva bygget av din startup.",
    platforms: [
      { tag: "01 · Lärplattform", h: "Entreprenörskap, steg för steg", p: "En kort lektion för varje steg: varför det spelar roll, hur du gör, ett exempel och en checklista." },
      { tag: "02 · Rådgivarplattform", h: "Lärare som är medgrundare", p: "Vi kan mycket och delar gärna med oss. Räkna med metoder, idéer och en del hård strategisk rådgivning." },
      { tag: "03 · Startupskola", h: "Ditt case, den här terminen", p: "Du studerar ditt eget bolag. Varje uppgift är en del av din startup, inte en påhittad övning." },
      { tag: "04 · Founder Operating System", h: "TheCreator gör grovjobbet", p: "AI-agenter bygger, researchar och rapporterar inom dina regler och din budget. MVP, pitch deck, investerarkontakter: allt i en arbetsyta.", gold: true },
    ],
    stepsEyebrow: "Standarduppsättningen varje projekt får",
    stepsTitle: "Åtta steg. Gör, bevisa, besluta, lär.",
    principles: [
      ["Gör", "AI-agenter och du gör jobbet"],
      ["Bevisa", "evidens krävs före nästa steg"],
      ["Besluta", "AI-rådet rekommenderar, du godkänner"],
      ["Lär", "en kort lektion förklarar steget"],
    ],
    steps: [
      { tag: "Steg 0 · Ansök", h: "Idébeskrivning och grundarprofil", gate: "antagen av skolan.", lesson: "vad en venture studio gör, och vad du äger.", slug: "venture-studio-what-you-own" },
      { tag: "Steg 1 · Imagine", h: "Problem, kund, varför just du", gate: "problemet beskrivet med kundens egna ord.", lesson: "att hitta ett verkligt problem.", slug: "finding-a-real-problem" },
      { tag: "Steg 2 · Validera", h: "Intervjuer, konkurrenter, marknad, pristest", gate: "ett go/no-go-PM.", lesson: "evidens före åsikter.", slug: "validate-a-startup-idea" },
      { tag: "Steg 3 · Planera", h: "Affärsmodell, MVP-specifikation, patent- och juridikkontroll", gate: "specifikation och risker godkända.", lesson: "avgränsning, och vad du inte ska bygga.", slug: "plan-what-not-to-build" },
      { tag: "Steg 4 · Bygg MVP", h: "Agenter diskuterar, jämför med den globala marknaden och bygger", gate: "Build Standard-checklistan grön, attacktest i staging.", lesson: "hur mjukvara byggs säkert.", slug: "build-an-mvp-safely" },
      { tag: "Steg 5 · Pilot", h: "De första 3–5 användarna, helst betalande", gate: "ett mått som bestämts i förväg är uppnått.", lesson: "betalda piloter kontra gratis provperioder.", slug: "paid-pilots-vs-free-trials" },
      { tag: "Steg 6 · Kapital", h: "Pitch deck, investerings-PM, datarum, investerarlista", gate: "du godkänner varje meddelande. Inget skickas automatiskt.", lesson: "hur investerare tänker.", slug: "how-investors-think" },
      { tag: "Steg 7 · Väx", h: "Veckovisa nyckeltal, beslut, utlovat kontra levererat", gate: "löpande, loggat i Trust Ledger.", lesson: "att driva bolaget.", slug: "running-the-company" },
    ],
    gateLabel: "Krav",
    lessonLabel: "Lektion",
    councilTitle: "Flera AI:er argumenterar.",
    councilAccent: "En beslutar. Du godkänner.",
    council: {
      advisors: ["Rådgivare", "ChatGPT, Grok och Gemini lägger var sitt förslag", "Vid varje viktigt beslut ger var och en ett förslag och de risker den ser. Replit kan vara med som byggare av appar och mockups."],
      chair: ["Ordförande", "Claude väger samman och skriver rekommendationen", "Var de andra var oense, och varför, redovisas öppet."],
      final: ["Sista ordet", "Du och din lärare", "En människa godkänner. Beslutsloggen sparar allt."],
    },
    compareEyebrow: "Så skiljer vi oss",
    compareTitle: "En venture studios bygge, till en acceleratorns ägarandel, med en kurs på köpet.",
    compareBody:
      "Acceleratorer ger dig ett program och mentorer; produkten bygger du själv. Venture studios bygger den med dig men tar oftast en stor del av bolaget. ClassOfUnicorns bygger den med dig, lär dig varje steg och låter dig välja hur mycket du delar.",
    compareHeads: { cou: "ClassOfUnicorns", acc: "Typisk accelerator", studio: "Typisk venture studio" },
    compareRows: [
      { k: "Vem bygger produkten", cou: "AI-agenter och Ravolutions rådgivare, med dig som ledare", acc: "Du och ditt team", studio: "Studions team" },
      { k: "Andel av ditt bolag", cou: "10 %, 5 % eller 0 %: du väljer", acc: "Ofta 5–10 %", studio: "Ofta 30–80 %" },
      { k: "Kurs ingår", cou: "Ja, en lektion för varje steg", acc: "Workshops och mentorskap", studio: "Sällan" },
      { k: "Säkerhetsstandard för produkten", cou: "Ravolution Build Standard: i linje med ISO 27001, GDPR från start", acc: "Upp till dig", studio: "Varierar" },
    ],
    compareLink: "Se hela jämförelsen →",
    learnEyebrow: "Gratis lektioner",
    learnTitle: "Kursen, steg för steg",
    learnBody: "Varje steg i skolan har en lektion på tre minuter. Läs dem gratis innan du ansöker.",
    learnLink: "Läs alla åtta lektioner →",
    learnNote: "Lektionerna är på engelska under betan.",
    founderEyebrow: "Några ord från grundaren",
    founderTitle: "Jag har inte grundat en unicorn än. Det irriterar mig.",
    founderBody: [
      "Inte på grund av pengarna. Helt enkelt för att jag vet att jag har förmågan, och jag har varit nära flera gånger. Vissa idéer blev stulna. Andra stoppades av delägare. Och några dog av min egen dumhet, som när jag skrev en artikel som beskrev Skype tre år innan det fanns. Det hade varit lite smartare att hålla tyst och bygga det själv.",
      "Så tanken med den här skolan är att lansera en eller flera unicorns tillsammans med våra elever. Jag hoppas innerligt att det blir du.",
    ],
    founderRole: "Grundare, ClassOfUnicorns och Ravolution AB. Programmerar sedan 1981.",
    storyLink: "Läs historien",
    aboutLink: "Om Ravolution",
    faqTitle: "Frågor och svar",
    faqs: [
      { q: "Vad är ClassOfUnicorns?", a: "Startupskolan som bygger din startup. Skolan drivs av Ravolution AB i Stockholm och kombinerar en kort lektion för varje steg med själva bygget av ditt bolag: AI-agenter och rådgivare tar fram MVP:n, kör de första piloterna och förbereder investerarmaterialet, medan du leder bolaget." },
      { q: "Hur skiljer det sig från en accelerator?", a: "Acceleratorer ger dig ett program, mentorer och ofta kapital, och du bygger produkten själv. I ClassOfUnicorns byggs produkten med dig, enligt en riktig säkerhetsstandard, och kursen förklarar varje steg under tiden. Ravolution investerar inte kontanter." },
      { q: "Hur skiljer det sig från en venture studio?", a: "Venture studios bygger också med dig, men tar oftast en stor del av bolaget, ofta 30–80 %. I ClassOfUnicorns väljer du själv: dela 10 %, 5 % eller ingenting med skolan, och betala mer i början ju mindre du delar." },
      { q: "Vad kostar det?", a: "Efter antagning väljer du en av tre modeller: dela 10 % och betala 39 000 SEK i startavgift, dela 5 % och betala 89 000 SEK, eller dela 0 % och betala 149 000 SEK. Alla tre har dessutom 14 900 SEK per månad i 3–12 månader, inklusive AI-drift för 4 900 SEK varje månad. Priserna är exklusive moms. Du betalar först när du är antagen och väljer att gå med." },
      { q: "Behöver jag en teknisk medgrundare?", a: "Nej. AI-agenter och Ravolutions rådgivare bygger MVP:n med dig enligt Ravolution Build Standard: säkerhet i linje med ISO 27001 och GDPR från start, på certifierad infrastruktur." },
      { q: "När är sista ansökningsdag?", a: `Ansök till den första kullen senast ${DEADLINE_SV}. Ansökan tar cirka fem minuter, två om din pitch är klar. Du får svar via e-post och på din privata sida; blir det ett nej får du en kort förklaring.` },
      { q: "Var sker utbildningen?", a: "Arbetet sker online i TheCreator, Ravolutions Founder Operating System, så du kan delta varifrån som helst. Ravolution finns i Stockholm." },
      { q: "Vem äger bolaget?", a: "Det gör du. Bolaget är ditt och du leder det. Beroende på vilken modell du väljer äger ClassOfUnicorns School, som drivs av Ravolution AB, 10 %, 5 % eller ingenting." },
      { q: "Hålls min idé hemlig?", a: "Ja. Din ansökan läses av Ivan Daza och lärarna och granskas med AI-modellerna i vårt AI-råd. Den publiceras aldrig." },
    ],
    applyTitle: "Börja med att skicka in din idé här.",
    applySteps: [
      [`1. Du ansöker senast ${DEADLINE_SV}.`, "Berätta om idén och vem du är. Cirka 5 minuter, 2 om din pitch är klar."],
      ["2. Vi svarar inom kort.", ""],
      ["3. Antagen?", "Vi visar kostnadsmodellerna. Du betalar bara om du väljer att gå med; då aktiverar vi dig och ditt koncept som elev i den första kullen, med ditt eget case i klassen."],
      ["Inte antagen?", "Du får en kort förklaring till varför."],
    ],
    applyAim: "Målet är en lanserad startup inom 12 månader, byggd för att bli en unicorn. Om den inte når dit kan vi lova att du kommer att lära dig mycket.",
    form: {
      name: "Ditt namn", email: "E-post", idea: "Din idé", ideaPh: "Vad är det, vem är det för, och varför just du?",
      link: "Länk till pitch deck, repo eller webbplats (valfritt)", submit: "Skicka in din idé", sending: "Skickar…",
      deadlineNote: `Ansök senast ${DEADLINE_SV}. Du betalar först när du är antagen och väljer att gå med.`,
      privacy: "Din idé hålls privat och läses bara av ClassOfUnicorns team. Se vår", privacyLink: "integritetspolicy",
      error: "Något gick fel. Försök igen, eller mejla ivan.daza@ravolution.se.",
      thanksTitle: "Tack. Din idé är hos oss.",
      thanksBody: "Vi svarar inom kort. Blir du antagen visar vi kostnadsmodellerna. Om inte får du en kort förklaring.",
      privateLink: "Följ den på din privata sida:", privateLinkText: "öppna min sida", privateLinkAfter: ". Spara länken; den är din nyckel, så dela den inte.",
    },
    feedback: {
      eyebrow: "Inte redo att ansöka än?", title: "Skicka din pitch. Få ärlig återkoppling.",
      body: "Du får återkoppling från grundaren personligen, tillsammans med vårt AI-råd: ChatGPT, Grok och Gemini utmanar var för sig din pitch, Claude sammanfattar vad som behöver förbättras och Ivan säger vad han verkligen tycker. Gratis, och utan krav på att ansöka.",
      pitch: "Din pitch", pitchPh: "Problemet, vem som har det, din lösning och varför nu", deck: "Länk till ditt pitch deck (valfritt, https://)",
      submit: "Skicka min pitch för återkoppling", thanksTitle: "Tack. Din pitch är hos oss.",
      thanksBody: `Du får personlig återkoppling via e-post. När du är redo, ansök senast ${DEADLINE_SV}.`,
      privacy: "Din pitch hålls privat. Den läses av Ivan och granskas med AI-modellerna i vårt AI-råd. Se vår",
    },
    footer: "ClassOfUnicorns är ett betaprogram från Ravolution AB, Stockholm. Det flyttar till ClassOfUnicorns.com efter betan.",
    footerLinks: { trust: "Trust", thecreator: "TheCreator", privacy: "Integritet" },
  },
};
