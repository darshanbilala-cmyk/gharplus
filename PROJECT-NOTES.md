# Ghar+ — Project notes

Claude reads this file at the start of every session. Update it at the end of every session.
Full background: GHAR-PLUS-HANDOFF.md (keep it next to this file).

## Current status
- Phase: **1 — Foundation (first app live)**
- Last session: 23 Sep 2026
- Design canvas (all 64 screens, 4 pages: Pro v3, HQ & subscriptions, MVP, Super-app concept):
  https://claude.ai/artifact/C7dSbsyww1RfAcBC38TdjJ
- Build from the `Pro-*` screens. Design tokens: handoff section 9.

## Phase 0 checklist
- [x] 1. GitHub account (23 Sep 2026)
- [x] 2. GitHub private repository `gharplus` (github.com/darshanbilala-cmyk/gharplus)
- [x] 3. Supabase account (via GitHub) + org "Ghar+" + project `gharplus` in Mumbai (ap-south-1)
- [x] 4. Vercel account (Hobby, via GitHub). Repo imported 24 Sep
- [ ] 5. AWS account (already existed, has credits) + MFA on root user — MFA POSTPONED by choice, do before any real data goes in
- [ ] 6. AWS budget alerts at $5 and $20 — POSTPONED
- [ ] 7. AWS S3 bucket in Mumbai (ap-south-1) — POSTPONED (not needed until guard photos)
- [x] 8. This file added to the repository

## Demo mode (decided 24 Sep 2026)
- "See a demo" button on the login screen -> /demo, no login needed, clearly labelled "Demo - sample data".
- Uses ONLY fake data (Green Meadows CHS, flat B-1204 etc.), never reads or writes the real database.
- Pick a role: Resident / Guard / Committee. Every feature we build gets a demo version too.
- Demo resets on refresh.

## Phase 1 checklist
- [x] 1. Upload first code to GitHub (Next.js app: login screen + /status page)
- [x] 2. Import repo `gharplus` into Vercel -> first deploy. LIVE at https://gharplus.vercel.app
- [x] 3. Add Supabase keys to Vercel (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) + redeploy
- [x] 4. /status shows Database: Connected (24 Sep 2026)
- [x] 5. Open on real phone + Add to Home screen (24 Sep 2026)
- [ ] 6. Demo mode v1: button on login + /demo with role picker + Resident home (sample data)

## How the code works (for future Claude)
- Next.js 15 (App Router), plain JavaScript, plain CSS (app/globals.css holds design tokens). No Tailwind.
- Brand name ONLY in lib/brand.js. Login text (en + hi) in lib/i18n.js.
- Login: supabase-js in the browser (lib/supabase.js getSupabase()), Google OAuth, returns to /home. Session saved on the phone.
- Demo: app/demo (role picker), app/demo/resident (home with visitor approval sheet). Fake data in lib/demo-data.js. Shared UI in components/ (Icon, DemoBanner).
- Code is uploaded through GitHub web "Upload files" (user has no local tools). Vercel builds on every commit.
- Env var names listed in .env.example. Never commit real keys.

## Phase 2 checklist (Login & roles)
- Decision 24 Sep 2026: start with Google sign-in (free). Mobile SMS OTP later, before launch (needs DLT ~Rs 6,000 + business docs).
- [x] 1. Google Cloud project `gharplus` (old "My First Project" left untouched)
- [x] 2. Google consent screen (External, Testing mode for now — publish to Production before others test)
- [x] 3. Google OAuth client `gharplus-web` (origin gharplus.vercel.app, redirect = Supabase /auth/v1/callback). Secret in password manager only
- [x] 4. Google provider ON in Supabase; Site URL https://gharplus.vercel.app; redirect https://gharplus.vercel.app/**
- [ ] 5. Code: "Continue with Google" on login, stay signed in (code written 24 Sep; /home = signed-in screen with sign out). Google app in Testing mode: add test users in Google Auth Platform -> Audience
- [ ] 6. Database tables + Row Level Security (societies, units, members, roles, join requests)
- [ ] 7. Join society screen + proof upload (Supabase Storage, Mumbai, private)
- [ ] 8. Committee approves join requests
- [ ] 9. Role switcher ("Continue as")
- [ ] 10. Test with 2-3 people on different phones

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
- 23 Sep 2026: "Ghar+" is a WORKING NAME. Final name must be decided (and checked on Play Store +
  tmrsearch.ipindia.gov.in, Class 9 and 42) BEFORE buying a domain, creating the Play Store listing,
  or publishing anywhere. Keep the brand name in one place in the code so it is easy to change.
- 23 Sep 2026: FUTURE VISION: same app for societies, offices and other places (campus, school, etc.).
  Build for housing societies first, but design the database around a general "place / organisation"
  (type = society, office, ...) with units (flat / office / room) and roles, so new types can be added
  without rebuilding. Final brand name should be broad, not only "home"/"society".

## Known costs / risks to remember
- Vercel free "Hobby" plan is for non-commercial use only. Once societies pay, move to Vercel Pro (~$20/month) or another host.
- Supabase free projects pause after ~1 week with no activity (one click to wake). Paid plan ~$25/month once live.
- AWS needs a debit/credit card with international payments ON. Set budget alerts before creating anything.

## Lessons
- 24 Sep 2026: Vercel blocks Next.js versions with known security holes. package.json uses caret ranges (next ^15.5.7, react ^19.1.2) so builds pick up patched versions.

- 24 Sep 2026: Vercel env vars: NEXT_PUBLIC_* must be type "Config" (not Secret). Currently set for Production only.
  When redeploying, choose environment = Production. Supabase publishable key is public by design;
  data safety depends on Row Level Security (RLS) rules - MUST be set in Phase 2 before any real data.

## Open problems
- AWS root MFA not on yet (postponed 23 Sep). Must be done before launch / before storing resident photos.
- AWS budget alerts ($5, $20) not set yet (postponed 23 Sep). Do together with MFA + S3 in one "AWS session" before building guard photos.

## Next session starts with
- Phase 0 done except AWS (MFA, budgets, S3) — do those together before the guard photo feature.
- Continue the Phase 1 checklist from the first unticked box.
