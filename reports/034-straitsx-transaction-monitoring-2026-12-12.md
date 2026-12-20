# Evaluation: StraitsX, Senior Software Engineer / Tech Lead, Transaction Monitoring Platform

**Date:** 2026-12-12
**Archetype:** Payments / Fintech Engineer (secondary: Full-Stack SWE, Node/TS/React)
**Score:** 3.6/5
**URL:** https://job-boards.eu.greenhouse.io/straitsx/jobs/5057685101
**Legitimacy:** High Confidence
**PDF:** pending
**Verification:** unconfirmed (Playwright not available in this run). Checked on 2026-12-12 with `scripts/check-liveness.mjs` (status: active) and the Greenhouse job API (full JD present, first published 2026-12-03).

---

## A) Role Summary

| Field | Value |
|-------|-------|
| Archetype | Payments / Fintech Engineer, with Full-Stack overlap |
| Domain | Financial crime prevention: an in-house transaction monitoring platform for a stablecoin issuer (XSGD, XUSD) |
| Function | Build and own end to end (architecture, code, production, migration off a third-party vendor), while leading a small team |
| Seniority | Senior / Tech Lead, 7+ years required |
| Location | Singapore. No remote language anywhere in the JD. |
| Remote | Treat as on-site in Singapore |
| Team size | "Small team of engineers", count not stated |
| Employment type | Not stated |
| Salary | Not stated |

**TL;DR:** A hands-on lead role building StraitsX's own transaction monitoring system (ingestion, rules engine, risk scoring, plus an analyst app for alert investigation and case management) and moving the company off its current vendor.

**Eligibility (hard gate):** Hana's rule is remote from Indonesia, or relocation with visa sponsorship. This role is Singapore on-site, so it only works as a relocation. Hana has said she is open to relocating to Singapore. The JD does not mention visa sponsorship or relocation support. Singapore employers commonly sponsor an Employment Pass for roles at this level, but it has to be asked, not assumed. The EP minimum for financial services is S$6,200 per month now and S$6,600 from 1 January 2027, and a senior lead salary should clear it (see D). No Japan tie, so no ranking boost. Verdict: passes the gate on condition that StraitsX confirms sponsorship.

---

## B) Match with CV

| JD requirement | CV evidence | Verdict |
|----------------|-------------|---------|
| 7+ years software engineering, strong backend | 7.5 yrs since Nov 2018, Node.js 6+ yrs, NestJS 3+ yrs | Match |
| Strong full-stack, able to own a web app | Led the Backoffice Dashboard (React.js/Next.js) and backend for user and admin interfaces at Nespay; ConnectX at ION | Strong |
| Go, or a comparable backend language with willingness to learn Go | TypeScript/NestJS is the core. Go: contributed to and operated the Nespay multi-chain indexer, under 6 months | Accepted by the JD's own wording. Go is real but shallow. |
| Strong SQL, PostgreSQL/MySQL, data modelling for accuracy and auditability | PostgreSQL, MySQL, "SQL/NoSQL 5+" yrs; indexer cleanup jobs to keep PostgreSQL lean | Match on SQL. Auditability-focused modelling is not on the CV. |
| Distributed systems, API design, async and event-driven architecture | Go indexer relaying on-chain data via webhooks, Redis dedup, worker and queue design, forward and backward indexers | Good |
| Transaction ingestion, rules and detection engine, alert generation | Block indexer ingestion with dedup, so each transaction reports once; threshold-based consolidation logic | Adjacent. No rules engine on the CV. |
| Risk scoring, SLA monitoring, alert ageing, backlog management | Nothing on cv.md | Gap |
| Analyst-facing app: alert investigation, case management, workflow | Backoffice Dashboard for admins; ConnectX people search and permission tiers | Good adjacent on the app side |
| Lead and mentor a small team | Peer code reviews. No line management or tech lead title on cv.md | Gap |
| End to end delivery and migration from a third-party platform | Ran the Xellar to Privy wallet migration (her implementation, not her decision) | Good, and honest framing is already set |
| Translate Compliance rules into testable logic | KYC integrations (Sumsub, Kredibel) | Partial |
| Plus: fintech, payments, regulated finance | Nespay B2B crypto-to-fiat payments, KYC | Match |
| Plus: AML, transaction monitoring, fraud, screening | Not on cv.md | Gap (nice to have) |
| Plus: stablecoin, blockchain, digital assets | EVM and TRON transaction paths, on/off-ramp | Match |
| Plus: AI coding tools (Claude Code, Cursor, Copilot) | AI-assisted workflow (see memory: ai-workflow) | Match |

