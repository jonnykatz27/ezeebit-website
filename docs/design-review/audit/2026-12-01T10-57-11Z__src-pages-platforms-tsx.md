---
target: "critique and audit all other pages that still require it: Platforms"
p3_count: 1
total_score: 15
max_score: 20
p0_count: 0
p1_count: 0
p2_count: 3
target_path: "src/pages/Platforms.tsx"
timestamp: 2026-12-01T10-57-11Z
slug: src-pages-platforms-tsx
---
# Audit: Platforms (/platforms)

Audited in one batch with the other pages in "Product pages". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | No unannounced new-tab links; demo chips 40px and Restart 32px |
| 2 | Performance | 3 | 16 images, 1 lazy, 9 without dimensions; demo iframe lazy |
| 3 | Theming | 3 | No hard-coded colours |
| 4 | Responsive Design | 3 | No overflow; 7 targets under 44px at 375 |
| 5 | Implementation Integrity | 3 | Authored throughout; FSCA wording drifts |
| | **Total** | **15/20** | **Good** |

### Implementation Integrity Verdict

Pass. The only page in the batch that stays authored below the fold, with demos, a case study and a coherent skeleton. The remaining issues are the licence wording and image weight.

Deterministic evidence: Source scan: nothing detected in Platforms.tsx. URL scans: 24 findings at 1440 (icon-tile-stack 14, kicker 2, hero kicker, tiny-text 2, undersized 2, straggler 2, radial-halo) and 12 at 390. Icon tiles are the feature-card pattern; the tiny text is inside the hero illustration.

### Executive Summary

- Audit Health Score: **15/20** (Good)
- Issues found: P0 0, P1 0, P2 3, P3 1
- Top issues: [P2] Several touch targets under 44px; [P2] Images lack dimensions and lazy loading; [P2] FSCA sentence drops the FSP number
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P2] Several touch targets under 44px

- **Location:** PayFlowSections.tsx:150; demo chips
- **Category:** Responsive Design
- **Impact:** Demo chips are 40px, Restart 32px and "More on Payouts" 26px at 375 wide; all are above the 24px WCAG minimum.
- **WCAG/Standard:** WCAG 2.5.8 (AA) passes; 44px is a recommendation
- **Recommendation:** Raise to 44px.
- **Suggested command:** /impeccable adapt

#### [P2] Images lack dimensions and lazy loading

- **Location:** Platforms hero visuals
- **Category:** Performance
- **Impact:** 16 images, only the case-study cover lazy, 9 without width/height.
- **WCAG/Standard:** -
- **Recommendation:** Add dimensions and lazy-load below the fold.
- **Suggested command:** /impeccable optimize

#### [P2] FSCA sentence drops the FSP number

- **Location:** Platforms.tsx:50
- **Category:** Implementation Integrity
- **Impact:** Paraphrase of the approved sentence.
- **WCAG/Standard:** PRODUCT.md Positioning
- **Recommendation:** Use the FSCA constant.
- **Suggested command:** /impeccable clarify

#### [P3] Spinner not guarded for reduced motion

- **Location:** PlatformsHeroVisual.tsx:108, :155, :180
- **Category:** Accessibility
- **Impact:** Loader2 animate-spin has no motion-reduce variant.
- **WCAG/Standard:** WCAG 2.3.3 (AAA)
- **Recommendation:** Add motion-reduce:animate-none.
- **Suggested command:** /impeccable animate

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

- Live checkout and payout demos beside the steps.
- The demo iframe has a title and loads lazily.
- One h1, no skipped levels, no unnamed controls.

## Recommended Actions

1. **[P2] /impeccable adapt**: Several touch targets under 44px (PayFlowSections.tsx:150; demo chips)
2. **[P2] /impeccable optimize**: Images lack dimensions and lazy loading (Platforms hero visuals)
3. **[P2] /impeccable clarify**: FSCA sentence drops the FSP number (Platforms.tsx:50)
4. **[P3] /impeccable animate**: Spinner not guarded for reduced motion (PlatformsHeroVisual.tsx:108, :155, :180)
5. **/impeccable polish**: final pass once the fixes above are in.
