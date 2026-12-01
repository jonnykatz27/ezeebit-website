---
target: "critique and audit all other pages that still require it: Careers"
p3_count: 1
total_score: 15
max_score: 20
p0_count: 0
p1_count: 0
p2_count: 2
target_path: "src/pages/Careers.tsx"
timestamp: 2026-12-01T10-57-13Z
slug: src-pages-careers-tsx
---
# Audit: Careers (/careers)

Audited in one batch with the other pages in "Resources and company pages". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | Contrast 4.83:1; two unannounced "View Full Role" links |
| 2 | Performance | 4 | No images |
| 3 | Theming | 3 | 0 hard-coded colours |
| 4 | Responsive Design | 3 | No overflow; no target under 44px in the main content |
| 5 | Implementation Integrity | 2 | FSCA paraphrased; "instantly hedged and settled"; six em dashes |
| | **Total** | **15/20** | **Good** |

### Implementation Integrity Verdict

Partial. A candid, specific page. The licence and speed claims need the approved wording.

Deterministic evidence: Source scan: nothing detected in Careers.tsx. URL scans: 10 findings at 1440 (hero kicker, line-length 1, straggler 2, icon-tile-stack 5, radial-halo) and 5 at 390. The line-length hit is true: median 87 characters, max 126, with 7 of 8 paragraphs over 80.

### Executive Summary

- Audit Health Score: **15/20** (Good)
- Issues found: P0 0, P1 0, P2 2, P3 1
- Top issues: [P2] Long lines; [P3] Repeated link text and unannounced new tab; [P2] Paraphrased licence and speed claims
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P2] Long lines

- **Location:** Careers.tsx:89
- **Category:** Responsive Design
- **Impact:** Median 87 and max 126 characters per line; 7 of 8 paragraphs exceed 80.
- **WCAG/Standard:** -
- **Recommendation:** Cap section-lead at about 68ch.
- **Suggested command:** /impeccable typeset

#### [P3] Repeated link text and unannounced new tab

- **Location:** Careers.tsx:209
- **Category:** Accessibility
- **Impact:** Two "View Full Role" links open a new tab without saying so.
- **WCAG/Standard:** WCAG 2.4.4, G201
- **Recommendation:** Name the role in each link.
- **Suggested command:** /impeccable clarify

#### [P2] Paraphrased licence and speed claims

- **Location:** Careers.tsx:48, :77, :90
- **Category:** Implementation Integrity
- **Impact:** "FSCA-regulated" and "instantly hedged and settled" are not the approved wording.
- **WCAG/Standard:** PRODUCT.md Positioning
- **Recommendation:** Use the FSCA constant; say "same day".
- **Suggested command:** /impeccable clarify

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

- No images, so nothing to optimise; chunk is small.
- Strong, specific voice.

## Recommended Actions

1. **[P2] /impeccable typeset**: Long lines (Careers.tsx:89)
2. **[P3] /impeccable clarify**: Repeated link text and unannounced new tab (Careers.tsx:209)
3. **[P2] /impeccable clarify**: Paraphrased licence and speed claims (Careers.tsx:48, :77, :90)
4. **/impeccable polish**: final pass once the fixes above are in.
