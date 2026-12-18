# i1st8c — GFM Training redesign (branch redesign-2026-12)

- Task: museclaudepilot i1st8c (owner ask Dec 9: fresher design, palette + fonts kept). Tier: Medium (public marketing site; merging to main = Cloudflare Pages production deploy).
- Status at start (2026-12-18): branch `redesign-2026-12` did not exist; nothing had been done under GFM-REDESIGN-1205. Branched from main 3035ffc.

## What changed
1. **Hero rebuilt**: full-bleed training photo, big headline ("Train with a former pro. Play like one."), call + text buttons first, homeschool link, proof strip (2x MLB Draft, 5 pro seasons, Seminole HS head coach).
2. **Header**: dark, logo with red accent, "Call Now" (tel:) replaces "Book Training" (which pointed to an in-page anchor, not a booking system).
3. **Palette**: the off-palette blue homeschool token (#2563EB) is now deep brass #B45309 / brass, so the site is black/red/brass/cream only. White on #B45309 = ~5:1.
4. **Coach bio**: head coach at Seminole High School, Sanford FL added (home Coach section, highlight card, /about).
5. **Mobile sticky bar**: second button was invisible (dark `btn-secondary` on dark bar); now a visible "Text" (sms:) ghost button.
6. **Bug fix, site-wide (pre-existing, live now)**: `text-[var(--text-hero)]` etc. are read by Tailwind v4 as a *color*, so every display heading rendered at body size (live H1 is tiny). Changed to `text-[length:var(--text-*)]` in 9 files.

## Verification
- `npx next build` (static export) ✅ · `npx eslint app` ✅ 0 · `npm run lint:design-system` source files 0 violations (the script also scans the git-ignored `out/` build output and reports minified CSS there; pre-existing, not from this change).
- Playwright (msedge) BEFORE = live gfmtraining.com, AFTER = local static build, 1366 and 390 widths, `/` and `/about`: no sideways scroll 8/8; tel links all `tel:+16892093956`; "Seminole High School" present after, absent before; call link visible at first paint on both widths.
- Full-page captures show blank bands where sections use framer-motion `whileInView`; that is the capture (elements never scrolled into view), the fold captures are the visitor view.

## Remaining / not done
- Programs, Contact and homeschool pages keep their old layouts (they inherit the new palette + fixed heading sizes). Next pass if Muse/owner want it.
- "500+ athletes / 15+ years" claims were removed from the hero only (kept elsewhere); owner should confirm those numbers.
- No merge: Muse QA, then owner look, then merge (= prod deploy on Cloudflare Pages gfmtf-v2).

## Rollback
Branch only. If merged later: revert the merge commit on main; Cloudflare Pages redeploys main.
