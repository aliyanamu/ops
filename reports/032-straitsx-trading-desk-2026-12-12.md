# Evaluation: StraitsX, Software Engineer, Trading Desk

**Date:** 2026-12-12
**Archetype:** Payments / Fintech Engineer (secondary: Web3 Full-Stack / Blockchain Backend)
**Score:** 3.0/5
**URL:** https://job-boards.eu.greenhouse.io/straitsx/jobs/5057910101
**Legitimacy:** High Confidence
**PDF:** pending
**Verification:** unconfirmed (Playwright not available in this run). Checked via HTTP fetch of the board page and the Greenhouse job API on 2026-12-12: HTTP 200, full JD present, application form served, first published 2026-12-04.

---

## A) Role Summary

| Field | Value |
|-------|-------|
| Archetype | Payments / Fintech Engineer, with Web3 backend overlap |
| Domain | Trading desk systems for a stablecoin issuer (swap, FX, OTC; XSGD and XUSD) |
| Function | Build and run backend services: pricing, liquidity, execution, reconciliation, internal tools |
| Seniority | 1+ yrs (2+ yrs for SE1). Below Hana's level, but the seniority policy accepts 3+ yrs roles and this one sits under that line |
| Location | Board lists "Jakarta, Jakarta, Indonesia". The JD body says "join our Trading Desk team in Singapore". |
| Remote | Not stated anywhere in the JD or the application form. Treat as office-based. |
| Team size | Not stated |
| Employment type | Not stated |
| Salary | Not stated. The form asks for current and expected salary. |

**TL;DR:** A backend role on StraitsX's trading desk, owning liquidity provider and exchange integrations, pricing logic, spreads, limits, and reconciliation. The domain overlaps with Hana's payments work, but the posting asks for FX and trading market knowledge she has not shown, and it is not advertised as remote.

**Eligibility (hard gate):** This is the weak point. Hana lives in Yogyakarta and her requirement is remote from Indonesia, or relocation with visa sponsorship. The posting is pinned to Jakarta with no remote language, and the body text mentions a Singapore team. Jakarta is a domestic move, so no visa is involved, but it would still be an on-site job in another city, which fails the remote-only rule as written. A Singapore base would need sponsorship, and none is mentioned. Verdict: likely fails the gate unless StraitsX confirms remote work from Yogyakarta, which would need to be asked before anything else. No Japan tie, so no ranking boost.

---

## B) Match with CV

| JD requirement | CV evidence | Verdict |
|----------------|-------------|---------|
| 1+ yrs production backend (2+ for SE1) | 7.5 yrs, Nov 2018 onward | Exceeds |
| Backend language: Rails, JS/TS, or Go | TypeScript, Node.js, NestJS (core); Go on the Nespay indexer | Strong (TS) |
| Relational DBs, SQL writing and optimizing | PostgreSQL, MySQL; "SQL/NoSQL 5+" yrs | Match |
| Payment systems: cross-border flows, settlement, reconciliation | B2B crypto-to-fiat on/off-ramp at Nespay; invoice-to-wallet assignment; multi-phase consolidation into treasury and fee wallets; KYC integrations (Sumsub, Kredibel) | Good adjacent. CV does not mention fiat settlement or reconciliation by name. |
| FX and crypto swaps: rates, spreads, liquidity, slippage | Nothing on cv.md | Gap |
| Global market mechanics: order types, volatility, trading hours | Nothing on cv.md | Gap |
| Design patterns, CI/CD, automated testing | GitHub Actions CI/CD, deploy 15 to 8 min; Playwright 3+ yrs, Mocha; peer code reviews | Match |
| English communication | Professional, IELTS 7.5 (past score, certificate expired) | Match |
| Nice: hands-on trading on crypto or FX exchanges | Not on cv.md. Ask Hana before claiming anything. | Unknown |
| Nice: exchange or liquidity provider APIs (REST, WebSocket, FIX) | Hand-written REST client for Privy's wallet API, RPC services. Those are wallet and RPC providers, not exchange or liquidity APIs. No WebSocket or FIX on cv.md. | Partial at best |
| Nice: Fintech, Web3, or trading firm background | Nespay (fintech and Web3) | Match |
| Nice: stablecoins and fiat-to-crypto on/off-ramp | Crypto-to-fiat on/off-ramp at Nespay | Match on on/off-ramp. Stablecoins are not named on cv.md. |

