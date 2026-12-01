---
target: "critique and audit all other pages that still require it: Blog index"
p3_count: 1
total_score: 12
max_score: 20
p0_count: 0
p1_count: 1
p2_count: 3
target_path: "src/pages/Blog.tsx"
timestamp: 2026-12-01T10-57-15Z
slug: src-pages-blog-tsx
---
# Audit: Blog index (/resources/blog)

Audited in one batch with the other pages in "Blog and directory". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | Placeholder 2.54:1; chips without aria-pressed; counts static; 12 of 13 new-tab links unannounced |
| 2 | Performance | 2 | Eight grid covers eager, no dimensions, up to 17.3x oversized (about 0.94 MB) |
| 3 | Theming | 3 | 0 hard-coded colours |
| 4 | Responsive Design | 3 | No overflow; filter bar overflows with no cue; "Read More" 90x20 |
| 5 | Implementation Integrity | 2 | Featured post duplicated; off-system chips and badge |
| | **Total** | **12/20** | **Acceptable** |

### Implementation Integrity Verdict

Partial. A clean index in structure, with states and image weight that need work.

Deterministic evidence: Source scan: nothing detected in Blog.tsx (the rule only checks arbitrary text-[...] values). URL scans: 6 findings at both widths (3 warnings: low-contrast on the search placeholder and avatar initials, hero kicker, radial-halo; 3 advisories: straggler, unbalanced heading). Avatar initials are white on a #0074E4 to #3D9AED gradient, 4.55:1 at one end and 2.99:1 at the other (Blog.tsx:272, :377).

### Executive Summary

- Audit Health Score: **12/20** (Acceptable)
- Issues found: P0 0, P1 1, P2 3, P3 1
- Top issues: [P1] Grid images load eagerly and undimensioned; [P2] Search and filters expose little to assistive tech; [P2] Avatar initials fail contrast at one end
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P1] Grid images load eagerly and undimensioned

- **Location:** Blog.tsx:335-339
- **Category:** Performance
- **Impact:** None of 9 images has loading="lazy" or width/height; about 0.94 MB loads up front; blog-rebranding.webp is 6603x2612 shown at 382x192; Bitcoin-crypto-rand.jpg is 283 KB.
- **WCAG/Standard:** -
- **Recommendation:** Resize, add dimensions, lazy-load below the fold.
- **Suggested command:** /impeccable optimize

#### [P2] Search and filters expose little to assistive tech

- **Location:** Blog.tsx:190-213; PageHero.tsx:15-27
- **Category:** Accessibility
- **Impact:** aria-label repeats the placeholder (2.54:1); no result count or live region; chip counts never change ("All 24" at 0 results); chips have no aria-pressed.
- **WCAG/Standard:** WCAG 1.4.3, 4.1.2, 4.1.3
- **Recommendation:** Add a label, live region and aria-pressed.
- **Suggested command:** /impeccable harden

#### [P2] Avatar initials fail contrast at one end

- **Location:** Blog.tsx:272, :377
- **Category:** Accessibility
- **Impact:** White on the gradient is 2.99:1 at the light end.
- **WCAG/Standard:** WCAG 1.4.3
- **Recommendation:** Use a solid Blue Dark tile.
- **Suggested command:** /impeccable colorize

#### [P2] Unannounced new-tab links; two links per card

- **Location:** Blog.tsx
- **Category:** Accessibility
- **Impact:** 12 of 13 new-tab links are unannounced; each card has two links to the same post.
- **WCAG/Standard:** WCAG G201, 2.4.4
- **Recommendation:** Merge into one link; add NewTab text.
- **Suggested command:** /impeccable harden

#### [P3] Small "Read More" targets

- **Location:** Blog.tsx
- **Category:** Responsive Design
- **Impact:** Eight links are 90x20 at 375 (they pass through the spacing exception).
- **WCAG/Standard:** WCAG 2.5.8
- **Recommendation:** Make the whole card the link.
- **Suggested command:** /impeccable adapt

### Patterns & Systemic Issues

- Shared hero heading (src/components/hero/PageHero.tsx:106-107): the two heading lines are block spans with no whitespace between them, so the heading text reads "Resourcesand support" or "Get in touchwith our team" in text extraction and in the browser accessibility tree. A real screen reader may pause at the block edge, but crawlers and some readers will join the words. One-line fix.
- Shared hero search (PageHero.tsx:15-29): the placeholder is #9CA3AF on white, 2.54:1, and it is the only visible label; the aria-label repeats the placeholder; no live region announces filtered results. Affects the hub, FAQ, User Manual, blog index and Where to Spend.
- New-tab links: the homepage has a NewTab (screen-reader-only "(opens in a new tab)") pattern; none of these pages use it, so external links open a new tab without saying so.
- Buttons (index.css:236-262): the .btn-primary, .btn-secondary and .btn-outline focus ring is #3D9AED, 2.98:1 on white, just under the 3:1 needed for a focus indicator on light grounds.
- Footer (shared): the tagline "Leading cryptocurrency and stablecoin payment solutions" (Footer.tsx:58) is an unverified superlative; the entity line in src/lib/entities.tsx:31 drops "Ezeebit is" from the approved sentence; 29 footer links are 14px tall at 375 wide (they pass WCAG 2.5.8 through the spacing exception but not 44px).
- Motion: MotionConfig reducedMotion="user" (main.tsx:20) removes transforms but leaves opacity fades; html { scroll-behavior: smooth } (index.css:126), hover lifts and the Loader2 spinners in the hero visuals are not guarded for prefers-reduced-motion. Checked from source only, the browser tool cannot emulate the setting.
- Hero illustrations carry 8 to 10px mock-UI text (about 5px once the stage scales to 0.63 on a phone). They are role="img" with an aria-label, so the detector's tiny-text and low-contrast hits inside them are incidental to WCAG, but unreadable as a legibility point.
- Measurement note: the browser pane was hidden, which freezes entrance animations; reviewers forced opacity and turned transitions off to measure. Contrast over gradients was measured against the nearest solid background.

### Positive Findings

- No console errors; focus is visible on chips, cards and the CTA.
- The cover art travels as the share card.

## Recommended Actions

1. **[P1] /impeccable optimize**: Grid images load eagerly and undimensioned (Blog.tsx:335-339)
2. **[P2] /impeccable harden**: Search and filters expose little to assistive tech (Blog.tsx:190-213; PageHero.tsx:15-27)
3. **[P2] /impeccable colorize**: Avatar initials fail contrast at one end (Blog.tsx:272, :377)
4. **[P2] /impeccable harden**: Unannounced new-tab links; two links per card (Blog.tsx)
5. **[P3] /impeccable adapt**: Small "Read More" targets (Blog.tsx)
6. **/impeccable polish**: final pass once the fixes above are in.
