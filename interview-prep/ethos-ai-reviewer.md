# Ethos — Software Engineer / AI Reviewer ($150/hr) — Chat Cheat Sheet

**Role in one line:** review engineering *documents* and judge whether their content and structure look real, i.e. what a working engineer would genuinely produce and read day to day. Contract, remote, flexible hours, ASAP. Client is a foundational AI lab; Ethos is the expert network in the middle (McKinsey/SoftBank/DeepMind team).

**What they're buying:** a practitioner's judgment on realism, plus clear writing. Not a writer. Lead with "I'm a working senior engineer who has also done rubric-based review for LLM training."

---

## 30-second opener (say, don't read)
- 7+ years engineering (Nov 2018 to Jul 2026), backend and full-stack.
- Last role: web3 payments platform at Nespay. Backend of the payments platform (NestJS/TypeScript) plus a Go block indexer. Before that, 5 years fully remote as a Productivity Engineer at ION.
- I've also done paid LLM-training review work on DataAnnotation.tech: rating model responses and flagging behavioral issues against a rubric, plus an agentic-coding qualification. So I already do exactly the kind of judgment this role needs, just on code and transcripts instead of documents.

## Why I'm a real fit for *document* realism (honest framing)
- I don't have a formal docs-writing practice at work, and I won't pretend to. My writing evidence is real artifacts: PR descriptions and commit messages, code review, and the design/plan docs I keep in my own AI-assisted workflow.
- Every day I read and review engineering artifacts and can tell when one is off: missing tradeoffs, no failure or rollback path, happy-path only, invented metrics with no baseline, wrong level of detail, generic names where a real repo would be specific.
- I already critique AI-generated docs for a living reason: my biggest reason for rejecting model output is that it states things it doesn't actually know, confidently. Catching that is the whole job here.

---

## Deep-dive #1 — Privy REST integration + a production signing bug (strongest story)
**Context:** Nespay signs blockchain transactions through a wallet provider. We moved from Xellar to Privy. The CTO made the call; **I ran the implementation** (not "owned", not "chose the vendor").

**Why Xellar failed (I lived it):** wallet creation was slow and errored intermittently, which is severe because an invoice isn't payable until its wallet exists, and Xellar had no TRON coverage. Privy fixed both.

**How it was actually built:** a hand-written NestJS/axios **REST client** against `api.privy.io` (not the SDK). Auth is Basic + app-id header + optional request signatures (ECDSA P-256 on a YubiKey over canonicalized payloads).

**The hard bug (best single achievement):** Privy's `raw_sign` returns a signature *without* the recovery byte that TRON requires. That threw a production SIGERROR. I fixed it by correcting transaction-hash normalization and resolving the recovery ID myself (try `1b`/`1c`, `ecRecover` against the sender, refuse to broadcast on mismatch). TRON path: TronWeb builds the tx, Privy signs the hash only, we assemble and broadcast with RPC failover.

**How this maps to the role:** I can tell you exactly what a *credible* migration doc or incident writeup for this looks like, section by section, because I did the work. A fake one would skip the recovery-byte detail, hand-wave the failure mode, or claim clean SDK usage.

## Deep-dive #2 — Nespay block indexer (proudest, credited honestly)
**Credit first:** a previous developer wrote v1. **I took it over, extended it, and operate it in production.** I say that plainly if asked. Never "built from scratch."

**What it is:** a lean Go relay service. Forward indexer scans new blocks in real time; backward indexer backfills gaps (configurable range, can re-scan >7 days to recover from an outage); periodic cleanup prunes data older than ~3 days so Postgres doesn't bloat; Redis dedup so each transaction reports once. It notifies the NestJS backend when an invoice is paid. It is **not** a settlement authority and doesn't decide finality.

**The merit to lead with:** does one job well, doesn't hoard data, recovers from outages via configurable backfill.

**How this maps to the role:** I know what a real design doc for a relay service contains (the dedup rationale, the backfill window, the retention tradeoff) versus a plausible-looking fake that omits the "why 3 days" and the reorg/overlap handling.

## Backup hard number
- Cut deploy time from ~15 to ~8 minutes by splitting the GitHub Actions pipeline into parallel jobs ordered by priority. Also set up the AWS auth and the pipelines. (Defensible, real.)

---

## "What makes a doc read fake?" — have 4 ready
1. **No tradeoffs / no rejected alternatives.** Real design docs argue with themselves.
2. **No failure or rollback path.** Happy-path only is a tell.
3. **Metrics with no baseline or method.** "10x faster" with nothing to compare against.
4. **Wrong altitude + generic naming.** Too much prose where a table/diagram belongs, or `service.ts`/`doSomething()` where a real repo is specific.

## Logistics to confirm out loud
- Remote ✓ · Flexible/part-time ✓ (I freelance, I control my hours) · ASAP ✓ · $150/hr contract ✓
- Experience bar: 7+ years, clears the 2yr/3yr requirement easily.

## Guardrails (don't slip)
- No team headcounts, no "reports to CTO", no invented outcomes.
- Don't over-share DataAnnotation internals (task mechanics, model codenames, secrets). "Rubric-based review for LLM training" is enough.
- Go is <6 months on one service: "contributed to and operate", not "built in Go" as a headline skill.