### Gaps and mitigation

**1. Trading and FX domain knowledge (the core of the role).**
The posting leans hard on rates, spreads, slippage, order types, and market hours. None of that is on cv.md. This is a domain gap and not a language gap, so it is the main reason the score sits where it does. Mitigation is honest framing only: the payments plumbing (settlement-style flows, locks against races, reconciling on-chain data with the backend) is real. Do not claim trading or market-making experience.

**2. Exchange and liquidity provider integrations.**
The closest CV evidence is the Privy REST client and the provider failover on the RPC layer. The failure-handling shape is similar (idempotency keys, error unwrapping, failover), but the vendors differ and there is no real-time rate feed work on the CV.

**3. Open question for Hana.** The application form asks about personal trading and exchange API experience. If Hana has real experience here that is not on cv.md, it would change the match. I will not assume it.

---

## C) Level and Strategy

**JD level:** Entry to junior-mid (1+ yrs, or 2+ for SE1). Hana's 7.5 yrs is well above it. Previous StraitsX roles (Treasury, Card Issuing, Engineering Excellence) were also evaluated in July, and the Treasury role was posted at similar levels. Expect a title and pay band set for a junior to mid engineer.

**Strategy if she pursued it:**
- Lead with the payments flow work: invoice-to-wallet assignment on amount-range locks, threshold-based multi-phase consolidation, and the Go indexer with Redis dedup so each transaction reports once. These map to "monitor, debug, troubleshoot trading and settlement flows" and "automated alerting and reconciliation".
- Lead with the Privy TRON signing debug as a production-reasoning story.
- Be plain that FX and trading markets are new domain ground.
- First message to the recruiter should settle location: ask whether remote work from Yogyakarta is possible. If the answer is no, stop there.

**Level risk:** An SE1 or SE2 offer at a junior band would be below the pay floor possibly, and below her seniority. Ask for the band early.

---

## D) Comp and Demand

**Nothing stated in the JD.** The form requests current and expected salary in a free currency field, so StraitsX likely sets pay by candidate and local market.

| Data point | Finding | Source |
|------------|---------|--------|
| StraitsX Jakarta pay | No public figure | Not found |
| Prior StraitsX Jakarta report | Estimated Rp 28,000,000 to 40,000,000/mo for the Treasury role, from Glassdoor and Masoem data | reports/018-straitsx-treasury-2026-07-13.md and its listed sources |

**Against the pay floor:** the floor is $3,000/month (or about $19/hr). Per the policy, only a stated rate below that counts as lowball, and none is stated here, so pay is not penalized. As a rough sanity check only, Rp 28,000,000 to 40,000,000 per month is in the neighbourhood of the floor depending on the exchange rate, so a Jakarta-local band could land at or under it. Ask for the band before spending effort.

**Demand:** Stablecoin and payments teams in SEA keep hiring, and StraitsX has several engineering roles open at once (Treasury, Payment Products, this one), which fits a growing team. No further comp data was gathered in this run.

---

## E) Personalization Plan

### CV, top 5

| # | Section | Current state | Proposed change | Why |
|---|---------|---------------|-----------------|-----|
| 1 | Summary | "B2B payment systems (Web 2.5)", on/off-ramp focus | Lead with crypto-to-fiat on/off-ramp and payment flow reliability | Closest to the JD's settlement and reconciliation language |
| 2 | Nespay bullets | Heavy on Privy and TRON signing detail | Promote invoice-to-wallet locking, consolidation, and the Go indexer with Redis dedup above the signing detail | These read as flow integrity and reconciliation, which the role wants |
| 3 | Nespay bullets | Provider failover mentioned inside the transaction paths bullet | Surface the RPC failover and idempotency keys as integration reliability | Maps to "failure scenarios" for provider integrations |
| 4 | Key Skills | Web3 line is wide | Keep Go, PostgreSQL, Redis, CI/CD near the top; keep the Web3 line short | Matches the stated stack |
| 5 | Domain claims | No FX or trading content | Add nothing unless Hana confirms real experience | Not on cv.md, so it cannot go in |

### LinkedIn, top 5

