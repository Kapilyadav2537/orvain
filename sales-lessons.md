# PukkaDesk Sales Lessons Log

Tracks each skeptical buyer simulation round: persona, scores (clarity, trust, visual appeal, product fit out of 10), BUY / NO BUY verdict, exact objections, real product gaps, and prioritised fixes.

*Rule: A sale requires ALL 4 scores >= 8/10. Do not soften the client to force a sale. Real product gaps are logged in `FUTURE_WORK.md`.*

---

*(Rounds will be recorded below.)*

---

## Round 1 — Tier-2 City Small Gym Owner (~160 members, max ₹7,000 once)

- **Need:** Replace blue paper register + personal WhatsApp + Soundbox UPI on an Android phone (no laptop at desk). Stop awkward 9 PM fee chasing, fake/reused UPI screenshots, forgotten *udhaar*, and members disappearing after 2 weeks. Hard max ₹7,000 one-time; hates monthly fees.
- **Scores:** Clarity **4/10** · Trust **3/10** · Visual Appeal **6/10** · Product Fit **6/10**
- **Verdict:** **NO BUY** *(requires all 4 scores ≥ 8/10)*
- **What caused the lost sale:**
  1. **P0 — Mobile CSS & layout bugs:** `.btn` (`display: inline-flex`) overrode `.nav-cta-desktop { display: none; }` on mobile, squishing the green header button onto 2 lines. Sticky bottom bar overlapped hero/demo/footer buttons on smaller viewports. Anchor `#walkthrough` scrolled under sticky header (`scroll-margin-top` missing). Scroll-reveal caused blank flash on hash jumps.
  2. **P0 — Heavy developer jargon:** `pukkadesk-app`, `D1`, `RBAC`, `HMAC`, `webhook`, `cron 30,45 4 * * * UTC`, `BYOK LLM`, `PBKDF2`, `AES-256-GCM`, `flag_meta_wa`, `AppsScript.gs`, `worker.js`, `00:00 UTC` scared off a non-technical owner.
  3. **P0 — Unclear Android-only setup & daily UPI workflow:** Wasn't clear whether the owner needs a laptop or developer, how members send UTRs without Meta API, or that Google Sheets sidebars only work on desktop browsers (not the Android Sheets app).
  4. **P0 — Trust & placeholder friction:** Unfinished dashed `[Placeholder]` review cards felt sketchy; missing seller identity/WhatsApp number (kept honestly flagged for owner to fill in — never faked!); Core scared the owner with Razorpay legal/CA boilerplate; internal repo history sentence on `products.html` looked messy.
  5. **P1 — Literal markdown backticks** rendered in `products/sheet.html` (`` `File → Make a copy` ``, `` `.xlsx`/`.csv` ``).
  6. **P1 — Product fit gaps (logged in `FUTURE_WORK.md`):** Sheet lacks *udhaar*, drawer tally, UTR block, and mobile-app sidebars; Core lacks built-in "Absent 14+ days" tab enabled by default (Win-Back is OFF by default), printable receipts/GST invoice, and member OTP/PIN on status lookup.
- **Fixes applied in Round 1 commit:**
  - Fixed mobile header cascade (`.site-header .nav-cta-desktop { display: none; }`), added `scroll-margin-top: 84px`, increased sticky-bar bottom clearance, fixed `products/sheet.html` backticks, and made hash-target sections immediately visible (no blank flash).
  - Rewrote buyer-facing copy in plain gym-owner English + natural Hinglish across all 6 pages; moved developer specs (`worker.js`, `flag_*`, `PBKDF2`, `HMAC`, `cron`) into collapsed `<details class="tech-drawer">` blocks so honesty stays 100% intact without overwhelming owners.
  - Added clear Android-phone daily usage & "Who sets it up?" explanation on Home/Products/Core, plus desktop-browser warning on `sheet.html`.
  - Replaced `00:00 UTC` with `5:30 AM IST` and explained plainly what the free tier handles for a 160–500 member gym.
  - Replaced `"Sample Member A/B/C"` with realistic Indian sample names (`Rahul S. (Sample)`, etc.) and replaced dashed wireframe review boxes with one clean honest Founding Pilot notice.
  - Added real product gaps to `FUTURE_WORK.md` (not hidden).

---

## Round 2 — Busy Tier-2 Gym Owner (~320 members, dedicated ladies batch, wants Auto + Online)

