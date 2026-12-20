# Evaluation: Supabase, Software Engineer Spark (APAC)

**Date:** 2026-12-12
**Archetype:** Closest is Full-Stack SWE (Node/TS/React), but the role is really a Rust database/backend systems role, so none of the three archetypes fit cleanly
**Score:** 2.4/5
**URL:** https://jobs.ashbyhq.com/supabase/b75ba81e-54cc-4393-a575-bc41776b0113
**Legitimacy:** High Confidence
**PDF:** pending
**Verification:** Ashby public job board API (api.ashbyhq.com/posting-api/job-board/supabase) 2026-12-12: posting listed (isListed true), published 2026-12-10, full JD returned, apply URL present. The page itself is JS rendered and WebFetch returned only the title, and no Playwright tool was available in this run, so this is an API check and not a browser render.

---

## A) Role Summary

| Field | Value |
|-------|-------|
| Archetype | Rust backend / database engine compatibility (outside Hana's three archetypes) |
| Domain | Developer platform. Spark is a lightweight Supabase written in Rust on an embedded SQLite based engine (Turso) with a Postgres compatible SQL layer and a PostgREST and Auth compatible API |
| Function | Build, founding engineer on a brand new small team, owning large areas end to end |
| Seniority | Substantial backend or full-stack experience, no year count stated. Senior level in practice. |
| Remote | "Remote, APAC". Supabase says it hires globally, fully remote, async, no offices |
| Team size | Small team (no number stated). Company is about 400 people. |
| Employment type | Full-time |
| Salary | Not stated (compensation block empty, not displayed on the posting) |

**TL;DR:** Supabase wants a strong Rust engineer to extend a SQLite backed, Postgres compatible reimplementation of the Supabase stack, matching the behavior of GoTrue (Go) and PostgREST (Haskell) in Rust and working close to the database engine.

**Eligibility:** Passes the hard gate. Remote APAC includes Indonesia, GMT+7 is inside the region, no visa needed. No Japan tie, so no ranking nudge. Pay is unstated, so the $3,000/month floor is not tested and nothing is penalized.

---

## B) Match with CV

| JD requirement | CV evidence | Verdict |
|----------------|-------------|---------|
| **Strong fluency in Rust, has shipped production Rust** | No Rust anywhere in `cv.md`. | ❌ **Blocker** |
| Substantial backend or full-stack experience | 7.5 yrs full-stack, NestJS 3+, Node.js 6+ (Key Skills) | ✅ |
| Built or contributed to a backend system, framework, or developer platform | Backend systems yes (Nespay core architecture, Go block indexer). Not a developer platform or framework. | ⚠️ Partial |
| Read unfamiliar code (GoTrue in Go, PostgREST in Haskell) | Contributed to and operated an indexer in Go that she did not start. Go is under 6 months (`modes/_profile.md`). No Haskell. | ⚠️ Partial |
| Solid SQL and relational databases | PostgreSQL, MySQL in Key Skills, SQL/NoSQL 5+ years | ✅ at application level |
| Experience close to a database engine (transactions, MVCC, type systems) | Nothing on `cv.md` about database internals. Closest is the find-then-lock race fix in invoice-to-wallet assignment and Redis locks, which is application level concurrency. | ❌ Gap |
| Know Postgres well enough to be the reference for correct behavior | Postgres listed as a database used, depth beyond that is not on `cv.md` | ⚠️ Unproven |
| Run services under tight resource limits (multi-tenant, serverless, embedded) | Multi-tenant at ConnectX (permission tiers). No serverless or embedded evidence. | ⚠️ Partial |
| Conformance tests and specs to prove behavior | Playwright 3+ yrs, Mocha, Selenium (testing, not spec conformance) | ⚠️ Partial |
| Developer experience, CLI, docs | Not on `cv.md` | ❌ |
| Public repos, open source maintenance | GitHub profile exists, no OSS maintenance claim on `cv.md` | ❌ |
| Bonus: Supabase stack, dev CLIs, Rust DB/web contributions | None on `cv.md` | ❌ |

### Gaps and mitigation

**1. Rust is the hard blocker.**
The JD asks for strong fluency and shipped production Rust in the first bullet, and the whole job is writing Rust. `cv.md` has none. This is not a gap a cover letter or a weekend project closes before a screen. Do not claim Rust, and do not say she is learning it unless she tells me she is.

**2. Database engine internals.**
Work on MVCC, SQLite versus Postgres semantic differences, and engine bugs with minimal repros is a systems specialty. Her database work is application side (PostgreSQL, Redis, query and schema design). Honest but not enough for this.

**3. Developer platform and open source track record.**
The role is partly a public facing OSS and design partner role. `cv.md` shows product work and one hackathon placement, no maintained public project.

---

## C) Level and Strategy

**JD level:** Senior to founding engineer, no year count, heavy on Rust and database depth. **Hana's natural level:** senior on Node/TypeScript full-stack, mid on Go, none on Rust.

There is no honest way to sell this one. The strongest true angles are production debugging of third party APIs (the Privy signing fix), the outage recovery design of the indexer, and comfort reading someone else's codebase (she contributed to the Go indexer that predates her). Those are real, but they sit beside the core of the job, not on it. Downlevel is not the risk here, a Rust screen reject is.

---

## D) Comp and Demand

**Nothing stated in the JD.** The Ashby compensation block is empty and the posting does not display pay.

| Data point | Finding | Source |
|------------|---------|--------|
| Company | Over $1B raised including a $500M Series F, about 400 people across 60+ countries, born remote and open source first | Supabase posting |
| Benefits | Global hiring, ESOP for all, 100% employee health insurance (80% dependents), tech allowance, coworking allowance, yearly offsite, education allowance | Supabase posting |
| Pay for APAC | Not published. Supabase is generally known to pay in USD with location based adjustments, but no verified figure was pulled for this role. | Not found, do not assume a number |

The $3,000/month floor is not at risk of being tested because the pay is unstated, but a senior Rust role at a company of this size would very likely clear it. The blocker is fit, not money. `config/profile.yml` still has `compensation.target_range: null`.

**Demand:** Rust plus database engine skill is scarce and in demand, which also means Supabase can be strict on it.

---

## E) Personalization Plan

Not recommended to apply, so no CV rewrite is proposed. If Hana decides to apply anyway (for example after building real Rust work), the only honest changes would be:

| # | Section | Proposed change | Why |
|---|---------|-----------------|-----|
| 1 | Summary | Lead with backend systems and third party API reliability, drop the Web3 lead | Web3 is not what they are screening for |
| 2 | Nespay | Keep the Go indexer bullet and the Privy signing fix, shortened to the reliability angle | Closest proof of reading unfamiliar code and production debugging |
| 3 | Key Skills | Add Rust only if she has real Rust code to point to | Nothing may be added to `cv.md` that is not already true |

---

## F) Interview Plan

Stories that would carry any conversation, all from existing reports and `cv.md`:

| # | JD requirement | Story | Note |
|---|----------------|-------|------|
| 1 | Read unfamiliar code | Contributed to and operated the Go block indexer she did not start | Say Go is under 6 months, never overstate |
| 2 | Correctness under failure | TRON signing fix: `raw_sign` lacked the recovery byte, resolved with `ecRecover`, refuse to broadcast on mismatch | Strong correctness story, but chain specific |
| 3 | Concurrency and data integrity | Invoice-to-wallet assignment on amount-range locks, closing the find-then-lock race | Application level locking, not MVCC |
| 4 | Resilience | Indexer backward backfill, Redis dedup, cleanup jobs | Maps to running under tight resource limits only loosely |

**Red-flag questions to expect:** "Show us production Rust." "Where have you worked inside a database engine?" She has no honest answer to either today.

---

## G) Posting Legitimacy

**Assessment: High Confidence**

| Signal | Finding | Weight |
|--------|---------|--------|
| Page state | Ashby API 2026-12-12: listed, published 2026-12-10, apply URL present (browser render not done) | Positive |
| Tech specificity | Names Rust, Turso/SQLite, PostgREST, GoTrue, supabase-js, MVCC, conformance tests | Positive |
| Requirements realism | Demanding but coherent for a founding engineer on a Rust database product | Positive |
| Company | Large, well funded, public track record, real open source projects | Positive |
| Posting age | 2 days old | Positive |
| Salary transparency | Not stated | Neutral |
| Related postings | A matching "Product Manager, Spark" (Remote, Global) is open, consistent with a team being built | Positive |

---

## Recommendation

**2.4/5. Recommend against applying.**

Remote APAC from Indonesia passes the gate and the company is strong, but the role is a Rust and database engine job and `cv.md` has no Rust and no engine level database work. Applying would spend the recruiter's time and hers on a near certain screen out. If Hana ever builds and publishes real Rust work, revisit Spark roles then. Saved as a pass for now.

---

## Extracted Keywords

Rust · SQLite · Turso · Postgres compatibility · PostgREST · GoTrue · supabase-js · API compatibility · conformance tests · MVCC · transactions · database engine · multi-tenant · serverless · embedded · developer experience · CLI · open source · remote async · APAC
