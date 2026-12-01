---
target: "critique and audit all other pages that still require it: Resources hub"
p3_count: 2
total_score: 14
max_score: 20
p0_count: 0
p1_count: 1
p2_count: 2
title: "Guides, FAQs, and support for merchants | Ezeebit"
target_path: "src/pages/Resources.tsx"
timestamp: 2026-12-01T10-57-13Z
slug: src-pages-resources-tsx
---
# Audit: Resources hub (/resources)

Audited in one batch with the other pages in "Resources and company pages". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | Search placeholder 2.54:1 (shared); four identical "Read More" links; no live region |
| 2 | Performance | 4 | No images; small route chunk |
| 3 | Theming | 3 | 0 hard-coded colours |
| 4 | Responsive Design | 3 | No overflow; the Quick links cards render inline |
| 5 | Implementation Integrity | 1 | Invented "popular resources"; unreachable from the navigation |
| | **Total** | **14/20** | **Good** |

### Implementation Integrity Verdict

Fail. The technical basics are clean, but the page invents content, repeats the header menu and cannot be reached from the navigation.

Deterministic evidence: Source scan: nothing detected in Resources.tsx. URL scans: 9 findings at 1440 (hero kicker, low-contrast on the search placeholder, icon-tile-stack 5, straggler, radial-halo) and 11 at 390.

### Executive Summary

- Audit Health Score: **14/20** (Good)
- Issues found: P0 0, P1 1, P2 2, P3 2
- Top issues: [P1] No link to the hub from the header or footer; [P2] Quick links cards render as inline elements; [P2] Search placeholder and results are not announced
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P1] No link to the hub from the header or footer

- **Location:** Header.tsx:248-262; Footer.tsx:19-35
- **Category:** Implementation Integrity
- **Impact:** The page exists and is indexed but visitors cannot navigate to it.
- **WCAG/Standard:** -
- **Recommendation:** Add "Help centre" to the header menu and footer, or redirect.
- **Suggested command:** /impeccable distill

#### [P2] Quick links cards render as inline elements

- **Location:** Resources.tsx:252
- **Category:** Implementation Integrity
- **Impact:** a.card has computed display: inline, so the card styling does not lay out as a card.
- **WCAG/Standard:** -
- **Recommendation:** Add the block class.
- **Suggested command:** /impeccable layout

#### [P2] Search placeholder and results are not announced

- **Location:** PageHero.tsx:19-26; Resources.tsx:130, :188
- **Category:** Accessibility
- **Impact:** Placeholder 2.54:1 is the only visible label; "No guides match..." is not announced.
- **WCAG/Standard:** WCAG 1.4.3, 4.1.3
- **Recommendation:** Darken the placeholder, add a visible or sr-only label and a live region.
- **Suggested command:** /impeccable harden

#### [P3] Repeated link text

- **Location:** Resources.tsx:213-218
- **Category:** Accessibility
- **Impact:** Four "Read More" links with different targets.
- **WCAG/Standard:** WCAG 2.4.4
- **Recommendation:** Name each card's link.
- **Suggested command:** /impeccable clarify

#### [P3] New-tab and same-tab links

- **Location:** Resources.tsx:86-87, :284
- **Category:** Accessibility
- **Impact:** One external link opens a new tab unannounced; Merchant Portal and Status Page leave in the same tab.
- **WCAG/Standard:** WCAG G201 (advisory)
- **Recommendation:** Add NewTab text and a target where intended.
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

- Skip link, landmarks and focus indicators are present.
- Nothing hard-coded for colour.

## Recommended Actions

1. **[P1] /impeccable distill**: No link to the hub from the header or footer (Header.tsx:248-262; Footer.tsx:19-35)
2. **[P2] /impeccable layout**: Quick links cards render as inline elements (Resources.tsx:252)
3. **[P2] /impeccable harden**: Search placeholder and results are not announced (PageHero.tsx:19-26; Resources.tsx:130, :188)
4. **[P3] /impeccable clarify**: Repeated link text (Resources.tsx:213-218)
5. **[P3] /impeccable harden**: New-tab and same-tab links (Resources.tsx:86-87, :284)
6. **/impeccable polish**: final pass once the fixes above are in.
