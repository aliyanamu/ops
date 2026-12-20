# Research Volunteer Track and Own Project

_Started: 2026-12-15. Second pivot, same day: from an Indonesian career-changer study (H2, domain specialty and staying in tech) to this. Living doc. Side track: the active career direction stays Japan (see japan-pivot.md)._

## The goal in one line

Test one falsifiable claim about where AI coding agents fail, by extending existing published methods and data into a domain their own authors admit they haven't covered. The study is also the evidence on the research-volunteer CV (`cv-research.html`).

## What came before

Two earlier directions were scoped and dropped on 2026-12-15: an app that recommends which AI-era role a developer should move toward, and a study of Indonesian bootcamp career changers (H2). Neither was wrong, but this question is more falsifiable and reuses validated instruments instead of building new ones from nothing. If this doesn't pan out, H2 is a reasonable fallback to return to.

## Source papers (read 2026-12-15)

1. Ehsani et al., "Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub." arXiv:2601.15195. Gives a 4-level, 11-category rejection taxonomy (inter-rater κ=0.91 after refinement) applied to 562 analyzable rejected PRs sampled from "AIDev-pop," the high-star subset of the AIDev dataset.
2. Li, Zhang, Hassan, "The Rise of AI Teammates in Software Engineering (SE 3.0)." arXiv:2507.15003. The actual AIDev dataset paper. Dataset: https://github.com/SAILResearch/AI_Teammates_in_SE3 (CSV tables: `pull_request`, `repository`, `user`, `pr_timeline`, `pr_reviews`, `pr_comments`, `pr_commits`, `pr_commit_details`, `related_issue`, `issue`). States its own analysis "is skewed toward high-star repos and may not reflect emerging or specialized domains" (per a secondhand summary of its later sections, not yet verified verbatim — see This Week). Also describes "dynamic benchmarking using live data from active repositories" as future work, not something built.

Both were read via an agent fetch on 2026-12-15. Everything through Paper 1 in full and Paper 2 through section 4.1 was read verbatim; Paper 2's sections 4.2 onward (including its stated limitations and the "dynamic benchmarking" framing) came through a model-generated summary of the fetch, not verbatim text. Re-read those sections directly before citing them anywhere public.

## The hypothesis

**Among agent-authored pull requests to Solidity/smart-contract repositories, a higher share fail for Code-level reasons (Incorrect Implementation, Incomplete Implementation) than in the general population Paper 1 measured, where Code-level failures were about 6% of all rejected PRs (34 of 562). Reentrancy, overflow and gas-handling bugs are subtle and harder to catch from a diff than typical application-code bugs.**

### What would count as the hypothesis being wrong

Write this down before pulling any data: if the Code-level failure share in Solidity repos lands within about 5 points of Paper 1's overall 6%, or lower, the hypothesis is not supported. Say so in the write-up.

### Reused instruments, not rebuilt from scratch

**Agent detection** — Paper 2's exact GitHub search queries, reused as-is:
- OpenAI Codex: `is:pr head:codex/`
- Devin: `is:pr author:devin-ai-integration[bot]`
- GitHub Copilot: `is:pr head:copilot/` (also verify the user login is literally "copilot")
- Cursor: `is:pr head:cursor/`
- Claude Code: `is:pr "Co-Authored-By: Claude"`

**Failure taxonomy** — Paper 1's 11 categories under 4 levels (Reviewer level: Abandoned/Not Reviewed; Pull Request level: Duplicate PR, Unwanted Feature, Non-Functional PR, Wrong Task Description, Wrong Branch; Code level: CI/Test Failure, Incorrect Implementation, Incomplete Implementation; Agentic level: Misalignment, License Issues). Apply these categories as published, for comparability. Only add a new one if the data clearly doesn't fit, and say so explicitly if you do.

### What's missing and has to be built

