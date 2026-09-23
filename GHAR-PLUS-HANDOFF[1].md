# Ghar+ — Project handoff

Paste or upload this file at the start of a new Claude chat so it has the full context.
Last updated: 23 September 2026.

---

## 1. What we are building

**Ghar+** — a society management app for India, sold as a subscription (SaaS) to housing societies.
Competes with MyGate, NoBrokerHood, ADDA by being **simpler, cheaper, Hindi/regional-language first, ₹0 platform fee on UPI**, with one login for every role and every society.

- The founder does **not** code. Claude writes the code; the founder sets up accounts, deploys, tests and sends errors back.
- It is **not** for one society — it is sold to many societies on a monthly / quarterly / yearly plan.

## 2. Who uses it (one app, many roles)

| Role | Uses |
|---|---|
| Flat owner / resident | Mobile app (web app installed on phone) |
| Tenant | Mobile app — pays rent + society dues |
| Family member | Mobile app, limited access set by owner |
| Security guard | Guard mode on an Android phone — Hindi-first, works offline |
| Daily help (maid, driver, cook) | Enters with a passcode; no app needed |
| Society committee (President, Secretary, Treasurer) | Web dashboard + mobile app |
| **Ghar+ HQ (the founder)** | Own admin panel: all societies, prices, expiry dates, payments |

## 3. Business model

- Market price reference: society apps charge roughly ₹15–50 per flat per month (MyGate typically ₹20–50).
- **Ghar+ sets a custom price per society** in the HQ admin (monthly / quarterly / yearly).
- Committee pays in the app by UPI → expiry date updates everywhere → GST invoice emailed.
- Reminders 15, 7 and 1 day before expiry. **7-day grace period.**
- If not renewed: extras pause (online dues, amenities, polls, elections). **Gate, visitor approvals and SOS never stop.**
- Free 60-day pilot to win the first societies.
- Sales channels: committee demos, facility-management companies (commission), builders at handover, referrals (1 month free).

## 4. Budget & running costs

- Budget: **₹20,000 per year** to start; grow and hire staff as societies are added.
- Development: ₹0 (Claude writes code).
- Year-1 spend plan: .in domain + email ~₹1,500 · Google Play (one-time $25) ~₹2,200 · DLT SMS registration (one-time) ~₹7,000 · SMS/WhatsApp credits ~₹1,500–5,000 · demo phone/tablet ~₹6,000 · marketing kit ~₹1,500.
- Skip for now: Apple App Store ($99/yr), face recognition, ANPR cameras, CCTV integration, boom barriers.
- Running cost: ~₹100–500/month per society at pilot scale.

### Messaging
- **Push notifications** (Firebase Cloud Messaging) — free — for visitor alerts.
- **Guard phone call** as fallback — free.
- **WhatsApp** (Meta ~₹0.115/message + GST) for OTP, dues reminders, receipts.
- **SMS** (~₹0.15–0.20/SMS via MSG91/Gupshup etc.) needs **DLT registration** (~₹5,900 + GST, one time). Do this once societies pay.
- Avoid Firebase phone login for India (much more expensive per OTP).

### AWS ($200 credits)
- New-account credits: $100 on sign-up + up to $100 earned. Free plan closes after 6 months or when credits run out — switch to Paid plan before then if live.
- Use AWS for: **S3 photo storage (Mumbai region)**, **SES email** (invoices/receipts), **daily database backups**.
- Keep database + login + realtime on **Supabase**, hosting on **Vercel** (both free to start).
- Set AWS Budgets alerts at $5 and $20. Turn on MFA.

## 5. Planned tech stack

