/**
 * Copy for the public, indexable TheCreator page (/{lang}/thecreator).
 * Lifecycle, advisory board and engagement models are reused from
 * thecreator-apply-copy.ts so pricing never diverges from /apply.
 * Owner decision: Ravolution makes no cash investments.
 */
import type { ApplyLanguage } from "@/components/apply/apply-copy";

export const THECREATOR_LANGS = ["en", "sv", "es"] as const;
export const THECREATOR_LOGIN_URL = "https://thecreator.ravolution.se/auth";
export const THECREATOR_OG_IMAGE = "https://ravolution.se/og-thecreator.jpg";
export const theCreatorUrl = (lang: ApplyLanguage) => `https://ravolution.se/${lang}/thecreator`;

export type Faq = { q: string; a: string };

type PageCopy = {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  answer: string;
  applyCta: string;
  loginCta: string;
  breadcrumbHome: string;
  evidenceLabel: string;
  evidenceTitle: string;
  evidenceBody: string;
  onboardingLabel: string;
  onboardingTitle: string;
  onboardingOptions: readonly { t: string; d: string }[];
  whoLabel: string;
  whoTitle: string;
  who: readonly { t: string; d: string }[];
  faqLabel: string;
  faqTitle: string;
  faqs: readonly Faq[];
  closingTitle: string;
  closingBody: string;
  rolesLabel: string;
  rolesTitle: string;
  rolesBody: string;
  roles: readonly { t: string; d: string }[];
  peopleLabel: string;
  peopleTitle: string;
  founderRole: string;
  founderFacts: readonly string[];
  storyCta: string;
  aboutCta: string;
  trustTitle: string;
  trustBody: string;
  trustCta: string;
};

