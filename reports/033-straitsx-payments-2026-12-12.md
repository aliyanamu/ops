# Evaluation: StraitsX, Software Engineer, Payment Products

**Date:** 2026-12-12
**Archetype:** Payments / Fintech Engineer, hybrid with Web3 Full-Stack / Blockchain Backend
**Score:** 2.0/5
**URL:** https://job-boards.eu.greenhouse.io/straitsx/jobs/5028756101
**Legitimacy:** Proceed with Caution
**PDF:** pending
**Verification:** unconfirmed (WebFetch only, Playwright not available in this run). Page returned full JD with an Apply form present.

---

## A) Role Summary

| Field | Value |
|-------|-------|
| Archetype | Payments / Fintech Engineer, Web3 backend adjacent |
| Domain | Fiat and stablecoin payment flows |
| Function | Build and maintain backend services and APIs, support merchant integrations, troubleshoot production issues |
| Seniority | Mid (3+ yrs backend). Hana has 7.5 yrs, so she is above the bar. |
| Remote | **No.** Listed as Jakarta, Indonesia, on-site. No remote or hybrid wording on the page. |
| Team size | Not stated |
| Employment type | Not stated |
| Salary | Not stated |
| Visa / relocation | Not mentioned |

**TL;DR:** Strong domain fit (fiat plus stablecoin payments backend), but the role is tied to Jakarta with no remote option and no relocation support, so it fails the remote-only gate.

**Eligibility:** Fails the hard gate. Hana lives in Yogyakarta, and `modes/_profile.md` requires remote hiring from Indonesia or relocation with sponsorship. Moving within Indonesia to Jakarta is neither. No Japan tie, so no ranking nudge. Pay is unstated, so the $3,000/month floor cannot be checked and is not penalized.

---

## B) Match with CV

| JD requirement | CV evidence | Verdict |
|----------------|-------------|---------|
| 3+ yrs backend engineering | 7.5 yrs total, Node.js 6+, NestJS 3+ (`cv.md` Key Skills) | Exceeds |
| Ruby on Rails, Go, or similar backend language | NestJS/Node.js is her core backend. Go is real but shallow: contributed to and operated the Nespay multi-chain indexer. No Ruby on `cv.md`. | Partial. "Or similar" likely admits Node/TS, but the team may be Rails/Go. |
| Strong SQL, MySQL or PostgreSQL | MySQL, PostgreSQL listed; PostgreSQL kept lean by indexer cleanup jobs | Match |
| REST APIs and microservices | REST APIs, webhooks, worker/queue design; hand-written Privy REST client in NestJS | Match |
| CI/CD and Git | GitHub Actions on EC2, deploy time 15 to 8 minutes via parallel jobs | Match |
| English communication | English Professional, IELTS 7.5 | Match |
| NTH: payments or fintech | Nespay B2B crypto-to-fiat platform: invoices, wallet transactions, KYC (Sumsub, Kredibel) | Strong |
| NTH: crypto, stablecoin, blockchain | EVM and TRON transaction paths, wallet infrastructure, on/off-ramp, EDU Chain hackathon DeFi 3rd place | Strong |
| NTH: Agile | Not stated on `cv.md` | Not evidenced |
| NTH: React, TypeScript, JavaScript | React.js, Next.js, TypeScript core | Match |
| NTH: AI coding assistants | Not claimed on `cv.md` as a skill line. Her AI Trainer role at DataAnnotation involves grading coding-agent trajectories. | Adjacent only |

### Gaps

1. **Location, the blocker.** On-site Jakarta from Yogyakarta. Not a fit gap, a policy gap.
2. **Ruby/Go primary stack.** Her Go is shallow and there is no Ruby. The JD says "or a similar backend programming language", so this is soft, but ask before assuming.

---

## C) Level and Strategy

The JD asks for 3+ yrs and Hana has 7.5, so she would sit at the top of the band and could reasonably aim above a plain "Software Engineer" level if the company has senior tiers. Nothing on the page says whether there is one. Lead with the Nespay payments scope: invoice-to-wallet assignment under locks, multi-phase consolidation, KYC integrations, and the Privy signing fix. Her title on `cv.md` is "Mid-level Software Developer", which matches the posted level without any stretch.

This is moot unless the location question changes. If StraitsX would confirm a remote arrangement from Yogyakarta in writing, the role would be worth a re-score.

---

## D) Comp and Demand

Salary is not stated, so the $3,000/month floor cannot be tested. Per policy, unstated pay is not penalized. I did not run a market search for this report, so I have no verified figure for Jakarta payments engineers at this company. Do not assume one. If this ever moves forward, ask for the band early.

---

## E) Personalization Plan

Not worth doing while the role fails the location gate. If it is revived with a remote arrangement:

| # | Section | Change |
|---|---------|--------|
| 1 | Summary | Lead with B2B payments and crypto-to-fiat on/off-ramp |
| 2 | Nespay bullets | Put invoice assignment, consolidation, and KYC first, chain internals second |
| 3 | Key Skills | Put SQL, REST, webhooks, and CI/CD ahead of the Web3 line |

---

## F) Interview Plan

Only if revived. Likely stories, all from `cv.md`:

| JD requirement | Story |
|----------------|-------|
| Payment flows and merchant integrations | Nespay invoice-to-wallet assignment and consolidation |
| Production troubleshooting | TRON SIGERROR traced to `raw_sign` missing the recovery byte |
| Backend services and APIs | Hand-written Privy REST client in NestJS |
| System availability | Go indexer with forward and backward scanning, Redis dedup, outage backfill |

---

## G) Posting Legitimacy

**Assessment: Proceed with Caution** (limited evidence, not a negative signal)

| Signal | Finding | Weight |
|--------|---------|--------|
| Page state | WebFetch returned full JD with an application form. Not confirmed with Playwright. | Neutral |
| Tech specificity | Names Ruby on Rails, Go, SQL, REST, microservices, fiat and stablecoin flows | Positive |
| Requirements realism | 3+ yrs for a mid backend role, consistent with the title | Positive |
| Salary transparency | Not stated | Neutral |
| Posting age | Not shown | Neutral |
| Verification depth | I did not check company funding, news, or other open roles in this pass | Unknown |

Nothing here looks fake, but the check is shallow, hence the cautious tier rather than High Confidence.

---

## Recommendation

**2.0/5, do not apply.** The domain fit is genuinely good, but the role is on-site in Jakarta with no remote option and no relocation support, which fails the remote-only requirement. Below 4.0, so skip. Revisit only if the company confirms remote work from Indonesia.

---

## Extracted Keywords

backend engineering · Ruby on Rails · Go · SQL · MySQL · PostgreSQL · REST APIs · microservices · CI/CD · Git · fiat payments · stablecoin · merchant integrations · production troubleshooting · fintech · blockchain · React · TypeScript · AI coding assistants
