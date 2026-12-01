---
target: "critique and audit all other pages that still require it: OTC desk"
p3_count: 1
total_score: 13
max_score: 20
p0_count: 0
p1_count: 0
p2_count: 3
target_path: "src/pages/OTC.tsx"
timestamp: 2026-12-01T10-57-12Z
slug: src-pages-otc-tsx
---
# Audit: OTC desk (/otc)

Audited in one batch with the other pages in "Product pages". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | Two unannounced new-tab links |
| 2 | Performance | 2 | 10 images, none lazy, 6 without dimensions |
| 3 | Theming | 3 | No hard-coded colours |
| 4 | Responsive Design | 3 | No overflow; no main target under 44px |
| 5 | Implementation Integrity | 2 | Desk product sold through self-serve sign-up; no licence mention |
| | **Total** | **13/20** | **Acceptable** |

### Implementation Integrity Verdict

Partial. The page promises a conversation and delivers a sign-up button. Its superlatives ("Deep liquidity", "Institutional-grade") are unverified.

Deterministic evidence: Source scan: nothing detected in OTC.tsx. URL scans: 13 findings at 1440 (icon-tile-stack 6, low-contrast 2, undersized, hero kicker, straggler 2, radial-halo) and 8 at 390. The low-contrast hits (4.4:1, and 3.4:1 on the "0.12%" tick) are inside the hero illustration.

### Executive Summary

- Audit Health Score: **13/20** (Acceptable)
- Issues found: P0 0, P1 0, P2 3, P3 1
- Top issues: [P2] Unannounced new-tab links; [P2] Images lack dimensions and lazy loading; [P2] Wrong door for a desk product
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P2] Unannounced new-tab links

- **Location:** OTC.tsx:97, :214
- **Category:** Accessibility
- **Impact:** Both sign-up links open a new tab without saying so.
- **WCAG/Standard:** WCAG G201 (advisory)
- **Recommendation:** Add the NewTab sr-only text.
- **Suggested command:** /impeccable harden

#### [P2] Images lack dimensions and lazy loading

- **Location:** OTC page and hero visual
- **Category:** Performance
- **Impact:** 10 images, 0 lazy, 6 without width/height.
- **WCAG/Standard:** -
- **Recommendation:** Add dimensions, lazy-load below the fold.
- **Suggested command:** /impeccable optimize

#### [P2] Wrong door for a desk product

- **Location:** OTC.tsx:97, :212
- **Category:** Implementation Integrity
- **Impact:** The primary button and closing both lead to self-serve sign-up while the FAQ says the desk starts with a conversation.
- **WCAG/Standard:** PRODUCT.md: steer major clients to sales
- **Recommendation:** Make Talk to the team the primary.
- **Suggested command:** /impeccable shape

#### [P3] Incidental low contrast in the hero illustration

- **Location:** OTCHeroVisual.tsx:139
- **Category:** Accessibility
- **Impact:** #059669 on #F3F3F3 is 3.4:1 on a 10px tick; #6B7280 on #F3F3F3 is 4.4:1. The illustration is role="img".
- **WCAG/Standard:** WCAG 1.4.3 (incidental text)
- **Recommendation:** Darken the tick to Settled Green #047857.
- **Suggested command:** /impeccable colorize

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

- The firm-quote hero with a dealer card is the most specific visual in the batch.
- Skeleton, headings and control names are sound.

## Recommended Actions

1. **[P2] /impeccable harden**: Unannounced new-tab links (OTC.tsx:97, :214)
2. **[P2] /impeccable optimize**: Images lack dimensions and lazy loading (OTC page and hero visual)
3. **[P2] /impeccable shape**: Wrong door for a desk product (OTC.tsx:97, :212)
4. **[P3] /impeccable colorize**: Incidental low contrast in the hero illustration (OTCHeroVisual.tsx:139)
5. **/impeccable polish**: final pass once the fixes above are in.