export const theCreatorPageCopy: Record<ApplyLanguage, PageCopy> = {
  en: {
    title: "TheCreator — Founder Operating System | Ravolution AB",
    description: "TheCreator, the founder operating system by Ravolution: AI advisory board, investor-ready data room and build-for-equity partnership. From 0 SEK.",
    eyebrow: "TheCreator · Project Intelligence by Ravolution",
    h1: "TheCreator — the Founder Operating System",
    answer: "TheCreator is a founder and startup operating system built by Ravolution AB: one evidence-based workspace for strategy, product, decisions, growth and fundraising, with an AI advisory board and an investor-ready data room. It is made for pre-seed and seed founders and the investors who back them, and starts at 0 SEK per month on the Flex plan.",
    applyCta: "Apply for TheCreator",
    loginCta: "Log in to TheCreator →",
    breadcrumbHome: "Home",
    evidenceLabel: "Evidence",
    evidenceTitle: "The Trust Ledger",
    evidenceBody: "Every decision, commitment and milestone is logged together with the evidence behind it. Founders see what has actually been proven, and investors see verified progress instead of claims in a slide.",
    onboardingLabel: "Onboarding",
    onboardingTitle: "Start from what you already have",
    onboardingOptions: [
      { t: "A git repository", d: "Technical teams connect the existing codebase as the starting point for the venture workspace." },
      { t: "A pitch deck", d: "Founders without code start from the deck: problem, market and plan become the first hypotheses to validate." },
    ],
    whoLabel: "Who it's for",
    whoTitle: "Built for founders — and the investors who back them",
    who: [
      { t: "Pre-seed & seed founders", d: "One system from first hypothesis to investor-ready company." },
      { t: "Non-technical founders", d: "Structure, specification and an AI advisory board, with Ravolution as optional build partner." },
      { t: "Technical teams needing velocity", d: "Turn an existing repository into a gated plan toward investable milestones." },
      { t: "Investors", d: "Verified progress from portfolio companies, backed by the Trust Ledger." },
    ],
    faqLabel: "FAQ",
    faqTitle: "Questions about TheCreator",
    faqs: [
      { q: "What is a founder operating system?", a: "A founder operating system is one workspace where a startup runs strategy, product, decisions, growth and fundraising together. TheCreator gates each stage — Imagine, Validate, Build, Launch, Grow, Scale — by evidence, with fundraising and IP protection running in parallel." },
      { q: "How is TheCreator different from Notion, Jira or ChatGPT?", a: "Notion stores documents, Jira tracks tasks and ChatGPT answers prompts. TheCreator connects them to the venture lifecycle: decisions and commitments are logged against evidence, an AI advisory board reviews plans, and the investor data room stays current as the company is built." },
      { q: "What does TheCreator cost?", a: "Flex has no monthly minimum (0 SEK), with managed AI at cost + 20% and prepaid advisory at 2,300 SEK/h (≈ $225). Pro is 9,800 SEK per month (≈ $960) with managed AI at cost and 2 advisory hours included. A Venture partnership is equity by agreement. Prices exclude VAT; you are charged in SEK." },
      { q: "Which AI does TheCreator use, and is my data safe?", a: "Claude and ChatGPT. On Flex they are managed for you at cost + 20%. On Pro they are managed at cost, or you can use your own AI connection. Your data is not used for training: TheCreator uses the providers' APIs, and data sent through these APIs is not used to train their models. It is stored in the EU, on ISO 27001-certified infrastructure. The Trust page at thecreator.ravolution.se/trust lists every supplier, its certifications and location, and the AI providers. Sensitive projects can use EU-hosted or self-hosted open-weight models such as Mistral or Llama." },
      { q: "Does Ravolution invest cash?", a: "No. Ravolution makes no cash investments. In a Venture partnership Ravolution invests build, product, IP and patents, brand and go-to-market in exchange for equity." },
      { q: "What is the Discovery sprint?", a: "A fixed-price, two-week start: 29,000 SEK excl. VAT (≈ $2,841). We set up your workspace from your repository or pitch deck, take the idea through Imagine and Validate with about 12 hours of Ravolution advisory and a 1,000 SEK AI credit, and hand you a go/no-go memo backed by evidence. The full price is credited if you continue on Pro or a Venture partnership." },
      { q: "Is TheCreator outsourcing?", a: "No. You lead the company. AI agents do the work within your rules and budget, and Ravolution's advisors review and co-build — a fractional CTO in kind. Nothing is handed to an anonymous team, and every action is logged." },
      { q: "How do I get access?", a: "Apply through Ravolution's application page. Access is by invitation: once your application is approved you receive an invite and log in at thecreator.ravolution.se." },
    ],
    closingTitle: "Build the company, not the AI bill.",
    closingBody: "Apply, get your invitation, and run the whole venture in one system.",
    rolesLabel: "Who does what",
    rolesTitle: "TheCreator is not outsourcing.",
    rolesBody: "You lead the company. AI agents build, research and report inside your rules and budget. Ravolution's advisors review the work and co-build where it matters. Every step is gated by evidence, every commitment is logged, and every project is built to the Ravolution Build Standard: ISO 27001-aligned security, GDPR by design, on ISO 27001-certified infrastructure. Start with a two-week Discovery sprint and test the idea before you invest in the build.",
    roles: [
      { t: "You", d: "Lead the company. You set the goals, the rules and the budget, and make the calls that matter." },
      { t: "AI agents", d: "Build, research and report every day — only within the authority and budget you approve." },
      { t: "Ravolution advisors", d: "Review the work, challenge the plan and co-build where it matters. Your fractional CTO in kind." },
      { t: "Nobody else", d: "No anonymous team and no black box. Every action is logged in your workspace." },
    ],
    peopleLabel: "Faces and proof",
    peopleTitle: "Built by people who ship — and log it",
    founderRole: "Founder, Ravolution AB",
    founderFacts: [
      "Has coded since 1981 and built platforms since 1998 — intranets, democracy platforms, CRM and trading systems.",
      "Inventor behind 28 patents and 369 claims.",
      "Built Sweden's largest operation returning long-term unemployed people to work (Jobbfabriken, Blatteförmedlingen).",
    ],
    storyCta: "Read the story",
    aboutCta: "About Ravolution",
    trustTitle: "Evidence, not badges",
    trustBody: "The Trust page shows where your data is stored, every supplier with its published certifications, the AI providers and our data processing agreement.",
    trustCta: "See the Trust page →",
  },
  sv: {
    title: "TheCreator — Operativsystem för grundare | Ravolution AB",
    description: "TheCreator är operativsystemet för grundare från Ravolution: AI-rådgivningsgrupp, investerarredo datarum och bygg mot ägarandel. Från 0 SEK.",
    eyebrow: "TheCreator · Project Intelligence by Ravolution",
    h1: "TheCreator — operativsystemet för grundare",
    answer: "TheCreator är ett operativsystem för grundare byggt av Ravolution AB: en evidensbaserad arbetsyta för strategi, produkt, beslut, tillväxt och kapitalanskaffning, med en AI-rådgivningsgrupp och ett investerarredo datarum. Det är gjort för grundare i pre-seed- och seed-fas och investerarna bakom dem, och börjar på 0 SEK per månad med Flex.",
    applyCta: "Ansök till TheCreator",
    loginCta: "Logga in i TheCreator →",
    breadcrumbHome: "Hem",
    evidenceLabel: "Evidens",
    evidenceTitle: "Trust Ledger",
    evidenceBody: "Varje beslut, åtagande och milstolpe loggas tillsammans med bevisen bakom. Grundare ser vad som faktiskt är bevisat, och investerare ser verifierade framsteg i stället för påståenden i en presentation.",
    onboardingLabel: "Kom igång",
    onboardingTitle: "Börja med det du redan har",
    onboardingOptions: [
      { t: "Ett git-repo", d: "Tekniska team kopplar den befintliga kodbasen som startpunkt för företagets arbetsyta." },
      { t: "En pitchdeck", d: "Grundare utan kod börjar från pitchdecken: problem, marknad och plan blir de första hypoteserna att validera." },
    ],
    whoLabel: "För vem",
    whoTitle: "Byggt för grundare — och investerarna bakom dem",
    who: [
      { t: "Grundare i pre-seed och seed", d: "Ett system från första hypotes till investerarredo bolag." },
      { t: "Icke-tekniska grundare", d: "Struktur, specifikation och AI-rådgivning, med Ravolution som valfri byggpartner." },
      { t: "Tekniska team som behöver fart", d: "Gör ett befintligt repo till en styrd plan mot investerbara milstolpar." },
      { t: "Investerare", d: "Verifierade framsteg från portföljbolag, med stöd av Trust Ledger." },
    ],
    faqLabel: "Frågor",
    faqTitle: "Frågor om TheCreator",
    faqs: [
      { q: "Vad är ett operativsystem för grundare?", a: "Ett operativsystem för grundare är en arbetsyta där ett startupbolag driver strategi, produkt, beslut, tillväxt och kapitalanskaffning tillsammans. TheCreator styr varje fas — Föreställ, Validera, Bygg, Lansera, Väx, Skala — med evidens, med kapitalanskaffning och IP-skydd parallellt." },
      { q: "Hur skiljer sig TheCreator från Notion, Jira eller ChatGPT?", a: "Notion lagrar dokument, Jira följer uppgifter och ChatGPT svarar på frågor. TheCreator kopplar ihop dem med företagets livscykel: beslut och åtaganden loggas mot evidens, en AI-rådgivningsgrupp granskar planer och investerardatarummet hålls aktuellt medan bolaget byggs." },
      { q: "Vad kostar TheCreator?", a: "Flex har ingen månadsavgift (0 SEK), med hanterad AI till kostnad + 20 % och förskottsbetald rådgivning för 2 300 SEK/h (≈ 225 USD). Pro kostar 9 800 SEK per månad (≈ 960 USD) med hanterad AI till självkostnad och 2 rådgivningstimmar. Venture-partnerskap är ägarandel enligt avtal. Priser exkl. moms; du debiteras i SEK." },
      { q: "Vilken AI använder TheCreator, och är min data säker?", a: "Claude och ChatGPT. Med Flex hanteras de åt dig till kostnad + 20 %. Med Pro hanteras de till självkostnad, eller så använder du din egen AI-anslutning. Din data används inte för träning: TheCreator använder leverantörernas API:er, och data som skickas via dessa API:er används inte för att träna deras modeller. Den lagras i EU, på ISO 27001-certifierad infrastruktur. Trust-sidan på thecreator.ravolution.se/trust listar varje leverantör, dess certifieringar och plats samt AI-leverantörerna. Känsliga projekt kan använda EU-hostade eller egna open-weight-modeller som Mistral eller Llama." },
      { q: "Investerar Ravolution kontanter?", a: "Nej. Ravolution gör inga kontanta investeringar. I ett venture-partnerskap investerar Ravolution utveckling, produkt, IP och patent, varumärke och go-to-market mot ägarandel." },
      { q: "Vad är Discovery-sprinten?", a: "En start till fast pris på två veckor: 29 000 SEK exkl. moms (≈ 2 841 USD). Vi sätter upp din arbetsyta från ditt repo eller din pitch deck, tar idén genom Imagine och Validate med cirka 12 timmars rådgivning från Ravolution och en AI-kredit på 1 000 SEK, och lämnar ett go/no-go-PM grundat på evidens. Hela beloppet räknas av om du fortsätter på Pro eller i ett Venture-partnerskap." },
      { q: "Är TheCreator outsourcing?", a: "Nej. Du leder bolaget. AI-agenter gör jobbet inom dina regler och din budget, och Ravolutions rådgivare granskar och bygger med — en fraktionerad CTO in kind. Inget lämnas till ett anonymt team, och varje handling loggas." },
      { q: "Hur får jag tillgång?", a: "Ansök via Ravolutions ansökningssida. Tillgång sker på inbjudan: när din ansökan är godkänd får du en inbjudan och loggar in på thecreator.ravolution.se." },
    ],
    closingTitle: "Bygg företaget, inte AI-fakturan.",
    closingBody: "Ansök, få din inbjudan och driv hela företaget i ett system.",
    rolesLabel: "Vem gör vad",
    rolesTitle: "TheCreator är inte outsourcing.",
    rolesBody: "Du leder bolaget. AI-agenter bygger, researchar och rapporterar inom dina regler och din budget. Ravolutions rådgivare granskar arbetet och bygger med där det gör skillnad. Varje steg kräver evidens, varje åtagande loggas och varje projekt byggs enligt Ravolution Build Standard: säkerhet i linje med ISO 27001, GDPR från start, på ISO 27001-certifierad infrastruktur. Börja med en Discovery-sprint på två veckor och testa idén innan du investerar i bygget.",
    roles: [
      { t: "Du", d: "Leder bolaget. Du sätter målen, reglerna och budgeten och fattar de beslut som spelar roll." },
      { t: "AI-agenter", d: "Bygger, researchar och rapporterar varje dag — bara inom det mandat och den budget du godkänt." },
      { t: "Ravolutions rådgivare", d: "Granskar arbetet, utmanar planen och bygger med där det gör skillnad. Din fraktionerade CTO in kind." },
      { t: "Ingen annan", d: "Inget anonymt team och ingen svart låda. Varje handling loggas i din arbetsyta." },
    ],
    peopleLabel: "Ansikten och bevis",
    peopleTitle: "Byggt av människor som levererar — och loggar det",
    founderRole: "Grundare, Ravolution AB",
    founderFacts: [
      "Har programmerat sedan 1981 och byggt plattformar sedan 1998 — intranät, demokratiplattformar, CRM och tradingsystem.",
      "Uppfinnare bakom 28 patent och 369 patentkrav.",
      "Byggde Sveriges största verksamhet för att få långtidsarbetslösa i arbete (Jobbfabriken, Blatteförmedlingen).",
    ],
    storyCta: "Läs historien",
    aboutCta: "Om Ravolution",
    trustTitle: "Bevis, inte märken",
    trustBody: "Trust-sidan visar var din data lagras, varje leverantör med deras publicerade certifieringar, AI-leverantörerna och vårt personuppgiftsbiträdesavtal.",
    trustCta: "Se Trust-sidan →",
  },
  es: {
    title: "TheCreator — Sistema operativo del fundador | Ravolution AB",
    description: "TheCreator, sistema operativo del fundador de Ravolution: consejo asesor de IA, sala de datos para inversores y desarrollo por participación. Desde 0 SEK.",
    eyebrow: "TheCreator · Project Intelligence by Ravolution",
    h1: "TheCreator — el sistema operativo del fundador",
    answer: "TheCreator es un sistema operativo para fundadores creado por Ravolution AB: un espacio de trabajo basado en evidencias para estrategia, producto, decisiones, crecimiento y captación de fondos, con un consejo asesor de IA y una sala de datos lista para inversores. Está pensado para fundadores en fase pre-semilla y semilla y sus inversores, y empieza en 0 SEK al mes con el plan Flex.",
    applyCta: "Solicita TheCreator",
    loginCta: "Inicia sesión en TheCreator →",
    breadcrumbHome: "Inicio",
    evidenceLabel: "Evidencia",
    evidenceTitle: "El Trust Ledger",
    evidenceBody: "Cada decisión, compromiso e hito se registra junto con la evidencia que lo respalda. Los fundadores ven lo que está realmente demostrado y los inversores ven progreso verificado en lugar de promesas en una diapositiva.",
    onboardingLabel: "Incorporación",
    onboardingTitle: "Empieza con lo que ya tienes",
    onboardingOptions: [
      { t: "Un repositorio git", d: "Los equipos técnicos conectan el código existente como punto de partida del espacio de trabajo." },
      { t: "Una presentación", d: "Los fundadores sin código parten de su presentación: problema, mercado y plan se convierten en las primeras hipótesis a validar." },
    ],
    whoLabel: "Para quién",
    whoTitle: "Hecho para fundadores — y los inversores que los respaldan",
    who: [
      { t: "Fundadores pre-semilla y semilla", d: "Un sistema desde la primera hipótesis hasta una empresa lista para inversores." },
      { t: "Fundadores no técnicos", d: "Estructura, especificación y consejo asesor de IA, con Ravolution como socio de desarrollo opcional." },
      { t: "Equipos técnicos que necesitan velocidad", d: "Convierte un repositorio existente en un plan guiado hacia hitos invertibles." },
      { t: "Inversores", d: "Progreso verificado de las empresas de su cartera, respaldado por el Trust Ledger." },
    ],
    faqLabel: "Preguntas",
    faqTitle: "Preguntas sobre TheCreator",
    faqs: [
      { q: "¿Qué es un sistema operativo del fundador?", a: "Un sistema operativo del fundador es un único espacio donde una startup gestiona estrategia, producto, decisiones, crecimiento y captación de fondos. TheCreator guía cada fase — Imagina, Valida, Construye, Lanza, Crece, Escala — con evidencias, con captación y protección de PI en paralelo." },
      { q: "¿En qué se diferencia TheCreator de Notion, Jira o ChatGPT?", a: "Notion guarda documentos, Jira sigue tareas y ChatGPT responde preguntas. TheCreator los conecta con el ciclo de vida de la empresa: decisiones y compromisos se registran con evidencias, un consejo asesor de IA revisa los planes y la sala de datos se mantiene al día mientras se construye la empresa." },
      { q: "¿Cuánto cuesta TheCreator?", a: "Flex no tiene mínimo mensual (0 SEK), con IA gestionada a coste + 20 % y asesoría prepagada a 2.300 SEK/h (≈ 225 USD). Pro cuesta 9.800 SEK al mes (≈ 960 USD) con IA gestionada a coste y 2 horas de asesoría incluidas. La asociación Venture es participación según acuerdo. Precios sin IVA; se cobra en SEK." },
      { q: "¿Qué IA usa TheCreator y están seguros mis datos?", a: "Claude y ChatGPT. En Flex se gestionan por ti a coste + 20 %. En Pro se gestionan a coste, o puedes usar tu propia conexión de IA. Tus datos no se usan para entrenar: TheCreator usa las API de los proveedores, y los datos enviados a través de estas API no se usan para entrenar sus modelos. Se guardan en la UE, sobre infraestructura certificada ISO 27001. La página Trust en thecreator.ravolution.se/trust lista cada proveedor, sus certificaciones y ubicación, y los proveedores de IA. Los proyectos sensibles pueden usar modelos open-weight alojados en la UE o propios, como Mistral o Llama." },
      { q: "¿Ravolution invierte efectivo?", a: "No. Ravolution no realiza inversiones en efectivo. En una asociación Venture, Ravolution invierte desarrollo, producto, PI y patentes, marca y salida al mercado a cambio de participación." },
      { q: "¿Qué es el sprint de descubrimiento?", a: "Un inicio de precio fijo y dos semanas: 29.000 SEK sin IVA (≈ 2.841 USD). Configuramos tu espacio de trabajo desde tu repositorio o pitch deck, llevamos la idea por Imagine y Validate con unas 12 horas de asesoría de Ravolution y un crédito de IA de 1.000 SEK, y te entregamos un memorando go/no-go basado en evidencia. El precio se descuenta íntegramente si continúas en Pro o en una alianza empresarial." },
      { q: "¿TheCreator es outsourcing?", a: "No. Tú lideras la empresa. Los agentes de IA hacen el trabajo dentro de tus reglas y tu presupuesto, y los asesores de Ravolution revisan y construyen contigo — un CTO fraccional en especie. Nada se entrega a un equipo anónimo y cada acción queda registrada." },
      { q: "¿Cómo obtengo acceso?", a: "Solicítalo en la página de solicitud de Ravolution. El acceso es por invitación: cuando se aprueba tu solicitud recibes una invitación e inicias sesión en thecreator.ravolution.se." },
    ],
    closingTitle: "Construye la empresa, no la factura de IA.",
    closingBody: "Solicita, recibe tu invitación y gestiona toda la empresa en un solo sistema.",
    rolesLabel: "Quién hace qué",
    rolesTitle: "TheCreator no es outsourcing.",
    rolesBody: "Tú lideras la empresa. Los agentes de IA construyen, investigan e informan dentro de tus reglas y tu presupuesto. Los asesores de Ravolution revisan el trabajo y construyen contigo donde importa. Cada paso exige evidencia, cada compromiso queda registrado y cada proyecto se construye según el Ravolution Build Standard: seguridad alineada con ISO 27001, RGPD desde el diseño, sobre infraestructura certificada ISO 27001. Empieza con un sprint de descubrimiento de dos semanas y pon a prueba la idea antes de invertir en construirla.",
    roles: [
      { t: "Tú", d: "Lideras la empresa. Fijas los objetivos, las reglas y el presupuesto, y tomas las decisiones que importan." },
      { t: "Agentes de IA", d: "Construyen, investigan e informan cada día — solo dentro del mandato y el presupuesto que apruebas." },
      { t: "Asesores de Ravolution", d: "Revisan el trabajo, cuestionan el plan y construyen contigo donde importa. Tu CTO fraccional en especie." },
      { t: "Nadie más", d: "Ningún equipo anónimo, ninguna caja negra. Cada acción queda registrada en tu espacio de trabajo." },
    ],
    peopleLabel: "Caras y pruebas",
    peopleTitle: "Construido por personas que entregan — y lo registran",
    founderRole: "Fundador, Ravolution AB",
    founderFacts: [
      "Programa desde 1981 y construye plataformas desde 1998 — intranets, plataformas de democracia, CRM y sistemas de trading.",
      "Inventor de 28 patentes y 369 reivindicaciones.",
      "Construyó la mayor operación de Suecia para devolver al trabajo a desempleados de larga duración (Jobbfabriken, Blatteförmedlingen).",
    ],
    storyCta: "Lee la historia",
    aboutCta: "Sobre Ravolution",
    trustTitle: "Pruebas, no sellos",
    trustBody: "La página Trust muestra dónde se guardan tus datos, cada proveedor con sus certificaciones publicadas, los proveedores de IA y nuestro acuerdo de encargo de tratamiento.",
    trustCta: "Ver la página Trust →",
  },
};