- **A domain filter.** Neither paper's schema has a topics or domain field, only `repository.language`. Build the filter as `repository.language == "Solidity"`, then manually check each candidate repo's name and README to confirm it's actually smart-contract-focused. This filter will have false positives (unrelated Solidity tooling) and false negatives (a Web3 app mostly written in TypeScript with a small contracts folder). Report its precision on your own sample.
- **A second coder.** Paper 1's own first-round agreement was only κ=0.55 before the two authors refined the categories together. A solo labeler cannot report an agreement number. Recruit one person from the dev network to co-label a sample before labeling the rest.

## Design

1. Pull Solidity-repo PRs from the AIDev dataset, or fresh GitHub API calls using the same search queries with `language:Solidity` added.
2. Manually verify each candidate repo is smart-contract-focused; drop false positives; report the drop rate.
3. For rejected/closed-unmerged PRs, apply Paper 1's taxonomy. Co-label 10 to 15 PRs with a second coder first; compute Cohen's kappa; label the rest solo only if agreement is reasonable (roughly 0.6 or better), otherwise keep both coders on the full set.
4. Compare the Code-level failure share in this sample against Paper 1's reported 6% (34/562).

## Known limits (state them in the write-up)

- The Solidity-language filter is an imperfect proxy for "smart-contract repo" in both directions. State its measured precision.
- Sample size will likely be small. Smart-contract repos with enough stars and an agent-authored rejected PR may be a short list. Report raw counts, not a claim of statistical significance.
- Paper 2's later sections (its own stated limitations, the "dynamic benchmarking" framing, whether the dataset is actively maintained) were read only through a model-generated summary in this pass. Re-read directly before citing.
- The link to Paper 1's replication package (an anonymized MSR'26 review host) is unverified. Confirm it resolves before relying on its exact codebook document instead of the table reproduced above.
- No consent issue: this uses public GitHub PR and repo data, the same as the original papers. No user data, no data from the DataAnnotation platform.

## Budget

- Time: about 5 hours a week.
- Money: $0. GitHub's free, authenticated API tier is enough at this scope (no GH Archive or BigQuery needed, since the original papers themselves used plain GitHub search queries, not a firehose).
- Where it lives: a separate public repo, not inside career-ops.

## Sprint

| Week | Do |
|------|----|
| 1 | Re-read Paper 2's sections 4.2 onward directly, not from a summary. Confirm whether the AIDev GitHub repo is still actively updated and how to pull a fresh snapshot. Confirm the Paper 1 replication-package link resolves. Set up API access and pull the raw Solidity-language candidate list. |
| 2 | Manually verify candidate repos; drop false positives; compute and report the filter's precision. |
| 3 | Pull rejected/closed-unmerged PRs for the verified repo list. Recruit the second coder from the dev network. |
| 4 | Co-label a 10 to 15 PR sample with the second coder using Paper 1's taxonomy; compute Cohen's kappa. |
| 5 | Label the remaining PRs (solo if agreement held, both coders if not). |
| 6 | Count the failure-category distribution; compare against Paper 1's reported 6% Code-level share; check against the "wrong if" rule. |
| 7 | Decide whether a periodic re-pull (a small scheduled job rerunning the same queries monthly) is worth maintaining as a living tracker, given what was found. Build it only if yes. |
| 8 | Write a short findings note: result, filter precision, agreement score, limits. Publish. |

## CV lines to add, only when true (use real numbers)

- Extended a published taxonomy of AI-agent pull-request failures to a specific domain (smart-contract repos), with inter-rater agreement reported (link). (after week 6)
- Built a scheduled job that reapplies published GitHub search queries to track agent PR outcomes in a specific code domain over time (link). (after week 7, only if built)
- Wrote a findings note on where AI coding agents fail in smart-contract code (link). (after week 8)

Do not add any of these before the thing is true. One honest line with a link beats three claims without one.

## This week

- [ ] Re-read Paper 2's sections 4.2 onward directly, not from a summary
- [ ] Confirm whether the AIDev GitHub repo is actively updated and how to pull a fresh snapshot
- [ ] Confirm the Paper 1 replication-package link resolves
- [ ] Set up a GitHub API token and test the five search queries with `language:Solidity` added
- [ ] Ask one person from the dev network to be the second coder
- [ ] Fix a weekly time slot