- **Need:** Stop chasing 25+ renewals/day manually. Wants automatic WhatsApp reminders + Razorpay online payment links so office-goers & ladies batch members pay in 2 taps. Worried about Razorpay KYC rejection, real monthly bills (Meta + SIM + Razorpay GST), WhatsApp number safety, ladies-batch privacy, and printable 5% GST tax invoices.
- **Scores:** Clarity **7/10** · Trust **5/10** · Visual Appeal **6/10** · Product Fit **6/10**
- **Verdict:** **NO BUY** *(requires all 4 scores ≥ 8/10)*
- **What caused the lost sale:**
  1. **P0 — Blank `.reveal` trap on `products.html` & deep-link jump:** `screenshots/r1/desktop-products.png` showed blank cream space below Sheet/Core because `.reveal` kept `Auto`, `Online`, and the comparison matrix at `opacity: 0` until scrolled! `End`-key scroll & `?plan=online#walkthrough` hit the same friction.
  2. **P0 — Code-vs-copy accuracy bug caught:** Our site previously said *"trainer sees zero ₹ amounts"*, **but `pukkadesk-app/src/worker.js:2068` actually SELECTs `phone` and `balance_due` for `trainer` role AND has NO batch/gender scoping for Ladies-Only batches!** Fixed copy immediately and logged the real code gap in `FUTURE_WORK.md`.
  3. **P0 — Missing worked monthly bill for 320 members:** Unit rates alone forced owners to do math. Added worked example (Meta ~₹68–₹115/mo + SIM ~₹150–₹250/mo + Razorpay ~₹5,192/mo if 50% of ~₹4.4L fees use online links!).
  4. **P0 — Missing cap overflow & gross/net settlement truth:** Verified in code that Auto reminder #61+ stops at `maxBatch = 30` per tick (60/day) and waits for manual send or next day; Razorpay logs gross `payRow.amount` (no convenience-fee pass-through toggle or net fee column).
  5. **P1 — Unanswered KYC & WhatsApp number tradeoff:** Added explicit explanation of keeping existing WA number vs separate SIM, Razorpay/Meta readiness checklist, Cloudflare `$5/mo` upgrade option, and honest `[FILL IN BEFORE LAUNCH]` markers for setup GST, support SLA, and KYC-rejection refund policy (never invented!).
  6. **P1 — Real product gaps (logged in `FUTURE_WORK.md`):** No printable 5% GST invoice, no batch/gender scoping for trainers (`balance_due`/`phone` exposed to trainer), no member OTP/PIN for status lookup, no >60/day reminder queue, no Razorpay gross/net/convenience-fee toggle, no guided CRM form for the 5 policy pages.
  7. **P2 — Polish:** Added interactive seat-booking in Ladies Batch demo tab, consistent member counts across copy, and kept all 4 product links in sub-page nav bars with `aria-current="page"`.
- **Fixes applied in Round 2 commit:** Removed `opacity: 0` trap on `.reveal`, fixed trainer privacy copy to match `worker.js:2068`, added 320-member worked cost math + cap-overflow/SIM-tradeoff/KYC-readiness guides, mentioned `10+ day absent` dashboard SQL list, made Ladies Batch demo interactive, restored active plan links in sub-page navs, and updated `FUTURE_WORK.md` + `pukkadesk-app/README.md`.

---

## Round 3 — Multi-Branch Ex-SaaS Gym Owner (~550 members, 2 branches)

- **Need:** Replace ₹25,000/yr + 18% GST locked-in SaaS across 2 branches (320 + 230 members). Demands 1 owner login for both branches, strict staff locks (trainers must NOT see phones or *udhaar*), automated scheduled backups, and clean scaling past 500 members without free-tier pauses.
- **Scores:** Clarity **7/10** · Trust **5/10** · Visual Appeal **7/10** · Product Fit **4/10**
- **Verdict:** **NO BUY** *(Honest outcome driven mainly by real missing multi-branch, trainer-isolation, and automated-backup features — NOT softened.)*
- **What caused the lost sale:**
  1. **Real product gap (dealbreaker) — No multi-branch single login:** `PukkaDesk Pro` is not yet built. Requires 2 separate deployments, DBs, URLs, and backups (no Pro ETA or upgrade credit defined).
  2. **Real product gap (dealbreaker) — Trainer role exposes `phone` & `balance_due`:** Even though headline copy said "Stops staff from walking away with your member list", `pukkadesk-app/src/worker.js:2068` still returns `phone` & `balance_due` to trainers with no batch scoping.
  3. **Real product gap — No automated scheduled offsite backups:** Manual owner downloads + Cloudflare D1 7-day Time Travel (restored via dashboard/CLI) only.
  4. **Real product gap — Scale & peak-day caps:** Free tier pauses until 5:30 AM IST if hit (`$5/mo` USD paid Cloudflare plan lifts it); Auto cron caps at 60/day; CSV import caps at 500 rows/batch; absent list caps at 100 rows; no printable GST tax invoice.
  5. **Visual CSS bugs caught:** Semi-transparent `.site-header` allowed scrolled text to bleed behind nav links; `.check-list li` (`display: flex`) broke inline `<strong>`/`<em>` tags into separated columns on `products.html` and `core.html`.
  6. **Unfilled owner launch placeholders:** Legal identity, WhatsApp number, support SLA, setup GST status, and KYC-rejection refund policy remain `[FILL IN BEFORE LAUNCH]` (kept honest — never fabricated).
- **Fixes applied in Round 3 commit:**
  - Made `.site-header` fully opaque (`var(--paper)`) so scrolled text never bleeds behind nav links.
  - Changed `.check-list li` from `display: flex` to `display: block` with absolute `::before` marker so inline bold/code/link tags wrap naturally across all 6 pages.
  - Qualified "Staff Locks" copy honestly on `index.html` and `products.html` (receptionist locked; trainer phone/balance hiding is future work).
  - Clarified 2-branch workaround (e.g. 2× Core = ₹11,998 once), USD billing for Cloudflare `$5/mo` tier, dashboard/CLI Time Travel recovery, and absence of Pro ETA/upgrade credit.
  - Aligned member-count wording in `pulseflow-sheet-kit/README.md`.
  - Logged Pro ETA/upgrade credit, 2-branch pricing decision, and update delivery process in `FUTURE_WORK.md`.