/** JSON-LD for the page. Every field mirrors visible page content. */
export const getTheCreatorJsonLd = (lang: ApplyLanguage) => {
  const c = theCreatorPageCopy[lang];
  const url = theCreatorUrl(lang);
  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "TheCreator",
      description: c.answer,
      url,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      inLanguage: lang,
      offers: [
        { "@type": "Offer", name: "Flex", price: "0", priceCurrency: "SEK" },
        {
          "@type": "Offer",
          name: "Pro",
          price: "9800",
          priceCurrency: "SEK",
          priceSpecification: { "@type": "UnitPriceSpecification", price: "9800", priceCurrency: "SEK", unitCode: "MON", unitText: "month" },
        },
      ],
      publisher: { "@type": "Organization", name: "Ravolution AB", url: "https://ravolution.se" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: c.breadcrumbHome, item: `https://ravolution.se/${lang}` },
        { "@type": "ListItem", position: 2, name: "TheCreator", item: url },
      ],
    },
  ];
};

export const getTheCreatorRouteHead = (lang: ApplyLanguage) => {
  const c = theCreatorPageCopy[lang];
  const url = theCreatorUrl(lang);
  return {
    meta: [
      { title: c.title },
      { name: "description", content: c.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:title", content: c.title },
      { property: "og:description", content: c.description },
      { property: "og:image", content: THECREATOR_OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: c.title },
      { name: "twitter:description", content: c.description },
      { name: "twitter:image", content: THECREATOR_OG_IMAGE },
      { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large" },
    ],
    links: [
      { rel: "canonical", href: url },
      ...THECREATOR_LANGS.map((l) => ({ rel: "alternate", hrefLang: l, href: theCreatorUrl(l) })),
      { rel: "alternate", hrefLang: "x-default", href: theCreatorUrl("en") },
    ],
    scripts: getTheCreatorJsonLd(lang).map((d) => ({ type: "application/ld+json", children: JSON.stringify(d) })),
  };
};
