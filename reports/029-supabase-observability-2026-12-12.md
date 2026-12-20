# Evaluation: Supabase, Software Engineer, Observability (Logging) (Japan, Singapore)

**Date:** 2026-12-12
**Archetype:** Backend / data-platform SWE (nearest: Full-Stack SWE Node/TS, backend-leaning). Not a Web3 or payments role.
**Score:** 3.8/5
**URL:** https://jobs.ashbyhq.com/supabase/58bdebab-b544-41df-8c25-de6c7ba60723
**Legitimacy:** High Confidence
**PDF:** pending
**Verification:** unconfirmed (Playwright not available; page is JS-rendered so WebFetch returned only the title). Confirmed instead through Ashby's public posting API on 2026-12-12: `isListed: true`, published 2026-12-04, apply URL present.

---

## A) Role Summary

| Field | Value |
|-------|-------|
| Archetype | Backend / observability platform engineer |
| Domain | Developer platform (Postgres, Auth, Storage, Edge Functions, Realtime, Vector Search) |
| Function | Build and run the logging platform end to end: ingestion, processing, storage, query, APIs |
| Seniority | Not stated as a level. No years of experience listed. Wants someone who can own work independently. |
| Remote | Fully remote, location field "Remote, APAC", title tags Japan and Singapore |
| Team size | Not stated |
| Employment type | Full-time |
| Salary | Not stated (comp display is off on the posting) |
| On-call | Carries the Logs pager, including some holiday coverage |

**TL;DR:** Supabase's Observability platform team needs an engineer to help build and run a high-volume, multi-tenant logging system (ClickHouse, Kubernetes, AWS, Elixir nice to have). The shape of the work is data pipelines plus production operations, not product features.

**Eligibility:** Passes the hard gate. Remote APAC, Supabase hires globally with no offices, and Indonesia sits inside APAC. Confirm on the application that the Japan and Singapore tag does not mean a residency requirement in those countries, since the location field itself says remote. Pay is unstated, so the $3,000/month floor is not tripped. The Japan and Singapore tag gives a mild Japan-tie nudge in ranking.

---

## B) Match with CV

| JD requirement | CV evidence | Verdict |
|----------------|-------------|---------|
| Production backend or distributed systems | Nespay core architecture; Go multi-chain block indexer (forward, backward, cleanup) feeding a NestJS backend via webhooks | ✅ |
| Data-heavy systems, ingestion pipelines, databases | Indexer relays on-chain data, Redis dedup so each tx is reported once, cleanup jobs prune stale data to keep PostgreSQL lean; Key Skills list "worker/queue design, async pipelines" | ✅ Real, though the volume is not stated on cv.md |
| Strong coding and debugging | TRON signing failure traced to `raw_sign` missing the recovery byte; hand-written Privy REST client with error unwrapping | ✅ Strong |
| SQL, database performance, reliability, tradeoffs | PostgreSQL, MySQL, MongoDB, Elasticsearch, Redis, Neo4j in Key Skills; SQL/NoSQL 5+ yrs; pruning to keep PostgreSQL lean | ✅ |
| Delivering real engineering work independently | Core architecture, Backoffice Dashboard front and back, Privy migration implementation | ✅ |
| Observability, care how engineers use it | Grafana is on the DevOps skills line. Nothing on cv.md about building observability or telemetry. | ⚠️ Thin |
| Distributed team, clear communication | ION fully remote 5 yrs; English IELTS 7.5 (past score) | ✅ |
| *Bonus:* Elixir, Erlang, OTP | Not on cv.md | ❌ |
| *Bonus:* ClickHouse or analytical DBs | Not on cv.md | ❌ |
| *Bonus:* Kubernetes, AWS, IaC | AWS Certified Cloud Practitioner, EC2 + GitHub Actions; Ansible, Docker. No Kubernetes. | ⚠️ Partial |
| *Bonus:* multi-tenant data platforms | ConnectX multi-tenant rebuild with tiered permissions (app, company, user). Product tenancy, not a data platform. | ⚠️ Adjacent |
| *Bonus:* cost and performance at scale | 15 to 8 minute deploy cut; cleanup jobs to keep PostgreSQL lean | ⚠️ Small scale evidence |
| On-call rotation | Operated the indexer and debugged production incidents. No formal on-call rotation on cv.md. | ⚠️ Do not claim a rotation |

### Gaps and mitigation