### Gaps and mitigation

**1. Leading a team (the biggest gap).** The title says Tech Lead and the JD says "lead and mentor a small engineering team".
- Hard blocker or nice-to-have: closer to a hard requirement, since it is in the role name.
- Adjacent evidence: she led development of the Backoffice Dashboard and ran peer code reviews. Do not claim reports or a team size, and do not claim formal line management. Ask the recruiter how many engineers the lead would guide and whether the lead is a technical lead without reports.
- Mitigation: say plainly that the lead work so far has been technical ownership and review, and ask whether that fits.

**2. Transaction monitoring and AML domain.** Not on the CV. It is a plus in the JD, not a requirement. The closest real work is the indexer's ingestion and dedup, and the KYC integrations.

**3. Go depth.** The JD allows "strong expertise in a comparable backend language with the willingness and ability to work with Go", so TypeScript qualifies. Keep the Go claim exact: contributed to and operated an existing indexer, under 6 months.

**4. Auditability-focused data modelling.** Not on the CV. Ask Hana if she has done append-only or audit-trail design before claiming it.

---

## C) Level and Strategy

**JD level:** Senior to tech lead, 7+ years. **Hana's natural level for this archetype:** senior individual contributor in payments and full-stack. Her 7.5 years meets the number, and the seniority policy accepts it. The lead part is the stretch.

**Sell senior without lying:**
- Lead with the invoice-to-wallet assignment (amount-range locks closing a find-then-lock race), the threshold-based multi-phase consolidation, and the indexer with Redis dedup. These read as money-flow integrity.
- Use the Privy TRON signing fix as a production debugging story: a loud refusal to broadcast beats a silent money bug, which fits a monitoring platform.
- Use the Xellar to Privy migration as the "migration off a third-party platform" proof, framed as her implementation, not her decision.

**If they downlevel me:** accept a Senior Software Engineer title without the lead scope if the pay is fair, and ask for a review of the lead scope at 6 months.

**Questions to settle before applying:** (1) visa sponsorship and relocation support, (2) salary band, (3) whether the lead role has direct reports.

---

## D) Comp and Demand

No salary is stated in the JD.

| Data point | Finding | Source |
|------------|---------|--------|
| Senior Software Engineer, Singapore | Average S$93k per year, range S$54k to S$145k; experienced average S$108k | Payscale (Singapore) |
| Lead Software Engineer, Singapore | Average S$105k per year; late-career average S$130k | Payscale (Singapore) |
| Rough monthly for a senior | About S$7,800 to S$9,100 | Derived from the Payscale averages above |
| Employment Pass floor, financial services | S$6,200 per month now, S$6,600 from 1 Jan 2027 | MOM / EY summary (Singapore) |
| StraitsX funding | $10M from UQPAY in 2025 to expand across SEA and Japan | Search results, 2026-12-12 |

**Against the pay floor:** the floor is $3,000 per month. Even the low end of senior Singapore pay is above it, and Singapore pay is well above Jakarta or Yogyakarta levels, which fits the money-first priority. Singapore living costs are high, so the net gain is smaller than the gross gap. I did not convert to USD because I do not have a current exchange rate in this run. These are averages across all employers, not StraitsX figures.

**Demand:** Stablecoin and payments teams in Singapore are hiring, and StraitsX has several engineering roles open at once.

---

## E) Personalization Plan

### CV, top 5

| # | Section | Current state | Proposed change | Why |
|---|---------|---------------|-----------------|-----|
| 1 | Summary | General full-stack plus payments | Lead with crypto-to-fiat payment systems and reliable money flow | Matches the platform's purpose |
| 2 | Nespay bullets | Signing and TRON detail first | Promote invoice-to-wallet locking, consolidation, and the Go indexer with Redis dedup | Reads as ingestion, dedup and flow integrity |
| 3 | Nespay bullets | Backoffice Dashboard is one bullet | Keep it prominent and name the admin workflows it served | Maps to the analyst-facing case management app |
| 4 | Key Skills | Wide Web3 line | Put Node/TS, PostgreSQL, Redis, Go, event and queue design first | Matches the stated stack |
| 5 | Lead scope | Peer code reviews only | Keep it exactly that. Add nothing about leading people. | Not on cv.md, so it stays out |

### LinkedIn, top 5

