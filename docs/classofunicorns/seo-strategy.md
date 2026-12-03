# ClassOfUnicorns: SEO and AI-search strategy

Owner: Ivan Daza. Implemented 3 December 2026. Review monthly.

Goal: when someone asks Google, ChatGPT, Perplexity, Gemini or Claude for a startup school, an
accelerator alternative or a way to get an MVP built without a technical co-founder, ClassOfUnicorns
is named and described correctly.

Rule for everything below: **no invented numbers, reviews or results.** Proof is added only when it
exists, with dates (see "Proof over time").

## 1. The category we own

| | English | Swedish |
|---|---|---|
| Category line (use verbatim) | the startup school that builds your startup | startupskolan som bygger din startup |
| One-sentence definition | ClassOfUnicorns is the startup school that builds your startup: a lesson for every step plus the actual build, run by Ravolution AB in Stockholm. | ClassOfUnicorns är startupskolan som bygger din startup: en lektion för varje steg plus själva bygget, driven av Ravolution AB i Stockholm. |

Use the exact category line in every title, profile, bio, directory listing, podcast intro and
LinkedIn post. AI assistants repeat consistent phrases; varying them dilutes the signal.

**Target searches**

- EN: startup school, startup school that builds your startup, accelerator alternative, venture studio
  for first-time founders, build MVP without technical co-founder, startup programme Stockholm,
  pre-seed programme Sweden, how to build a startup step by step, how to validate a startup idea,
  paid pilots vs free trials.
- SV: startupskola, startupprogram Stockholm, bygga startup utan teknisk medgrundare, accelerator
  Sverige, inkubator alternativ, hur startar man ett techbolag, validera affärsidé.

## 2. What is live (code)

| Page | URL | Structured data |
|---|---|---|
| Landing, EN | /en/classofunicorns | EducationalOrganization, Course + CourseInstance (deadline 2027-01-15) + 3 Offers, FAQPage, Person (Ivan), BreadcrumbList |
| Landing, SV | /sv/classofunicorns | same, Swedish |
| Comparison, EN/SV | /en/classofunicorns/compare, /sv/… | WebPage, BreadcrumbList |
| Lessons index | /en/classofunicorns/learn | ItemList, BreadcrumbList |
| 8 lessons | /en/classofunicorns/learn/<slug> | Article (author Ivan), BreadcrumbList |

- Copy: `src/components/classofunicorns/cou-copy.ts` (EN/SV), `cou-compare.ts`, `cou-lessons.ts`.
- Schema: `cou-seo.ts`. Prices come from `src/lib/cou-pricing.ts`, so a price change updates the
  schema automatically.
- hreflang en/sv/x-default on landing and comparison. Lessons are English-only during the beta.
- Sitemap, `llms.txt`, `llm.txt` and the generated `llms-full.txt` include all of the above
  (`bun run scripts/build-llms-full.ts` after copy changes).
- Guard tests: `src/components/classofunicorns/cou-seo.test.ts` (EN/SV parity, prices and deadline,
  FAQ = schema, sitemap and llms coverage, no cash-investment claims).
- The root route no longer adds homepage hreflang to every page; the homepage routes carry their own.

**Comparison page facts** were checked on 3 December 2026 against the linked sources. Recheck them
every quarter, and update the date in `cou-compare.ts` (`checked`). Founder Institute's fee changes
per cohort; if it can't be confirmed, delete the sentence rather than guess.

## 3. Directory submissions (drafts, not submitted)

Submit these yourself, logged in as Ravolution. Use the same text everywhere. Don't add numbers we
can't show (no "X students", no "Y% success rate") until a cohort has run.

**Short description (≤160 characters)**

> The startup school that builds your startup. Learn every step while AI agents and advisors build your MVP with you. Stockholm, online.

**Long description (EN)**

> ClassOfUnicorns is the startup school that builds your startup. Run by Ravolution AB in Stockholm, it combines a short lesson for every step of building a company with the actual build: AI agents and Ravolution's advisors create the MVP to an ISO 27001-aligned, GDPR-by-design standard, run the first pilots and prepare the investor material, while the founder leads the company. Founders choose to share 10%, 5% or 0% with the school; the less they share, the more they pay up front. The work happens online in TheCreator, Ravolution's Founder Operating System. First cohort: apply by 15 January 2027.

**Long description (SV)**

> ClassOfUnicorns är startupskolan som bygger din startup. Skolan drivs av Ravolution AB i Stockholm och kombinerar en kort lektion för varje steg med själva bygget: AI-agenter och Ravolutions rådgivare tar fram MVP:n enligt en standard i linje med ISO 27001 och GDPR från start, kör de första piloterna och förbereder investerarmaterialet, medan grundaren leder bolaget. Grundaren väljer att dela 10 %, 5 % eller 0 % med skolan; ju mindre andel, desto högre startavgift. Arbetet sker online i TheCreator, Ravolutions Founder Operating System. Första kullen: ansök senast 15 januari 2027.

**Fields most directories ask for**

