# PukkaDesk — Future Work & Owner Launch Checklist

Items below are **verified missing features** or **owner-supplied placeholders** that must NOT be hidden on the sales site.

## Missing Product Features (Code Not Built Yet)

1. **Multi-branch support (single login / branch switcher)** — `pukkadesk-app` has no `branch_id` or tenant switcher. Today each branch needs its own separate Cloudflare deployment and D1 database.
2. **Printable 5% GST tax invoice (SAC 999723)** — `pukkadesk-app` generates plain-text `receipt_text` only.
3. **SMS and Email win-back channels** — `save_winback_campaign` in `pukkadesk-app` rejects non-WhatsApp channels with HTTP 400.
4. **Member OTP / PIN for `/api/public/status`** — currently looks up masked status by phone number without member authentication.
5. **PukkaDesk Pro (managed VPS multi-branch edition)** — `pulseflow-app/` is an early prototype tied to external n8n Cloud + Google Sheets and Render Free cold-start sleep; not ready to sell.
6. **Biometric / fingerprint gate integration** — not built in any folder.
7. **PukkaDesk Sheet limits** — no duplicate-UTR guard, no *udhaar* (part-payment) ledger, no Cash vs UPI drawer tally, no staff role locks, no automatic webhook bot, and Apps Script sidebars work only in desktop/laptop browsers (not the Android Sheets mobile app).
8. **Automated offsite backup scheduling** — backups in `pukkadesk-app` are currently manual owner downloads (plus Cloudflare D1 Free 7-day Time Travel).
9. **Default-ON "Absent 14+ Days" follow-up list** — `pukkadesk-app` logs check-in timestamps, but the Win-Back campaigns tab is OFF by default (`flag_winback_campaigns=0`).
10. **Public printable receipt / slip** — currently plain-text `receipt_text` only (no PDF/print-formatted slip or GST tax invoice).

## Legal & Business Placeholders (You Must Fill In Before Launch)

### Sales site (`pukkadesk`)
- Official WhatsApp business number for walkthrough requests (currently `[FILL IN BEFORE LAUNCH]` in `index.html`).
- Real founding pilot gym testimonial, approved gym name/city, and audited result (3 open placeholder slots in `index.html`).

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

## Pricing Flag for Owner Review
- **Core (₹5,999)**, **Auto (₹7,999)**, and **Online (₹8,999)** all deploy the **exact same `pukkadesk-app` codebase** with flags turned on/off (`flag_meta_wa`, `flag_razorpay`). Confirm whether you want to keep those prices as **setup/configuration tier fees** (clearly labelled as such on the site) or adjust them.
