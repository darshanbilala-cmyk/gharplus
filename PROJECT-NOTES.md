# Ghar+ — Project notes

Claude reads this file at the start of every session. Update it at the end of every session.
Full background: GHAR-PLUS-HANDOFF.md (keep it next to this file).

## Current status
- Phase: **0 — Setup (accounts)**
- Last session: 23 Sep 2026
- Design canvas (all 64 screens, 4 pages: Pro v3, HQ & subscriptions, MVP, Super-app concept):
  https://claude.ai/artifact/C7dSbsyww1RfAcBC38TdjJ
- Build from the `Pro-*` screens. Design tokens: handoff section 9.

## Phase 0 checklist
- [x] 1. GitHub account (23 Sep 2026)
- [x] 2. GitHub private repository `gharplus` (github.com/darshanbilala-cmyk/gharplus)
- [x] 3. Supabase account (via GitHub) + org "Ghar+" + project `gharplus` in Mumbai (ap-south-1)
- [x] 4. Vercel account (Hobby, via GitHub). Repo NOT imported yet
- [ ] 5. AWS account (already existed, has credits) + MFA on root user — MFA POSTPONED by choice, do before any real data goes in
- [ ] 6. AWS budget alerts at $5 and $20 — POSTPONED
- [ ] 7. AWS S3 bucket in Mumbai (ap-south-1) — POSTPONED (not needed until guard photos)
- [x] 8. This file added to the repository

## Accounts (NEVER write passwords or secret keys here)
| Service | Username / email | Notes |
|---|---|---|
| GitHub | darshanbilala-cmyk | created 23 Sep 2026 |
| Supabase | GitHub login (darshanbilala-cmyk) | org Ghar+, project gharplus, Mumbai. DB password in password manager |
| Vercel | GitHub login (darshanbilala-cmyk) | Hobby (free, non-commercial) — move to Pro before charging societies |
| AWS | (existing account) | has credits; root email only, no keys here |

## Money spent so far
| Date | What | Amount |
|---|---|---|

## Decisions log
- 23 Sep 2026: Continuing from handoff in a new Claude account. Build order = handoff section 8
  (login -> guard -> visitors -> dues -> complaints/notices -> committee web -> HQ).

## Known costs / risks to remember
- Vercel free "Hobby" plan is for non-commercial use only. Once societies pay, move to Vercel Pro (~$20/month) or another host.
- Supabase free projects pause after ~1 week with no activity (one click to wake). Paid plan ~$25/month once live.
- AWS needs a debit/credit card with international payments ON. Set budget alerts before creating anything.

## Open problems
- AWS root MFA not on yet (postponed 23 Sep). Must be done before launch / before storing resident photos.
- AWS budget alerts ($5, $20) not set yet (postponed 23 Sep). Do together with MFA + S3 in one "AWS session" before building guard photos.

## Next session starts with
- Phase 0 done except AWS (MFA, budgets, S3) — do those together before the guard photo feature.
- Next: Phase 1 — first code: empty Next.js app on GitHub, connected to Vercel and Supabase, live on a free vercel.app link.