- Frontend: React / Next.js, installable web app (PWA). Android Play Store listing via a web-app wrapper.
- Backend: Supabase (Postgres, auth, realtime, row-level security so each society's data is separate).
- Storage: AWS S3 (photos, compressed ~50 KB, auto-delete visitor photos after 90 days).
- Email: AWS SES. Push: Firebase Cloud Messaging.
- Payments: UPI deep links / QR straight to the society's bank account (₹0 fee; treasurer reconciles), rent paid straight to landlord UPI. Razorpay later for auto-confirmation and Ghar+ subscriptions.
- Code on GitHub with a PROJECT-NOTES.md that Claude reads at the start of every session.
- Must-haves: multi-society data separation, offline guard mode, security review of database access rules before launch, DPDP Act compliance (consent, minimal data, deletion).

## 6. Camera — decided
- **Photo capture only** (guard's phone camera): visitor face, vehicle plate, parcel.
- **No face recognition, no "AI match %", no automatic plate reading** in v1. Guard types the vehicle number.
- "Came 6 times this month" is counted from the same mobile number, not the face.
- Staff enter with a passcode, not Face ID.

## 7. Features in the design (Ghar+ Pro + HQ pages — 41 screens)

**Sign up:** OTP login + 6 languages · join society (Owner / Tenant / Family / Daily help, proof upload) · one app, any role.
**Resident:** home · visitor-at-gate alert (guard's photo, Allow / Leave at gate / Call guard / Deny) · pre-approve + guest pass (QR + code on WhatsApp) · pay dues (multi-select, UPI, ₹0 fee, receipt) · complaints with deadlines · amenity booking · daily help attendance + salary · **tenant rent to landlord UPI + HRA receipts**.
**Society:** **community feed (posts, photos, buy & sell, lost & found, likes, comments, report)** · notices (Hindi/English) + polls + events · directory + emergency numbers (108, 112, 101, 1091) + documents · notifications · SOS + child safety + overstay alerts · parking + blocked-car alert · profile + family · landlord view (rent ledger, tenant KYC, approvals) · **move in / move out requests**.
**Guard:** home (Hindi-first, offline) · new entry (photo, name, phone, type, company e.g. Swiggy/Zomato/Rapido/Uber, flat keypad) · camera (visitor / vehicle / parcel) · **inside now + mark exit**.
**Elections:** election home (timeline, eligibility, returning officer) · candidates · secret ballot with OTP · results.
**Committee web:** command centre · billing & dues (Tally export, reminders, cash/cheque) · residents & setup (Excel upload, join requests, invite link) · **complaints board** · Ghar+ subscription.
**Ghar+ HQ (company dashboard, only the founder/staff):** all societies · set price per society · committee renewal (web + phone) · resident view when plan lapses · **support inbox** (issues raised by any society committee, priority, deadline, assign, reply, resolve) · **open a society in support mode** (read-only, every visit logged and visible to the committee; guard-phone health, sync, app errors, homes joined) · **billing & invoices to societies** (GST invoices, send UPI link, mark bank payment, monthly recurring revenue, export for CA).
**Committee → Ghar+ support page:** raise an issue by topic (gate is urgent: reply within 1 hr), attach screenshot, track tickets, call/WhatsApp support.

## 8. What to build first (version 1)
1. Login (Google sign-in / WhatsApp OTP) + join society + roles.
2. Guard app: new entry with photo, flat keypad, inside/exit, offline.
3. Resident: visitor approvals (push), pre-approve, guest pass.
4. Dues by UPI + receipts; tenant rent.
5. Complaints, notices, polls, community feed.
6. Committee web: billing, setup, complaints board.
7. Ghar+ HQ: societies, prices, expiry, renewal, invoices, support inbox, support mode (read-only, logged).
Later: elections, amenities, parking, daily-help payroll, move requests, CCTV.

Realistic timeline for a non-coder working 2–3 hrs/day with Claude: ~2 months without the gate, 3–4 months including the gate and a pilot.

## 9. Design system (Ghar+ Pro)
- Font: Plus Jakarta Sans (+ Noto Sans Devanagari for Hindi).
- Background #F4F6FA · cards #FFFFFF · lines #E3E7EF · text #0B1220 · muted text #5A6475.
- Brand blue #3446E8 (soft #E8EBFF) · dark security screens #0B1220 / #161F33 / #243049 · live green #3DDC97.
- Success #0B7A55 / #DDF6EC · warning #9A4A06 / #FEF1DC · danger #C42B1C / #FDE8E6.
- Cards: 20px radius, 1px border. Buttons: 14px radius, min 48px tall. Touch targets ≥44px.
- Bottom tabs: Home · Security · [centre scan/invite button] · Pay · Community.

## 10. Files in this package
- `project/` — every design screen (`*.dc.html`) and `canvas.json` (layout, pages, titles). `support.js` lets you open a screen in a browser.
  - `Pro-*` = latest design (use this) · `Mvp-*` = earlier simple version · others = first super-app concept.
- `GharPlus-Screens.pdf` — all Pro + HQ screens for demos.
- `designer-script/gen3.py` — the script that generated the Pro screens (Claude can edit and re-run it).

## 11. How to continue in a new Claude account
1. Start a new chat and upload this whole zip (or at least this file + the `project/` folder).
2. Say: *"This is my Ghar+ project handoff. Read GHAR-PLUS-HANDOFF.md, then recreate the design canvas from the project/ folder as a Design artifact, keeping the pages and layout from canvas.json."*
3. To start building: *"Using the handoff, start version 1 of the real app. Walk me step by step through setting up GitHub, Supabase, Vercel and AWS S3, and write the code."*
