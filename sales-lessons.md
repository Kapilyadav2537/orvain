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