**1. Scale and observability depth (the real gap).** The role is about high-volume ingestion and query latency for a multi-tenant platform. cv.md shows ingestion and dedup design, but does not state throughput or volume, and nothing on it covers ClickHouse, telemetry pipelines, or Kubernetes. The posting says engineering ability and willingness to learn matter most, which softens it, but a company at this scale will screen on distributed-systems depth.
- Question for Hana before applying: what was the indexer's actual load (blocks per second, rows per day, how many chains)? If there is a real number, it is the best proof point for this role. Do not state a number that is not hers.

**2. Elixir.** Nice to have only. Do not claim to be learning it unless that becomes true.

**3. Go is real but shallow** (contributed to and operated the indexer, under 6 months). Fine to cite as the ingestion pipeline story, not as a core language. The JD names no Go requirement.

**4. On-call.** The pager and holiday coverage are explicit. Worth deciding up front whether that suits her, since it is a recurring cost and not a one-off.

---

## C) Level and Strategy

The JD does not name a level or years. Hana's 7.5 yrs and "Mid-level" title at Nespay should be presented through scope, not title: architecture, CI/CD, a provider migration, a production incident traced to a vendor's undocumented behavior, and an indexer with backfill and outage recovery.

**Sell it without stretching:**
- Lead with the indexer: forward scan, backward gap backfill, cleanup, Redis dedup. It is the closest match to "ingestion, processing, storage" and it was operated in production.
- Pair it with the debugging story, since the JD wants someone who tracks down problems across application code, infrastructure, and data systems.
- Be plain that her background is payments and Web3 backend, not observability. The honest pitch is a strong backend and data-pipeline engineer who has run production services and is applying to learn a logging platform.

**If they downlevel or ask for a deeper observability record:** this is the likely outcome of a weak fit, not seniority. Ask what the first 90 days look like and which parts of the platform she would own first.

---

## D) Comp and Demand

**Nothing stated.** Compensation display is off on the Ashby posting.

| Data point | Finding | Source |
|------------|---------|--------|
| Salary range | Not published | Ashby posting API |
| Equity | ESOP for every team member | JD |
| Benefits | 100% health insurance for employees, 80% for dependents; co-working allowance; tech and education allowances; annual off-sites | JD |
| Company scale | ~400 team members, 60+ countries, "over $1B raised (including our $500M Series F)" | JD, self-reported |
| Indonesia-remote band | No reliable public benchmark found; not looked up in this pass | Not found, do not assume |

Pay is unstated, so it is not penalized against the $3,000/month floor. Supabase is a well-funded, born-remote company, so a global-band offer well above that floor is plausible, but that is an inference and not a data point. Ask for the band at first contact. `config/profile.yml` `compensation.target_range` should be set before any number is named.

**Demand:** observability and data-platform engineers are in steady demand, and a role open to APAC from a company hiring globally will draw a large applicant pool.

---

## E) Personalization Plan

### CV, top 5

| # | Section | Current state | Proposed change | Why |
|---|---------|---------------|-----------------|-----|
| 1 | Summary | "work management and B2B payment systems (Web 2.5)" | Lead with backend and data-pipeline engineering, production services, PostgreSQL and Redis | The role is a backend platform role, not a payments one |
| 2 | Nespay | Indexer is the 9th bullet | Promote the indexer bullet to first or second; keep the facts as written | Closest match to ingestion and storage |
| 3 | Nespay | Chain-specific detail (TRON, TronWeb, gas) | Compress; keep the signing bug as one debugging bullet | Debugging across layers is the relevant signal |
| 4 | Key Skills | Web3 line is prominent | Put Go, PostgreSQL, Redis, AWS, Docker, Grafana, CI/CD first | Ordering signals fit |
| 5 | Indexer wording | Volume not stated | Add a real throughput or volume figure only if Hana confirms one | A number would carry the application; an invented one would sink it |

### LinkedIn, top 5

1. Headline: backend and data-pipeline engineer, not blockchain alone.
2. About: open with production backend and indexing, second paragraph for payments.
3. Surface Grafana and PostgreSQL work.
4. Set open to work for APAC remote.
5. Link the GitHub profile with whatever relevant pipeline or telemetry work is public.

---

## F) Interview Plan

