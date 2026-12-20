# Elvoro: Python AI Creative Engineer (Social Media)

- Apply: https://elvoro.dover.com/apply/Elvoro/af2d7761-12b5-4eae-9471-ef3958365dae
- Source: We Work Remotely (not saved in jobs.json, by choice, 2026-12-04)
- Contract (project-based, "planned" full-time), remote worldwide, pay "to be agreed"
- Rough fit before build: 2.5-3.0/5. Posting liveness NOT verified.

## Gaps (JD vs cv.md)
| JD asks | cv.md has | Close with |
|---|---|---|
| Advanced Python | none | Python project, typed, tested |
| FFmpeg / MoviePy / Pillow | none | video + image pipeline |
| Google Cloud Storage | AWS only | GCS upload/signed URLs |
| OAuth 2.0 social APIs (Instagram etc.) | Privy REST client (other domain) | one real social publish flow |
| Gen-AI APIs (Anthropic, Runway) | none in prod | brief to script to visuals |
| Perf data loop, creative taste | none | analytics pull + hook iteration |
| GitHub Actions, SQL, React | yes | reuse |

## To-do
- [ ] 0. Verify posting is live (Playwright) and check pay/terms with Elvoro if possible
- [ ] 1. Python ramp: venv/uv, typing, async, httpx, pytest, ruff
- [ ] 2. FFmpeg + MoviePy + Pillow: 9:16 short with captions, music bed, cuts; carousel + static post renderers
- [ ] 3. GCS: bucket, service account, upload, signed URLs, lifecycle rule
- [ ] 4. OAuth 2.0 flow (YouTube Data API upload first; Instagram Graph only if a Business account is available)
- [ ] 5. Claude API: brief -> hook options -> script -> shot list; image/video model call behind an interface
- [ ] 6. Pipeline: brief in, N variants out, review step, scheduled post, SQLite log of cost per approved post + failures
- [ ] 7. GitHub Actions: lint + tests + scheduled run
- [ ] 8. Analytics loop: pull views/retention, feed back into hook prompts, log what changed
- [ ] 9. Study 20 viral shorts in one niche; write down hook/pacing patterns used
- [ ] 10. Public repo, README with architecture + cost numbers, 60-90s demo video
- [ ] 11. Tailored CV (python-first, only real claims) + short application note linking the repo
- [ ] 12. Go/no-go: re-check posting and pay, then apply (stop before Submit, Hana reviews)

## Timeline (estimated hours)
| Step | Hours |
|---|---|
| 1 Python ramp | 20 |
| 2 FFmpeg/MoviePy/Pillow | 25 |
| 3 GCS | 6 |
| 4 OAuth + social publish | 15 |
| 5 Claude + gen-AI APIs | 12 |
| 6 Pipeline + cost/failure log | 15 |
| 7 CI | 4 |
| 8 Analytics loop | 6 |
| 9 Creative study | 6 |
| 10-11 Repo, demo, CV, note | 10 |
| **Total** | **~119h** |

| Pace | Weeks | Done by (from 2026-12-04) |
|---|---|---|
| 25 h/wk | ~5 | ~2027-01-08 |
| 15 h/wk | ~8 | ~2027-01-29 |
| 10 h/wk | ~12 | ~2027-02-26 |

Suggested order: 1 -> 2 -> 3 -> 5 -> 6 -> 4 -> 7 -> 8 -> 9 -> 10 -> 11. Checkpoint after step 2 (week 2): if it feels like a slog, stop.

## Risks
- Posting may close before you finish. A 5-week build against a contract role with undefined pay is a bet.
- Instagram Graph API needs Business account + Meta app review; use YouTube first, treat Instagram as optional.
- Gen-AI video APIs cost money; cap the budget and log it.
- The project is also reusable portfolio for other AI-media or Python roles, so it is not wasted if Elvoro closes.
