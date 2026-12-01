---
target: "critique and audit all other pages that still require it: Sign-up"
p3_count: 1
total_score: 15
max_score: 20
p0_count: 0
p1_count: 0
p2_count: 2
target_path: "src/pages/SignUp.tsx"
timestamp: 2026-12-01T10-57-16Z
slug: src-pages-signup-tsx
---
# Audit: Sign-up (/signup)

Audited in one batch with the other pages in "Conversion pages and the 404". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | Contrast 4.55:1; three small inline links |
| 2 | Performance | 4 | 1.6 KB chunk, no images |
| 3 | Theming | 3 | 0 hard-coded colours |
| 4 | Responsive Design | 3 | No overflow at any width |
| 5 | Implementation Integrity | 2 | Gradient ground and shadowed card; generic |
| | **Total** | **15/20** | **Good** |

### Implementation Integrity Verdict

Partial. Technically trivial and clean; off-system and thin as a destination.

Deterministic evidence: Source scan: nothing detected in SignUp.tsx. URL scans: 1 advisory at 1440 and 2 at 390 (exit 0).

### Executive Summary

- Audit Health Score: **15/20** (Good)
- Issues found: P0 0, P1 0, P2 2, P3 1
- Top issues: [P2] Small inline links; [P2] Off-system surface; [P3] Straggler
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P2] Small inline links

- **Location:** SignUp.tsx:34-44
- **Category:** Responsive Design
- **Impact:** Three links are 16 to 18px tall in running text; they pass through the inline and spacing exceptions.
- **WCAG/Standard:** WCAG 2.5.8 passes
- **Recommendation:** Raise the line height of the paragraph.
- **Suggested command:** /impeccable adapt

#### [P2] Off-system surface

- **Location:** SignUp.tsx:17
- **Category:** Implementation Integrity
- **Impact:** A gradient ground and a shadowed card on a light surface.
- **WCAG/Standard:** DESIGN.md Flat Ground
- **Recommendation:** Rebuild on PageHero.
- **Suggested command:** /impeccable polish

#### [P3] Straggler

- **Location:** SignUp.tsx:19
- **Category:** Responsive Design
- **Impact:** "account" is left alone on a line at 1440.
- **WCAG/Standard:** -
- **Recommendation:** Add text-wrap: balance.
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

- One h1, no unnamed controls, no images, nothing to optimise.

## Recommended Actions

1. **[P2] /impeccable adapt**: Small inline links (SignUp.tsx:34-44)
2. **[P2] /impeccable polish**: Off-system surface (SignUp.tsx:17)
3. **[P3] /impeccable typeset**: Straggler (SignUp.tsx:19)
4. **/impeccable polish**: final pass once the fixes above are in.