1. Headline: payments and money-flow engineering, TypeScript, Go.
2. About: open with the consolidation and indexer work, factually.
3. Feature the Go indexer as it is (contributed and operated, under 6 months).
4. List PostgreSQL, Redis, event-driven design as skills.
5. State openness to relocate to Singapore.

---

## F) Interview Plan

| # | JD requirement | STAR+R story | S | T | A | R | Reflection |
|---|----------------|--------------|---|---|---|---|------------|
| 1 | Transaction ingestion, reliability | Go block indexer | Backend needed on-chain payment data through outages | Keep the relay accurate | Operated forward and backward indexers, cleanup jobs, Redis dedup | Each transaction reported once | Design backfill in from the start. |
| 2 | Data integrity under concurrency | Invoice-to-wallet assignment | Concurrent invoices could take the same wallet | Close the find-then-lock race | Assigned wallets on amount-range locks | Race closed | Make the choice and the lock one operation. |
| 3 | Reliable money flow | Multi-phase consolidation | Funds sat in merchant wallets | Move funds in stages with traceability | Threshold-based consolidation through transit into treasury and fee wallets | Automatic routing | Staged flows are easier to audit than one sweep. |
| 4 | Production debugging | TRON signing failure | Production SIGERROR | Find why signatures failed | Traced the missing recovery byte, resolved recovery ID with `ecRecover`, refused to broadcast on mismatch | Signing fixed | A loud failure beats a silent money bug. |
| 5 | Migration off a third party | Xellar to Privy | Slow, error-prone wallet creation, no TRON | Move without breaking payments | Built a REST client with idempotency keys and error unwrapping, ran the migration | Migration shipped | Raw API control paid back on the first incident. |
| 6 | Analyst-facing app | Backoffice Dashboard | Admins needed one place to run operations | Build user and admin interfaces | Led the React/Next.js dashboard and backend | Shipped | Build for the person who handles the exception. |

**Recommended case study:** the consolidation and indexer work together, since they show ingestion, dedup and money-flow integrity in one story.

**Red-flag questions:**
- "Have you led a team?" Answer: technical ownership and peer code review, no direct reports. Ask what the lead scope here actually is.
- "Tell me about AML or transaction monitoring experience." Answer honestly that the domain is new, then describe the ingestion, dedup and KYC work.
- "Why leave Nespay?" The role ended in Jul 2026.
- "Visa and relocation?" Ask whether StraitsX sponsors an Employment Pass and covers relocation.

**Story bank:** stories 1 to 5 overlap with earlier StraitsX and Hupo reports. Story 6 is new in framing only.

---

## G) Posting Legitimacy

**Assessment: High Confidence**

| Signal | Finding | Weight |
|--------|---------|--------|
| Page state | Active per `check-liveness.mjs`; full JD in the Greenhouse API | Positive |
| Posting age | First published 2026-12-03 (9 days old) | Positive |
| Tech specificity | Names Go, PostgreSQL/MySQL, event-driven design, case management, SLA monitoring, vendor migration | Positive |
| Requirements realism | 7+ years for a tech lead, coherent with the scope | Positive |
| Company signals | $10M UQPAY investment in 2025, no 2026 layoffs found in search | Positive |
| Reposting pattern | No earlier posting of this role in scan history. Other StraitsX engineering roles do appear (Treasury, Card Issuing, Engineering Excellence, Trading Desk, Payment Products). | Neutral |
| Salary transparency | Not stated | Neutral |
| Visa/relocation text | Not stated | Neutral, worth asking |

**Context notes:** Nothing suggests a ghost job. A company building a replacement for a vendor platform has a clear reason to hire a lead.

---

## Recommendation

**Score 3.6/5.** This is below the 4.0 threshold, so by the usual rule it is not a "worth applying" role. Hana does have a specific reason to override it: she wants to relocate to Singapore, and this is a payments role in the exact domain of her Nespay work, with pay well above the floor.

Apply only after two things are checked: StraitsX sponsors an Employment Pass, and the "lead" part does not require line management of reports. If either answer is no, drop it. If she applies, #202 (the Card Issuing repost) was rejected in July and is skipped, so this application goes in on its own merits.

---

## Extracted Keywords

transaction monitoring, financial crime prevention, rules engine, risk scoring, alert generation, case management, SLA monitoring, Go, Golang, PostgreSQL, MySQL, event-driven, distributed systems, API design, full-stack, tech lead, mentoring, migration, stablecoin, AML, fintech, payments, auditability
