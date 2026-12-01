# Ravolution Build Standard

Version 1.0 · 1 December 2026 · Owner: Ivan Daza, Ravolution AB

Every Ravolution project, and every person or AI agent working on one, builds to this standard.
It is a standard we **build to**, not a certification we **hold**.

> **Wording rule.** Never write that Ravolution or a project *is* ISO 27001 certified, GDPR
> certified, "top 1%" or similar. Allowed: "Built to ISO 27001 and GDPR principles, on
> ISO 27001-certified infrastructure (Supabase on AWS, EU/UK regions)". A certification claim
> needs a certificate from an accredited body, for the exact scope it covers.

## 1. Information security (aligned with ISO/IEC 27001:2022 Annex A)

| Control | Rule |
|---|---|
| Access (A.5.15, A.8.3) | Least privilege. Every read and write is authorised in the database (RLS, security-definer RPCs) or on the server — never by browser checks. |
| Secrets (A.8.24) | No keys, tokens or passwords in code, commits, logs, prompts or chat. Server secrets only, rotated after any suspected exposure. |
| Change management (A.8.32) | Small commits; tests and a production build must pass before main. Database changes as reviewed migrations. Never rewrite published history. |
| Secure development (A.8.25–A.8.28) | Validate all input at the boundary; parameterised queries; escape output; no `eval`; dependencies pinned in lockfiles; no unused packages. |
| Logging (A.8.15) | Append-only audit trails for money, permissions, approvals and data access. No personal data or secrets in logs. |
| Backups (A.8.13) | Provider backups on; restore tested at least twice a year and the result recorded. |
| Suppliers (A.5.19–A.5.22) | Every supplier that touches customer data is listed in `docs/SUPPLIERS.md` with its certification and DPA status. New suppliers need owner approval. |
| Incidents (A.5.24–A.5.28) | Detect → contain → inform the owner the same day → fix → write a short post-mortem. Personal-data breaches: see 2. |
| AI agents (A.5.10, A.8.2) | Agents act only within their written authority and budget, record decisions, and ask before any external cost, contract or legal commitment. |

## 2. Data protection (GDPR)

- **Privacy by design (Art. 25):** collect only what the feature needs; default to the most private setting; EU/UK hosting for personal data.
- **Records (Art. 30):** keep `docs/RECORD_OF_PROCESSING.md` current: purpose, data, people, legal basis, retention, suppliers.
- **Processors (Art. 28):** a signed DPA with every supplier that processes personal data.
- **Rights (Art. 15–21):** users can see, export and delete their data; consent is logged with version and date.
- **Breaches (Art. 33–34):** assess immediately; notify IMY within 72 hours when required, and the people affected when the risk is high.
- **DPIA (Art. 35):** required before launch for high-risk processing — health, children, the elderly, biometrics, location, large-scale profiling.
- **Transfers (Art. 44+):** none outside the EU/EEA/UK without SCCs or an adequacy decision, documented in the record.

## 3. Infrastructure (AWS Well-Architected principles)

- Managed, certified platforms first (Supabase on AWS, Vercel, Render, Lovable Cloud); no hand-run servers.
- Encryption in transit (TLS) and at rest everywhere.
- EU/UK regions for personal data; the region is written in `docs/SUPPLIERS.md`.
- Health checks, error monitoring and alerts on production; a known restore point and recovery time.
- Cost limits and alerts on every paid service; no single person or key as a single point of failure.

## 4. Engineering quality

- Business rules and security boundaries have automated tests.
- Accessibility to WCAG 2.2 AA: real buttons, links, labels; 4.5:1 contrast; keyboard use.
- Performance: good Core Web Vitals on public pages; server-rendered public content.
- Automated checks on every push: secret scan and dependency audit (`.github/workflows/build-standard.yml`).
- Significant decisions are written down with the reason and whether they can be reversed.

## 5. Evidence

A control without evidence is not done. Each project keeps its evidence (links to commits, test runs,
DPAs, restore tests, decisions) in its TheCreator workspace. Gaps are recorded as blockers with an
owner — never hidden.