1. Headline: name payments and on/off-ramp work next to TypeScript.
2. About: open with the Nespay flow work, keep it factual.
3. Feature the Go indexer contribution as it is (under 6 months, contributed and operated).
4. List PostgreSQL and Redis as skills.
5. Note availability from Indonesia, but only after the location question is answered.

---

## F) Interview Plan

| # | JD requirement | STAR+R story | S | T | A | R | Reflection |
|---|----------------|--------------|---|---|---|---|------------|
| 1 | Settlement and reconciliation | Multi-phase consolidation | Merchant wallets collected funds that had to reach treasury and fee wallets | Move funds in stages without losing track | Built threshold-based consolidation through transit wallets | Funds routed to treasury and fee wallets automatically | Staged flows are easier to reason about and audit than one big sweep. |
| 2 | Race conditions in money flows | Invoice-to-wallet assignment | Concurrent invoices could take the same wallet | Close the find-then-lock race | Assigned wallets on amount-range locks | Race closed | Make the choice and the lock one operation. |
| 3 | Debug trading and settlement flows | TRON signing failure | Production signing failed with SIGERROR | Find why signatures were rejected | Traced Privy's `raw_sign` missing the recovery byte, fixed hash normalisation, resolved recovery ID with `ecRecover`, refused to broadcast on mismatch | Signing fixed | A loud failure beats a silent money bug. |
| 4 | Alerting and data integrity | Go block indexer | Backend needed on-chain payment data reliably | Keep relay accurate through outages | Operated forward and backward indexers, cleanup jobs, Redis dedup | Each transaction reported once | Design backfill in from the start. |
| 5 | Provider integrations and failure scenarios | Privy REST client | Wallet provider needed tight failure visibility | Integrate lifecycle, policies, signing | Hand-written NestJS client with idempotency keys and error unwrapping; RPC layer with provider failover | Debuggable provider failures | Raw API control paid back on the first incident. |
| 6 | CI/CD and testing | Nespay pipeline | Slow deploys | Speed up delivery | Split pipeline into parallel jobs ordered by priority | Deploy 15 to 8 min | Pipeline speed shapes how often a team ships. |

**Red-flag questions to prepare:**
- "Have you traded FX or crypto, and how do you think about spread and slippage?" Answer from real experience only. If none, say the domain is new and describe the adjacent flow work.
- "Where do you want to work from?" Settle this first. Remote from Yogyakarta is her requirement.
- "Expected salary?" The form asks. Hana's floor is $3,000/month, or about $19/hr.
- "Why leave Nespay?" The role ends Jul 2026, freelancing since.

**Story bank:** stories 1, 2 and 5 overlap with earlier StraitsX and Hupo reports. No new stories.

---

## G) Posting Legitimacy

**Assessment: High Confidence**

| Signal | Finding | Weight |
|--------|---------|--------|
| Page state | HTTP 200 on the board page and Greenhouse API, full JD, working application form | Positive |
| Posting age | First published 2026-12-04 (8 days old), picked up by our scan on 2026-12-11 | Positive |
| Tech and role specificity | Names swap, FX, OTC, XSGD, XUSD, liquidity providers, FIX/WebSocket, reconciliation. Responsibilities are specific. | Positive |
| Requirements realism | 1+ yrs (2+ for SE1) with a coherent trading and payments skill set | Positive |
| Company | StraitsX is an established MAS-licensed stablecoin issuer, per the earlier July report (018) | Positive |
| Hiring breadth | Other StraitsX engineering roles seen in scan history (Treasury, Card Issuing, Engineering Excellence, Payment Products) | Neutral |
| Salary transparency | Not stated; the form collects it instead | Neutral |
| Location consistency | Board says Jakarta, body text says Singapore team | Neutral, but worth clarifying |

**Context notes:** Nothing suggests a ghost job. The location mismatch looks like a template carried over from a Singapore posting.

---

## Recommendation

**Score 3.0/5. Recommend against applying as it stands.** It is below the 4.0 threshold for two reasons. First, the posting reads as office-based in Jakarta (with a Singapore team reference), which fails the remote-from-Indonesia requirement unless StraitsX confirms remote from Yogyakarta. Second, the role is built around FX and trading market knowledge that is not on cv.md. Pay is unstated, so it does not affect the score.

Only reconsider if both are settled in Hana's favor: the recruiter confirms remote work from Indonesia (or sponsored relocation), and Hana has real FX or exchange API experience that is not yet on her CV.
