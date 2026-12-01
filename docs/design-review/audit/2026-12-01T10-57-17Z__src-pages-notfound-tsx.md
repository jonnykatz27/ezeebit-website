---
target: "critique and audit all other pages that still require it: 404"
p3_count: 2
total_score: 14
max_score: 20
p0_count: 0
p1_count: 0
p2_count: 1
target_path: "src/pages/NotFound.tsx"
timestamp: 2026-12-01T10-57-17Z
slug: src-pages-notfound-tsx
---
# Audit: 404 (/this-page-does-not-exist)

Audited in one batch with the other pages in "Conversion pages and the 404". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | The h1 is only "404"; ten icons without aria-hidden (inside named links) |
| 2 | Performance | 4 | 5.0 KB chunk, no images |
| 3 | Theming | 3 | 0 hard-coded colours |
| 4 | Responsive Design | 2 | The "404" h1 sits under the fixed header at 375 |
| 5 | Implementation Integrity | 2 | Gradient, shadow and 8px corners off the system |
| | **Total** | **14/20** | **Good** |

### Implementation Integrity Verdict

Partial. Small and clean, but off-system and visibly cut off on phones.

Deterministic evidence: Source scan: nothing detected in NotFound.tsx. URL scans: 2 advisories at 1440 and 3 at 390 (exit 0): stragglers ("exist." at NotFound.tsx:29, "settlement." and "53664" in the footer) and the shared kicker.

### Executive Summary

- Audit Health Score: **14/20** (Good)
- Issues found: P0 0, P1 0, P2 1, P3 2
- Top issues: [P2] The 404 heading sits under the header on phones; [P3] The h1 is only "404"; [P3] Decorative icons are not aria-hidden
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P2] The 404 heading sits under the header on phones

- **Location:** NotFound.tsx:16-24
- **Category:** Responsive Design
- **Impact:** At 375px the "404" h1 is at y=0 beneath the 56px fixed header because the page has no top offset (measured by the design reviewer).
- **WCAG/Standard:** -
- **Recommendation:** Add a top offset or use the PageHero stage.
- **Suggested command:** /impeccable adapt

#### [P3] The h1 is only "404"

- **Location:** NotFound.tsx:24
- **Category:** Accessibility
- **Impact:** The descriptive "Page not found" is an h2.
- **WCAG/Standard:** WCAG 2.4.6
- **Recommendation:** Put the words in the h1.
- **Suggested command:** /impeccable clarify

#### [P3] Decorative icons are not aria-hidden

- **Location:** NotFound.tsx
- **Category:** Accessibility
- **Impact:** Ten lucide icons without aria-hidden; each sits inside a link that already has a text name.
- **WCAG/Standard:** WCAG 1.1.1
- **Recommendation:** Add aria-hidden="true".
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

- No horizontal overflow at any width.
- Every suggestion link is a named control.

## Recommended Actions

1. **[P2] /impeccable adapt**: The 404 heading sits under the header on phones (NotFound.tsx:16-24)
2. **[P3] /impeccable clarify**: The h1 is only "404" (NotFound.tsx:24)
3. **[P3] /impeccable polish**: Decorative icons are not aria-hidden (NotFound.tsx)
4. **/impeccable polish**: final pass once the fixes above are in.
