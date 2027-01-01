# Orvain — Future Work & Owner Launch Checklist

Items below are **verified missing features** or **owner-supplied placeholders** that must NOT be hidden on the sales site.

## Missing Product Features (Code Not Built Yet)

1. **Multi-branch support (single login / branch switcher)** — `pukkadesk-app` has no `branch_id` or tenant switcher. Today each branch needs its own separate Cloudflare deployment and D1 database.
2. **Printable 5% GST tax invoice (SAC 999723)** — `pukkadesk-app` generates plain-text `receipt_text` only.
3. **SMS and Email win-back channels** — `save_winback_campaign` in `pukkadesk-app` rejects non-WhatsApp channels with HTTP 400.
4. **Member OTP / PIN for `/api/public/status`** — currently looks up masked status by phone number without member authentication.
5. **Orvain Pro (managed VPS multi-branch edition)** — `pulseflow-app/` is an early prototype tied to external n8n Cloud + Google Sheets and Render Free cold-start sleep; not ready to sell.
6. **Biometric / fingerprint gate integration** — not built in any folder.
7. **Orvain Sheet limits** — no duplicate-UTR guard, no *udhaar* (part-payment) ledger, no Cash vs UPI drawer tally, no staff role locks, no automatic webhook bot, and Apps Script sidebars work only in desktop/laptop browsers (not the Android Sheets mobile app).
8. **Automated offsite backup scheduling** — backups in `pukkadesk-app` are currently manual owner downloads (plus Cloudflare D1 Free 7-day Time Travel).
9. **Default-ON "Absent 14+ Days" / Win-Back campaigns** — `pukkadesk-app` dashboard SQL computes a 10+ day absent list automatically, but the Win-Back campaigns tab is OFF by default (`flag_winback_campaigns=0`).
10. **Public printable receipt / slip** — currently plain-text `receipt_text` only (no PDF/print-formatted slip or GST tax invoice).
11. **Ladies-Batch / trainer batch scoping** — Verified in `pukkadesk-app/src/worker.js:2065-2135`: `trainer` logins do **not** receive raw `phone` or `balance_due` (already mapped to `phone_masked` last-4 and boolean `dues_open`). However, there is no batch/gender scoping yet — trainers still see basic rows for all batches including Ladies-Only.
12. **Auto reminder >60/day overflow queue** — `sendDueRemindersBatch` stops at 30 sends per cron tick (60/day across 10:00 & 10:15 AM IST); reminder #61+ waits for manual send or next day (and can miss exact `daysLeft` offsets on peak days).
13. **Razorpay net-settlement / convenience-fee ledger** — webhook records gross plan price (`payRow.amount`), not net after 2.36% gateway fee, and has no pass-through convenience-fee option.
14. **Guided CRM form for the 5 legal policy pages** — currently owners/devs must manually edit `[PLACEHOLDER]` text in `public/*.html` instead of filling a Settings form.
15. **Real app UI screenshots** — showcase site currently uses synthetic HTML previews; add real screenshots from an Android Chrome run once a clean demo deployment is live.

## Legal & Business Placeholders (You Must Fill In Before Launch)

### Sales site (`pukkadesk`)
- Walkthrough WhatsApp number supplied: `+91 9013167252` (`whatsapp` in `owner.js`). Confirm the amount of the first-three-client testimonial discount in each quote before payment; no amount was supplied for the site.
- Business identity, city, support hours, setup-fee GST status (inclusive or +18% GST), post-setup support SLA, and Razorpay KYC-rejection refund/fallback policy (`[FILL IN BEFORE LAUNCH]`).
- Real founding pilot gym testimonial, approved gym name/city, and audited result (once pilot gyms approve them).

### `pukkadesk-app/public/*.html` (all 5 draft policy pages)
- `[LEGAL BUSINESS NAME]`, `[BRAND / GYM NAME]`
- `[REGISTERED ADDRESS]` / `[REGISTERED STREET ADDRESS, CITY, STATE, PIN]`
- `[CITY, STATE, INDIA]` (governing law & dispute venue)
- `[OPERATING HOURS]`, `[DATE]`
- `[SUPPORT EMAIL]`, `[SUPPORT PHONE]`
- `[OFFICIAL UPI ID]`, `[GSTIN OR N/A]` / `[GSTIN OR NOT APPLICABLE]`
- `[GRIEVANCE OFFICER NAME]`, `[GRIEVANCE EMAIL]`, `[GRIEVANCE PHONE]`, `[RESPONSE SLA — e.g., ACKNOWLEDGE WITHIN 48 HOURS]`
- `[RETENTION PERIOD — e.g., 8 FINANCIAL YEARS]`
- `[e.g., 2–12 OPERATING HOURS]` (Direct UPI verification timeline)
- `[5–7 BUSINESS DAYS]` (duplicate/failed payment refund window)
- Refund/cancellation policy details (`[AMOUNT OR 0%]`, `[e.g., 7 DAYS]`, `[e.g., 30 DAYS]`, `[X DAYS]`, `[SPECIFY POLICY]`)

## Pricing & Policy Decisions for Owner Review
- **Pricing is now ₹499/month or ₹4,999/year** (one plan, WhatsApp reminders included). Free until 1 March 2027 for early gyms, then pay or it's switched off. Pricing choices are set in `owner.js`: 500 reminders/month, gym's own WhatsApp Business number, over-limit reminders wait or go by hand, Meta approval done at onboarding with SIM recharge paid by the gym, Razorpay links on request.
- **Whose cloud and Meta accounts the app runs in** under a subscription. The site still says "your data stays in an account you own".
- **First-three-clients discount** was tied to one-time setup; the site keeps the offer with no amount.
- **Refund terms:** payments already made aren't refunded; the plan runs to the end of the paid month or year.
- **2-branch pricing & Pro upgrade path:** each branch needs its own plan today.
- **Self-hosted app updates:** document how bug fixes/upgrades reach owners.
