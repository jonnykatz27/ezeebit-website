---
target: "critique and audit all other pages that still require it: In-store"
p3_count: 1
total_score: 11
max_score: 20
p0_count: 0
p1_count: 1
p2_count: 2
target_path: "src/pages/InStore.tsx"
timestamp: 2026-12-01T10-57-04Z
slug: src-pages-instore-tsx
---
# Audit: In-store (/in-store)

Audited in one batch with the other pages in "Product pages". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | Spec values 4.35:1 (InStore.tsx:190); three unannounced new-tab links |
| 2 | Performance | 2 | 20 images, none lazy, 16 without dimensions; a 6000x4800 image at 584px |
| 3 | Theming | 3 | No hard-coded colours; 9 arbitrary values |
| 4 | Responsive Design | 3 | No overflow at 375 to 1440; no target under 44px in the main content |
| 5 | Implementation Integrity | 1 | Legacy layout outside the system; one link, three labels |
| | **Total** | **11/20** | **Acceptable** |

### Implementation Integrity Verdict

Fail. The page reads as a different, older system: raster logos as headings, drop shadows on light ground, centred blocks under left-aligned heads, and a specifications table that does not specify anything. The detector's four icon-tile findings are the feature-card pattern DESIGN.md describes and are not the problem.

Deterministic evidence: Source scan: 1 advisory (InStore.tsx:360, 15px step text, off the type ramp; true positive). URL scans: 11 findings at 1440 (icon-tile-stack 4, undersized-ui-text 4, hero kicker, straggler, radial-halo) and 11 at 390 (undersized 6, straggler 2, low-contrast, kicker, radial-halo). The undersized and low-contrast hits are inside hero illustrations.

### Executive Summary

- Audit Health Score: **11/20** (Acceptable)
- Issues found: P0 0, P1 1, P2 2, P3 1
- Top issues: [P1] Spec values fail contrast; [P2] Unannounced new-tab links; [P2] Images: no lazy loading, no dimensions, heavy files
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P1] Spec values fail contrast

- **Location:** InStore.tsx:190
- **Category:** Accessibility
- **Impact:** Small blue values on #F9FAFB measure 4.35:1 at 16px semibold, so the specs are hard to read for low-vision users.
- **WCAG/Standard:** WCAG 1.4.3 (AA)
- **Recommendation:** Set spec values in Blue Dark (#00509E).
- **Suggested command:** /impeccable polish

#### [P2] Unannounced new-tab links

- **Location:** InStore.tsx:100, :282, :388
- **Category:** Accessibility
- **Impact:** Links to the merchant portal open a new tab without saying so.
- **WCAG/Standard:** WCAG G201 (advisory)
- **Recommendation:** Add the NewTab sr-only text used on the homepage.
- **Suggested command:** /impeccable harden

#### [P2] Images: no lazy loading, no dimensions, heavy files

- **Location:** InStore.tsx:123-313
- **Category:** Performance
- **Impact:** 20 images, 0 lazy, 16 without width/height. ezeebitpay-copy.webp is 6000x4800 (143 KB) shown at 584px; ezeebitpay-logo.png 1502x476 at 303x96.
- **WCAG/Standard:** -
- **Recommendation:** Resize assets, add dimensions, lazy-load below the fold.
- **Suggested command:** /impeccable optimize

#### [P3] Off-ramp type size

- **Location:** InStore.tsx:360
- **Category:** Implementation Integrity
- **Impact:** 15px on step text, below lg; 9 arbitrary values on the page.
- **WCAG/Standard:** DESIGN.md type ramp
- **Recommendation:** Use the Body step (1rem).
- **Suggested command:** /impeccable typeset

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

- Headings, alt text and control names are sound; one h1 and no skipped levels.
- Layout holds at 375, 768, 1024 and 1440 with no horizontal overflow.

## Recommended Actions

1. **[P1] /impeccable polish**: Spec values fail contrast (InStore.tsx:190)
2. **[P2] /impeccable harden**: Unannounced new-tab links (InStore.tsx:100, :282, :388)
3. **[P2] /impeccable optimize**: Images: no lazy loading, no dimensions, heavy files (InStore.tsx:123-313)
4. **[P3] /impeccable typeset**: Off-ramp type size (InStore.tsx:360)
5. **/impeccable polish**: final pass once the fixes above are in.