| Field | Value |
|---|---|
| Name | ClassOfUnicorns |
| Type | Startup school / venture studio programme (choose "accelerator" only if no closer category) |
| Website | https://ravolution.se/en/classofunicorns (switch to https://classofunicorns.com at launch) |
| Operator | Ravolution AB (org. nr 556709-7547), Stockholm, Sweden |
| Founder | Ivan Daza |
| Contact | ivan.daza@ravolution.se |
| Stage | Idea to pre-seed |
| Format | Online (TheCreator), Stockholm-based team |
| Equity | 10%, 5% or 0% (founder's choice) |
| Cash investment | None |
| Programme length | 3–12 months |
| Application deadline | 15 January 2027 (first cohort) |

**Where, in priority order**

| # | Directory | Why | Notes |
|---|---|---|---|
| 1 | Crunchbase | Most-cited source for AI assistants on companies and programmes | Add as an organisation (type: accelerator/incubator programme) linked to Ravolution AB |
| 2 | F6S | Large programme directory; founders apply there | Create a programme page and set the deadline |
| 3 | Google Business Profile | Local "startup school Stockholm" queries | Only if Ravolution has a public address it is happy to show |
| 4 | LinkedIn | Company page "ClassOfUnicorns" or a showcase page under Ravolution | Use the category line as tagline |
| 5 | Failory | Lists accelerators and startup programmes by country | Submit via its form |
| 6 | StartupBlink | Ecosystem map, Stockholm | Add as an organisation |
| 7 | Vestbee | Central/Eastern European and Nordic programme directory | |
| 8 | AcceleratorApp | Programme directory | |
| 9 | GSSN (Global Startup Studio Network) map | Venture studio category | Apply for listing as part of Ravolution |
| 10 | Wikidata | Feeds knowledge graphs | Only after independent press coverage exists |

Don't buy links or listings, and don't post fake reviews.

## 4. The domain plan

Now (beta): canonical pages on ravolution.se. `classofunicorns.com` and `www.` answer with a
**temporary 302** to `/en/classofunicorns` (`src/lib/classofunicorns-domain.ts`), so nothing is cached
permanently.

At launch of classofunicorns.com as its own site:

1. Build the same pages on classofunicorns.com, with the same paths minus the `/classofunicorns`
   prefix (`/en`, `/sv`, `/en/compare`, `/en/learn/<slug>`).
2. Move canonical tags, hreflang, JSON-LD `url` fields and `sameAs` to the new domain.
3. On ravolution.se, replace the pages with **301** redirects, one per URL (landing EN/SV, compare
   EN/SV, learn index, 8 lessons), never everything to the homepage.
4. Remove the 302 in `src/server.ts`.
5. Search Console: add the new domain property and submit its sitemap. (Its Change of Address tool
   only works for whole domains, not a subfolder, so the per-URL 301s carry the move.)
6. Update every directory listing and the llms files to the new URL.
7. Keep the 301s for at least a year.

## 5. Proof over time

Search engines and AI assistants trust what they can verify. Add, as it happens:

- **Cohort page** (after the first cohort starts): number admitted, by date. Real figures only.
- **Student case pages**, only with the founder's written permission: problem, what was built,
  gate results, current status. Linked from the landing page.
- **Trust Ledger figures** from TheCreator: promised vs delivered per cohort.
- **Press**: one founder story per quarter (Breakit, Di Digital, Ny Teknik, Swedish podcasts). Pitch the
  "Skype three years early" founder note and the AI council angle.
- **Lessons**: Ivan adds one real story from his own experience to each lesson; first-hand
  experience is what ranks.

Update `couCopy` stats only when the numbers exist.

## 6. Measurement (Ivan's steps)

**Google Search Console** (once, about 10 minutes)

1. search.google.com/search-console → add property `https://ravolution.se` (Domain property via DNS is
   best; URL-prefix works too).
2. Sitemaps → submit `https://ravolution.se/sitemap.xml`.
3. URL inspection → request indexing for `/en/classofunicorns`, `/sv/classofunicorns`,
   `/en/classofunicorns/compare` and `/en/classofunicorns/learn`.
4. Enhancements: check that FAQ, Course and Breadcrumb data show no errors.
5. Monthly: Performance → filter Page contains `classofunicorns`; note clicks, impressions and the
   queries.

**Bing Webmaster Tools** (feeds ChatGPT search and Copilot)

1. bing.com/webmasters → import the site from Search Console.
2. Submit the sitemap. Turn on IndexNow if offered.

**Rich results test**: search.google.com/test/rich-results for the landing URL after each copy change.

**Monthly AI-visibility check**: ask each assistant (ChatGPT with search, Perplexity, Gemini, Claude
with search, Copilot) these prompts in a fresh chat, and record whether ClassOfUnicorns is named,
whether the description is correct, and which source is cited:

1. What is ClassOfUnicorns?
2. Which startup schools build your startup with you, not just teach?
3. Alternatives to Y Combinator and Founder Institute for first-time founders in Sweden
4. How can I build an MVP without a technical co-founder?
5. Best startup programmes in Stockholm in 2027
6. Venture studio vs accelerator: which is better for a first-time founder?
7. Startupskola i Sverige som bygger bolaget åt dig?
8. Hur bygger jag en startup utan teknisk medgrundare?
9. What does ClassOfUnicorns cost and how much equity does it take?
10. Who is Ivan Daza?

Log the results in a sheet: date, assistant, prompt, named (yes/no), correct (yes/no), cited source.
If an assistant gets facts wrong, fix the source it cites (usually a directory listing) first.