| # | JD requirement | STAR+R story | S | T | A | R | Reflection |
|---|----------------|--------------|---|---|---|---|------------|
| 1 | Ingestion and processing pipelines | Multi-chain block indexer (Go) | Backend needed to know when on-chain payments landed | Relay on-chain data reliably, including after outages | Contributed to and operated forward indexer for live scanning, configurable backward indexer for gap backfill, cleanup jobs pruning stale data, Redis dedup so each tx reports once | Backend consumes its webhooks; PostgreSQL stayed lean | Outage recovery has to be designed in from the start. A live-only indexer is one restart away from an unnoticed gap. |
| 2 | Tracking down production problems across layers | TRON signing failure | Production signing failed with SIGERROR | Find why signatures were rejected | Traced to `raw_sign` returning no recovery byte; corrected hash normalisation; resolved recovery ID with `ecRecover`; refused to broadcast on mismatch | Signing fixed; no bad transaction sent | Refusing on mismatch turns a silent bug into a loud one. |
| 3 | Reliability and operating a service | Gas funding automation | Gas for TRON and EVM wallets was manual toil | Automate funding safely | Batched energy rental under Redis locks; EVM refills on per-wallet thresholds with fee-spike protection | Funding automated | Locks and thresholds make background jobs safe to leave unattended. |
| 4 | Data integrity and accuracy of numbers | Invoice-to-wallet assignment | Concurrent invoices could take the same wallet | Close the find-then-lock race | Assignment on amount-range locks; threshold-based consolidation | Race closed | Find-then-lock looks right until load. Make the lock and the choice one operation. Ties to the JD's "usage numbers must be accurate". |
| 5 | Shared capabilities for other teams | Nespay CI/CD | New platform with nothing in place | Stand up delivery | AWS authorization, GitHub Actions on EC2, parallel jobs ordered by priority | Deploy time 15 to 8 minutes | Pipeline speed is a feature for the team. |
| 6 | Multi-tenant systems | ConnectX rebuild | Single-tenant work platform | Let companies manage their own users | Tiered permissions at app, company, and user level | Multi-tenant platform shipped, 2 yrs | Model the tenant boundary before the first feature. |
| 7 | Distributed team communication | ION remote work | Remote team across time zones | Deliver without co-location | Worked fully remote for 5 years | Delivered across ION projects | Async work needs written decisions and early flags, which matches the JD's "tell people early when that changes". |

**Recommended case study:** the block indexer end to end, then the signing bug as a second example of cross-layer debugging.

**Red-flag questions to prepare:**
- "What scale have you run?" Answer with real numbers only. Confirm them with Hana first.
- "Have you used ClickHouse, Kubernetes, or Elixir?" No. Say so plainly and talk about the closest real work.
- "Are you fine with on-call and holiday coverage?" Decide before the interview.
- "Why leave Nespay?" Role ends Jul 2026.

**Story bank:** stories 3 and 7 may be new; stories 1, 2, 4, 5, 6 overlap with existing entries.

---

## G) Posting Legitimacy

**Assessment: High Confidence**

| Signal | Finding | Weight |
|--------|---------|--------|
| Page state | Ashby posting API 2026-12-12: listed, remote, apply URL present. Browser render not done. | Positive |
| Posting age | Published 2026-12-04, 8 days old | Positive |
| Tech specificity | Names ClickHouse, Kubernetes, AWS, Elixir, SQL, multi-tenant, on-call duties, usage-number accuracy | Positive |
| Requirements realism | No inflated years or contradictions; asks for willingness to learn | Positive |
| Company | Well-known open-source company; funding and headcount in the JD are self-reported | Positive |
| Salary transparency | Not shown | Neutral |
| Title and location | Title suffix "(Japan, Singapore)" versus location "Remote, APAC" | Neutral. Suggests regional hiring pods; confirm no residency requirement. |
| Reposting | Not checked against `data/scan-history.tsv` in this pass | Neutral |

---

## Recommendation

**3.8/5, below the 4.0 bar, so not recommended to apply as it stands.**

The hard gate passes and the backend and data-pipeline core is real, with the indexer, PostgreSQL, Redis, and cross-layer debugging all supported by cv.md. What holds the score down is that the role is an observability and scale specialty. cv.md shows no ClickHouse, Kubernetes, telemetry, or Elixir, no stated volumes, and no on-call rotation. The Japan and Singapore tag nudges ranking up slightly but does not override the fit gap.

Worth revisiting only if Hana can confirm a real throughput figure for the indexer and wants an on-call platform role. In that case this moves to roughly 4.1 and is worth a tailored application. Otherwise keep it saved and put effort into higher-fit roles.

---

## Extracted Keywords

logging platform · observability · telemetry · ingestion pipelines · high-volume · multi-tenant · ClickHouse · Kubernetes · AWS · Elixir · SQL · database performance · reliability · production debugging · on-call · distributed systems · APIs · cost and performance
