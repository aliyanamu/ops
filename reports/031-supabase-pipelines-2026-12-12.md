# Evaluation: Supabase, Software Engineer (Pipelines)

**Date:** 2026-12-12
**Archetype:** Closest is Web3 Full-Stack / Blockchain Backend (backend data movement), but the role is Rust systems and database replication, which is outside all three target archetypes
**Score:** 2.4/5
**URL:** https://jobs.ashbyhq.com/supabase/d0d03493-8266-4cbc-ae78-cef4195e171d
**Legitimacy:** High Confidence
**PDF:** pending
**Verification:** unconfirmed (Playwright not available in this run; the Ashby page is JS-rendered and WebFetch returned only the title). Confirmed instead through Ashby's public job-board API on 2026-12-12: listed, `isListed: true`, published 2026-12-01, apply URL present.

---

## A) Role Summary

| Field | Value |
|-------|-------|
| Archetype | Systems / data infrastructure (Rust), outside Hana's archetypes |
| Domain | Managed Postgres logical replication to analytics destinations (BigQuery, ClickHouse, DuckLake, Snowflake) |
| Function | Build and operate, plus technical direction for the Pipelines product |
| Seniority | Senior to staff in practice. No years stated, but the JD asks the hire to "lead architecture and cross-team initiatives" and "mentor engineers" |
| Remote | "Remote, Global", fully remote, async, no offices |
| Team size | Not stated for Pipelines (company is about 400 people in 60+ countries) |
| Employment type | Full-time |
| Salary | Not stated (`shouldDisplayCompensationOnJobPostings: false`) |

**TL;DR:** Supabase wants a Rust and distributed-systems engineer to work on its open-source replication engine, with Postgres internals, performance profiling and cross-team technical leadership. It is fully remote and global, but the core skill is one Hana does not have.

**Eligibility:** Passes the hard gate. Global remote, Indonesia is not excluded, no visa needed. No Japan tie, so no ranking boost. Pay is unstated, so the $3,000/month floor is not tested and nothing is penalized.

---

## B) Match with CV

| JD requirement | CV evidence | Verdict |
|----------------|-------------|---------|
| Strong Rust and systems-programming fundamentals (ownership, memory, concurrency) | No Rust anywhere in `cv.md`. Go is on the Nespay indexer, under 6 months, contributed and operated, not started by her | ❌ Blocking gap |
| Data structures and performance trade-offs, explain why code is fast or slow | Cut deploy time from 15 to 8 minutes via parallel pipeline jobs. That is CI, not systems profiling | ⚠️ Weak |
| Databases and data-intensive systems, Postgres internals or logical replication | PostgreSQL, MySQL, MongoDB, Neo4j, Elasticsearch, Redis on the skills list. The indexer's cleanup jobs prune stale data to keep PostgreSQL lean. Nothing on Postgres internals or logical replication | ⚠️ Adjacent only |
| Distributed systems: network failures, fault tolerance, replication pitfalls, consistency | Indexer with forward scanning, a backward indexer for gap backfill and outage recovery, Redis dedup so each transaction is reported once | ⚠️ Real but small in scope, and Go not Rust |
| Lead complex, ambiguous initiatives across teams | Core architecture at Nespay, led the Backoffice Dashboard, ran the Privy migration | ⚠️ Partial. No cross-team or open-source leadership on the CV |
| Clear written communication, async global team | Remote work history at ION and Nespay; IELTS 7.5 | ✅ |
| Customers and open-source contributors | No open-source contributions on `cv.md` (GitHub link only) | ❌ |
| *NTH:* CDC, ETL, streaming | Not on CV | ❌ |
| *NTH:* Schema evolution, incremental snapshotting, recovery | Gap backfill and outage recovery on the indexer is the nearest thing | ⚠️ Adjacent |
| *NTH:* Warehouse or lakehouse integrations | Not on CV. HRIS sync at ION is a different kind of integration | ❌ |
| *NTH:* Cloud infra, Kubernetes, multi-region | AWS Cloud Practitioner, EC2, Docker, GitHub Actions. No Kubernetes | ⚠️ Partial |
| *NTH:* Rust or database open-source contributions | None | ❌ |

### Gaps and mitigation

**1. Rust is the first listed requirement and the center of the job.** The product is an open-source Rust engine. This is not something to bridge with framing. Her strongest backend language is TypeScript, and Go is shallow. Applying would mean competing against people with Rust and Postgres replication history for a role that also carries technical-direction duties.

**2. Seniority of the ask.** The responsibilities (set direction, mentor, lead cross-team work) read as senior or staff level in a niche she has not worked in. Her scope claims on the CV are real, but they are in NestJS and payments, not data infrastructure.

