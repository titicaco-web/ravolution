# Project notes

- Homepage social images are defined in both homepage leaf route heads, not the root, so other pages do not inherit a misleading homepage cover.

- The landing invitation uses a dedicated shared Zod schema and server function, with existing owner email routing; sender-copy success is reported separately so restricted email delivery never produces a false inbox promise.

- Dark surfaces built outside `.editorial` (standalone hero bars, landing pages) must carry the `edit-tokens` class: the brand colour tokens (`--accent-edit`, `--text-primary`, …) are declared on `.editorial` only, so without it `edit-eyebrow` colour and `edit-outline` stroke resolve to nothing and render invisible.

- The public MCP server lives in `src/lib/mcp/` (one tool per file, public data only, no database or admin keys); numerology math is shared from `src/lib/numerology.ts` so the site and MCP never diverge.

- TheCreator platform UI (`/login`, `/network`, `/network/admin`, `src/lib/network/`) is invite-only: signup disabled, admin rights only via `network_admins` rows granted by a verified-email DB trigger — never by frontend email checks. Why: owner access must survive client tampering.
- Project registry URLs must be HTTPS `*.ravolution.se` (DB CHECK + `isAllowedProjectUrl`); cross-portal SSO stays pending per `docs/network/README.md`. Why: no open redirects or shared cookies across subdomains.
- TheCreator public page copy lives in `src/components/thecreator/thecreator-page-copy.ts` and reuses `thecreator-apply-copy.ts` for lifecycle/pricing; `public/llms-full.txt` is generated from these via `bun run scripts/build-llms-full.ts` (rerun after copy changes). Why: page, JSON-LD, FAQ and AI files never diverge.
- Ravolution makes no cash investments (owner decision): copy, JSON-LD and AI files say build/IP/brand/go-to-market for equity; `thecreator-seo.test.ts` guards llms files. Why: avoid false investment claims.

- Every change follows the Ravolution Build Standard (`docs/BUILD_STANDARD.md`): ISO 27001-aligned security, GDPR, AWS Well-Architected principles and measurable quality. Never claim a certification we do not hold. Why: one standard for people and agents across all projects.
- ClassOfUnicorns beta lives at `/en/classofunicorns` (copy in `src/components/classofunicorns/`); `classofunicorns.com` is sent there by a temporary 302 in `src/server.ts` (`src/lib/classofunicorns-domain.ts`) until it gets its own site. Why: no cached permanent redirect when the domain launches.
- ClassOfUnicorns payments: unlisted `/en/classofunicorns/accepted` (noindex) sells each cost model as one subscription checkout (starting fee + monthly); prices live in `src/lib/cou-pricing.ts` and must match the payment catalogue lookup keys. Tax is calculated and collected only (human advisory service, not eligible for full compliance handling). Why: one source for prices; owner gets payment emails via the webhook.
- TheCreator checkout appears only on `/:lang/thecreator` (`checkout` prop on `TheCreatorApplySection`); offers and lookup keys live in `src/lib/thecreator-pricing.ts`; the venture partnership stays by agreement. Why: /apply keeps the application flow, prices have one source.
- ClassOfUnicorns applicants get a private page `/en/classofunicorns/application/<token>` (noindex, no-referrer). The token is returned once by TheCreator's `school_application_submit` and only its hash is stored; the page reads `school_application_view`, which hides any decision until the owner marks the reply sent. Why: applicants follow their status without accounts, and never see a decision before Ivan's reply.
