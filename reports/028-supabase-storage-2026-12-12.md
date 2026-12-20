# Evaluation: Supabase, Storage Platform Engineer

**Date:** 2026-12-12
**Archetype:** None of the three (Web3 Full-Stack, Full-Stack SWE, Payments/Fintech). This is a systems and storage infrastructure role.
**Score:** 1.6/5
**URL:** https://jobs.ashbyhq.com/supabase/463d8cd7-3092-44eb-b80e-8d21008e569e
**Legitimacy:** High Confidence
**PDF:** pending
**Verification:** unconfirmed (no Playwright in this run). Ashby public posting API shows the job listed (`isListed: true`, published 2026-11-19); the page itself is JS-rendered and WebFetch could not read it.

---

## A) Role Summary

| Field | Value |
|-------|-------|
| Archetype | Storage / systems infrastructure (no fit with target archetypes) |
| Domain | Postgres development platform, NVMe-over-Fabrics storage underneath Supabase Postgres |
| Function | Build and operate, foundational senior owner of storage |
| Seniority | Senior, 7+ yrs including significant time building and operating storage systems in production |
| Remote | "Remote, Global", fully remote, async, hires in 60+ countries |
| Team | Storage Platform team (Engineering); works with Compute, Branching, Postgres, Multicloud |
| Employment type | Full-time |
| Salary | Not stated (compensation display is off on the posting) |

**TL;DR:** Supabase wants a senior engineer to lead architecture of an NVMe-oF software-defined block storage layer (SPDK or adopt existing), CSI drivers, Linux I/O path tuning, and replication/erasure coding, with on-call.

**Eligibility:** Passes the hard gate. Global remote, no visa needed from Indonesia. Pay is unstated, so the $3,000/month floor does not penalize it. No Japan tie. The gate is not the problem here, the skills are.

---

## B) Match with CV

| JD requirement | CV evidence | Verdict |
|----------------|-------------|---------|
| 7+ yrs engineering, significant time building and operating storage systems in production | 7.5 yrs total, but none on storage systems | ❌ Years match, domain does not |
| Built or operated distributed/software-defined block storage (Ceph RBD, Portworx, etc.) | Nothing in `cv.md` | ❌ |
| NVMe/TCP or NVMe-oF hands-on | Nothing | ❌ |
| Linux storage internals (block layer, io_uring, O_DIRECT, fsync, device-mapper) | Nothing | ❌ |
| Systems code in Go plus C, C++, or Rust | Contributed to and operated a Go block indexer at Nespay; under 6 months of Go; no C, C++, or Rust. That indexer scans blockchain blocks, it is unrelated to storage systems | ⚠️ Weak, only tangential |
| Rigorous performance measurement (fio, pgbench, eBPF, perf) | Nothing | ❌ |
| Durability tradeoffs (replication, erasure coding) | Nothing | ❌ |
| Led technical direction on a complex system | Developed core application architecture at Nespay | ⚠️ Different kind of system |
| Kubernetes controllers or CSI drivers | Nothing (Docker, Ansible, GitHub Actions on EC2 only) | ❌ |
| On call for large production systems | Operated production systems at Nespay; no on-call scale stated in `cv.md` | ⚠️ |
| Async, globally distributed team communication | ION fully remote across 5 yrs; IELTS 7.5 | ✅ |
| *NTH:* Postgres internals | PostgreSQL used as a database (kept lean via pruning jobs), not internals | ❌ |

### Gaps

Almost every must-have is absent: NVMe-oF, Linux storage internals, Ceph-class block storage, CSI/Kubernetes controllers, C/C++/Rust, fio/eBPF performance work. This is a deep systems role and the posting says so ("senior engineer driving storage", "foundational, high-ownership"). These are not gaps that a framing change or a side project closes. Hana's strengths (Node/TS full-stack, Web3 payments, B2B fintech) do not map onto any listed requirement.

---

## C) Level and Strategy

The level is senior-plus: the person would set technical direction for storage at Supabase and grow the team. Hana's seniority is real on the full-stack axis, but the role is judged on storage depth, not years. There is no honest way to sell this one. An application would not clear the screen, and padding it would waste the recruiter's time, which the project rules say to avoid.

---

## D) Comp and Demand

Nothing stated in the posting. Supabase raised over $1B total including a $500M Series F (per the posting itself), so pay is likely strong, but the role profile (rare storage specialists) means it is priced for people Hana is not a match for. No comp research was needed to reach the decision.

---

## E) Personalization Plan

Not produced. Applying is not recommended, so no CV or LinkedIn changes are proposed for this role.

---

## F) Interview Plan

Not produced. No story in the existing bank answers storage-systems questions. The closest, the Go multi-chain indexer with Redis dedup and backfill, would not survive a first question about block layer behavior or fsync semantics.

---

## G) Posting Legitimacy

**Assessment: High Confidence**

| Signal | Finding | Weight |
|--------|---------|--------|
| Listing state | Ashby posting API: `isListed: true`, workplaceType Remote, apply URL present | Positive |
| Posting age | Published 2026-11-19, 23 days old on 2026-12-12 | Neutral |
| Specificity | Names SPDK, NVMe/TCP, CSI drivers, io_uring, fio, pgbench, eBPF, OrioleDB. Responsibilities are concrete and internally consistent | Positive |
| Requirements realism | Heavy but coherent for a senior storage owner; no contradictions | Positive |
| Company | Supabase, ~400 people, over $1B raised, 80 open roles on its Ashby board | Positive |
| Salary transparency | Not shown | Neutral |
| Reposting | Added to scan history 2026-12-11 as new | Neutral |

---

## Recommendation

**1.6/5. Do not apply.** The location gate passes, but the role needs deep storage and Linux systems experience that `cv.md` does not contain. Below the 4.0 threshold by a wide margin. If Hana wants Supabase, look at their application-layer or Japan/APAC roles instead (for example the APAC-tagged Software Engineer roles already in the scan history), not this one.

---

## Extracted Keywords

NVMe-oF · NVMe/TCP · SPDK · software-defined storage · block storage · Ceph · CSI driver · Kubernetes controllers · Postgres I/O · WAL · fsync · io_uring · O_DIRECT · erasure coding · replication · QoS · copy-on-write · snapshots · fio · pgbench · eBPF · Go · Rust · C · on-call · multi-cloud · bare metal