**3. Honest overlap.** The Go indexer (backfill, dedup, outage recovery) is a genuine small neighbor of replication correctness work. It would earn a conversation about idempotent delivery and gap recovery, but it does not substitute for Rust and Postgres internals.

---

## C) Level and Strategy

**JD level:** Senior-plus, no stated years. **Hana's natural level here:** mid, because the domain is new. A downlevel offer would be likely if she got through at all, and the pay would be set against a role she would need a long ramp to do well.

If she ever wanted this path, the credible route is a real Rust contribution to the open-source Pipelines engine before applying, not a claim. Nothing in her stated plans says she is doing that, so this report does not assume it.

---

## D) Comp and Demand

**Nothing stated in the JD.** Supabase offers ESOP, 100% employee health cover (80% for dependents), tech allowance, co-working allowance, education allowance and an annual company off-site. No salary band is published on the posting, and I did not find a reliable source in this run, so I am not putting a number on it.

- Pay floor check: unstated, so not penalized under the policy. It would need a band before any decision.
- Supabase hires globally and says so on the page, so Indonesia-based pay is likely location-adjusted or global-band. Unknown, so ask.
- Demand for Rust plus Postgres replication engineers is thin supply, which is why the bar here is high.

---

## E) Personalization Plan

Not worth building given the recommendation. If she overrides it, the only honest CV changes are:

| # | Section | Proposed change | Why |
|---|---------|-----------------|-----|
| 1 | Summary | Lead with backend reliability and data movement (indexer, dedup, recovery) | Closest true overlap |
| 2 | Nespay | Promote the indexer bullet to the top and state the Go scope exactly as it is | Matches the replication and recovery theme without inflating Go |
| 3 | Key Skills | Keep Go as it is, add no Rust line | No Rust to claim |

---

## F) Interview Plan

| # | JD requirement | STAR+R story | S | T | A | R | Reflection |
|---|----------------|--------------|---|---|---|---|------------|
| 1 | Replication pitfalls, recovery | Multi-chain block indexer (Go) | Backend needed to know when on-chain payments landed | Relay data reliably, including after outages | Contributed to and operated forward scanning, a configurable backward indexer for gap backfill, cleanup jobs, Redis dedup | Backend consumes its webhooks; PostgreSQL stayed lean | A live-only pipeline is one restart from a silent data gap. |
| 2 | Production debugging with third-party systems | TRON signing failure (Privy) | Production signing failed with SIGERROR | Find why signatures were rejected | Traced to `raw_sign` omitting the recovery byte; resolved the recovery ID with `ecRecover`; refused to broadcast on mismatch | Failure became loud instead of silent | Refusing bad output is a correctness decision, not just a fix. |
| 3 | Race conditions and consistency | Invoice-to-wallet assignment | Concurrent invoices could take the same wallet | Close the find-then-lock race | Assignment on amount-range locks | Race closed | Make the lock and the choice one operation. |

**Red-flag questions to prepare:** "How much Rust have you written?" (none on the CV, so the answer is none) and "Where have you worked with Postgres replication or WAL?" (not on the CV).

---

## G) Posting Legitimacy

**Assessment: High Confidence**

| Signal | Finding | Weight |
|--------|---------|--------|
| Page state | Listed on Ashby's public API, `isListed: true`, apply URL live. Rendered page not viewed (see Verification) | Positive |
| Posting age | Published 2026-12-01, 11 days old | Positive |
| Tech specificity | Names Rust, BigQuery, ClickHouse, DuckLake, Snowflake, Postgres logical replication, async operation. Product is described concretely | Positive |
| Requirements realism | Heavy but coherent for a replication engine owner | Positive |
| Salary transparency | Not shown | Neutral |
| Company | Established Postgres platform, about 400 people, born remote and open source | Positive |
| Reposting | No evidence checked beyond this posting | Neutral |

---

## Recommendation

**2.4/5. Recommend against applying.**

The location gate passes cleanly (global remote, Indonesia fine), and pay is unknown rather than low. The problem is fit: the job is Rust systems work on a Postgres replication engine, with technical leadership attached, and none of that is on `cv.md`. A small Go indexer is a real neighbor, not a match. Her time is better spent on roles where her TypeScript, payments and Web3 depth is the core ask.

If she wants this domain in future, the honest first step is a real contribution to the open-source Pipelines repository, not a cover letter.

---

## Extracted Keywords

Rust · systems programming · Postgres logical replication · change data capture · ETL · distributed systems · fault tolerance · consistency models · performance profiling · backpressure · schema evolution · incremental snapshotting · BigQuery · ClickHouse · DuckLake · Snowflake · Kubernetes · open source · async remote · technical direction
