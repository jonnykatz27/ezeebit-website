---
target: "critique and audit all other pages that still require it: Store detail (iStore)"
p3_count: 1
total_score: 13
max_score: 20
p0_count: 0
p1_count: 1
p2_count: 2
target_path: "src/pages/StoreDetail.tsx"
timestamp: 2026-12-01T10-57-16Z
slug: src-pages-storedetail-tsx
---
# Audit: Store detail (iStore) (/resources/stores/istore)

Audited in one batch with the other pages in "Blog and directory". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | Breadcrumb targets 39x16 and 104x20; "STEP n" 4.55:1 |
| 2 | Performance | 3 | Hero is lazy above the fold; one image without dimensions; Pexels fallback |
| 3 | Theming | 3 | 0 hard-coded colours |
| 4 | Responsive Design | 2 | Sticky "Visit Store" button covers text at 375 |
| 5 | Implementation Integrity | 2 | No stage; "instant" at :47 and :178; boilerplate copy |
| | **Total** | **13/20** | **Acceptable** |

### Implementation Integrity Verdict

Partial. The brochure template pulls the page off the system and leaves the holder's till-side questions unanswered.

Deterministic evidence: Source scan: nothing detected in StoreDetail.tsx. URL scans: 3 findings at 1440 (2 warnings including line-length on the About text, 89 to 93 characters at 768px wide) and 2 advisories at 390 (exit 0).

### Executive Summary

- Audit Health Score: **13/20** (Acceptable)
- Issues found: P0 0, P1 1, P2 2, P3 1
- Top issues: [P1] Sticky button covers content on phones; [P2] Hero image is lazy above the fold; [P2] Small breadcrumb targets
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P1] Sticky button covers content on phones

- **Location:** StoreDetail.tsx:294-304
- **Category:** Responsive Design
- **Impact:** A fixed 148x50 "Visit Store" button sat over the About paragraph, the "How to pay" heading and the section lead at three scroll positions; no space is reserved under it.
- **WCAG/Standard:** WCAG 1.4.10 (reflow)
- **Recommendation:** Reserve bottom padding or make it inline.
- **Suggested command:** /impeccable adapt

#### [P2] Hero image is lazy above the fold

- **Location:** StoreDetail.tsx:141
- **Category:** Performance
- **Impact:** It sits 211px from the top and is the likely largest-contentful-paint image; it was blank in one capture.
- **WCAG/Standard:** -
- **Recommendation:** Use loading="eager" with fetchpriority="high".
- **Suggested command:** /impeccable optimize

#### [P2] Small breadcrumb targets

- **Location:** StoreDetail.tsx:100-103
- **Category:** Responsive Design
- **Impact:** 39x16 and 104x20 at 375 wide.
- **WCAG/Standard:** WCAG 2.5.8
- **Recommendation:** Raise the hit area.
- **Suggested command:** /impeccable adapt

#### [P3] Unannounced new-tab links

- **Location:** StoreDetail.tsx
- **Category:** Accessibility
- **Impact:** Two "Visit Store" links open a new tab without saying so.
- **WCAG/Standard:** WCAG G201 (advisory)
- **Recommendation:** Add NewTab text.
- **Suggested command:** /impeccable harden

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

- No horizontal overflow at any width.
- Focus is visible on the back link, breadcrumb and both CTAs.

## Recommended Actions

1. **[P1] /impeccable adapt**: Sticky button covers content on phones (StoreDetail.tsx:294-304)
2. **[P2] /impeccable optimize**: Hero image is lazy above the fold (StoreDetail.tsx:141)
3. **[P2] /impeccable adapt**: Small breadcrumb targets (StoreDetail.tsx:100-103)
4. **[P3] /impeccable harden**: Unannounced new-tab links (StoreDetail.tsx)
5. **/impeccable polish**: final pass once the fixes above are in.
