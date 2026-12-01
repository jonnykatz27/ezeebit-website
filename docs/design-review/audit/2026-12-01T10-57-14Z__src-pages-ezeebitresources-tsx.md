---
target: "critique and audit all other pages that still require it: Ezeebit Resources (QR landing)"
p3_count: 2
total_score: 15
max_score: 20
p0_count: 0
p1_count: 0
p2_count: 1
target_path: "src/pages/EzeebitResources.tsx"
timestamp: 2026-12-01T10-57-14Z
slug: src-pages-ezeebitresources-tsx
---
# Audit: Ezeebit Resources (QR landing) (/ezeebit-resources)

Audited in one batch with the other pages in "Resources and company pages". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | No h2 (sections use p eyebrows); one unannounced new-tab link; contrast 5.81:1 |
| 2 | Performance | 3 | 12 above-the-fold images with dimensions; one 16.7x oversized |
| 3 | Theming | 3 | 0 hard-coded colours; two arbitrary sizes |
| 4 | Responsive Design | 3 | No overflow; no main target under 44px |
| 5 | Implementation Integrity | 3 | On-system, with small issues |
| | **Total** | **15/20** | **Good** |

### Implementation Integrity Verdict

Pass. The most on-system page in the group, built for its arrival context.

Deterministic evidence: Source scan: 2 advisories (EzeebitResources.tsx:70 text-[13px] and :71 text-[11px], true positives; the contrast is fine at 6.14:1). URL scans: 2 findings at 1440 (hero kicker, straggler) and 3 at 390.

### Executive Summary

- Audit Health Score: **15/20** (Good)
- Issues found: P0 0, P1 0, P2 1, P3 2
- Top issues: [P2] No h2 headings; [P3] Off-ramp type sizes; [P3] Inert tiles look tappable
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P2] No h2 headings

- **Location:** EzeebitResources.tsx:28, :48
- **Category:** Accessibility
- **Impact:** Sections are marked with styled paragraphs, so the heading outline has only an h1.
- **WCAG/Standard:** WCAG 1.3.1
- **Recommendation:** Use h2 for section titles.
- **Suggested command:** /impeccable harden

#### [P3] Off-ramp type sizes

- **Location:** EzeebitResources.tsx:70, :71
- **Category:** Implementation Integrity
- **Impact:** 13px and 11px text.
- **WCAG/Standard:** DESIGN.md type ramp
- **Recommendation:** Use 14px and 12px.
- **Suggested command:** /impeccable typeset

#### [P3] Inert tiles look tappable

- **Location:** EzeebitResources.tsx:66-74
- **Category:** Implementation Integrity
- **Impact:** Four "Pay from" tiles have button styling and no action.
- **WCAG/Standard:** -
- **Recommendation:** Remove the button affordance.
- **Suggested command:** /impeccable polish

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

- Uses the stage system and real coin and exchange marks.
- Images carry width and height.

## Recommended Actions

1. **[P2] /impeccable harden**: No h2 headings (EzeebitResources.tsx:28, :48)
2. **[P3] /impeccable typeset**: Off-ramp type sizes (EzeebitResources.tsx:70, :71)
3. **[P3] /impeccable polish**: Inert tiles look tappable (EzeebitResources.tsx:66-74)
4. **/impeccable polish**: final pass once the fixes above are in.
