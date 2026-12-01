---
target: "critique and audit all other pages that still require it: About"
p3_count: 1
total_score: 12
max_score: 20
p0_count: 0
p1_count: 2
p2_count: 2
target_path: "src/pages/About.tsx"
timestamp: 2026-12-01T10-57-13Z
slug: src-pages-about-tsx
---
# Audit: About (/resources/about)

Audited in one batch with the other pages in "Resources and company pages". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | 10px angel affiliations at 2.43:1; 11 unannounced new-tab links |
| 2 | Performance | 2 | 11 images below the fold, none lazy or dimensioned, up to 13.7x oversized |
| 3 | Theming | 3 | 0 hard-coded colours; arbitrary 10px sizes |
| 4 | Responsive Design | 3 | No overflow at any width |
| 5 | Implementation Integrity | 2 | Unapproved figures; duplicate React key |
| | **Total** | **12/20** | **Acceptable** |

### Implementation Integrity Verdict

Partial. The investor section is credible and well made, but the figures and wording around it are not all in PRODUCT.md, and the page logs a React error on every load.

Deterministic evidence: Source scan: 2 advisories (About.tsx:451 and :488, text-[10px], true positives; the text also measures 2.43:1). URL scans: 11 findings at 1440 (hero kicker, icon-tile-stack 7, straggler, radial-halo, content-hidden-at-rest as an error) and 8 at 390. The content-hidden-at-rest finding is unverified: About uses whileInView 18 times without once, and the browser pane was hidden (requestAnimationFrame at 0 fps), so the result was inconclusive; the live overlay did not report that rule.

### Executive Summary

- Audit Health Score: **12/20** (Acceptable)
- Issues found: P0 0, P1 2, P2 2, P3 1
- Top issues: [P1] Console error: duplicate key "2025"; [P1] Investor credits fail contrast; [P2] Heavy, undimensioned, eager images
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P1] Console error: duplicate key "2025"

- **Location:** About.tsx:244 (data :70, :75)
- **Category:** Implementation Integrity
- **Impact:** React logs "Encountered two children with the same key" on every load; list updates can misrender.
- **WCAG/Standard:** -
- **Recommendation:** Key by title or index.
- **Suggested command:** /impeccable harden

#### [P1] Investor credits fail contrast

- **Location:** About.tsx:451, :488
- **Category:** Accessibility
- **Impact:** 10px #9CA3AF on #F9FAFB is 2.43:1.
- **WCAG/Standard:** WCAG 1.4.3 (AA)
- **Recommendation:** Use 12px and #6B7280 or darker.
- **Suggested command:** /impeccable typeset

#### [P2] Heavy, undimensioned, eager images

- **Location:** About.tsx:143, :300, :353, :365, :390, :429, :474
- **Category:** Performance
- **Impact:** 11 images, 0 lazy, 0 with width/height, up to 13.7x oversized.
- **WCAG/Standard:** -
- **Recommendation:** Resize, add dimensions, lazy-load.
- **Suggested command:** /impeccable optimize

#### [P2] Unannounced new-tab links

- **Location:** About.tsx (11 links)
- **Category:** Accessibility
- **Impact:** External links open a new tab without saying so.
- **WCAG/Standard:** WCAG G201 (advisory)
- **Recommendation:** Add NewTab text.
- **Suggested command:** /impeccable harden

#### [P3] Possible content hidden when scrolled out of view

- **Location:** About.tsx (whileInView x18)
- **Category:** Implementation Integrity
- **Impact:** Without once, Framer Motion may fade content back to opacity 0 on scroll-out; flagged by the detector, unverified.
- **WCAG/Standard:** -
- **Recommendation:** Add viewport={{ once: true }} and re-scan in a visible pane.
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

- Real investor faces and named angels are the most credible moment in the group.
- One h1, no unnamed controls, visible focus.

## Recommended Actions

1. **[P1] /impeccable harden**: Console error: duplicate key "2025" (About.tsx:244 (data :70, :75))
2. **[P1] /impeccable typeset**: Investor credits fail contrast (About.tsx:451, :488)
3. **[P2] /impeccable optimize**: Heavy, undimensioned, eager images (About.tsx:143, :300, :353, :365, :390, :429, :474)
4. **[P2] /impeccable harden**: Unannounced new-tab links (About.tsx (11 links))
5. **[P3] /impeccable animate**: Possible content hidden when scrolled out of view (About.tsx (whileInView x18))
6. **/impeccable polish**: final pass once the fixes above are in.
