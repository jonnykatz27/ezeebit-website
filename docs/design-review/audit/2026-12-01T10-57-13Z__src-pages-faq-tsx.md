---
target: "critique and audit all other pages that still require it: FAQ"
p3_count: 0
total_score: 14
max_score: 20
p0_count: 1
p1_count: 2
p2_count: 2
title: "Ezeebit FAQ: crypto payments, fees, and settlement"
target_path: "src/pages/FAQ.tsx"
timestamp: 2026-12-01T10-57-13Z
slug: src-pages-faq-tsx
---
# Audit: FAQ (/resources/faq)

Audited in one batch with the other pages in "Resources and company pages". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | 32 accordion buttons with aria-expanded but no aria-controls; count badges 3.45:1 and 3.91:1 |
| 2 | Performance | 4 | No images; small chunk |
| 3 | Theming | 3 | 0 hard-coded colours |
| 4 | Responsive Design | 3 | No overflow; the chip strip hides its scrollbar and chips are 40px tall |
| 5 | Implementation Integrity | 2 | A P0 crash on certain search text |
| | **Total** | **14/20** | **Good** |

### Implementation Integrity Verdict

Partial, with a P0. The structure is sound and the regulatory answer is verbatim-correct, but the search crashes the site. The audit score of 14 does not capture that; treat the crash as the headline.

Deterministic evidence: Source scan: nothing detected in FAQ.tsx. URL scans: 11 findings at both widths (low-contrast 3, straggler 2, icon-tile-stack 3, radial-halo, content-hidden-at-rest as an error, hero kicker). The first desktop run showed a transient dynamic-import script-error that cleared on rerun (false positive). The content-hidden-at-rest finding is unverified (5 whileInView, hidden pane). The detector did not find the P0 crash, which only shows when you type.

### Executive Summary

- Audit Health Score: **14/20** (Good)
- Issues found: P0 1, P1 2, P2 2, P3 0
- Top issues: [P0] Search text is used as a regular expression; [P1] Accordion has no aria-controls and questions are not headings; [P1] Count badges fail contrast; placeholder is faint
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P0] Search text is used as a regular expression

- **Location:** FAQ.tsx:287-290
- **Category:** Implementation Integrity
- **Impact:** Typing "+27", "(" or "*" throws and blanks the whole app; no error boundary.
- **WCAG/Standard:** -
- **Recommendation:** Escape the input; add an error boundary.
- **Suggested command:** /impeccable harden

#### [P1] Accordion has no aria-controls and questions are not headings

- **Location:** FAQ.tsx:367-370
- **Category:** Accessibility
- **Impact:** aria-expanded toggles correctly, but panels have no id or role and none of the 32 questions is a heading.
- **WCAG/Standard:** WCAG 1.3.1, 4.1.2
- **Recommendation:** Wrap questions in h3 and link buttons to panels.
- **Suggested command:** /impeccable harden

#### [P1] Count badges fail contrast; placeholder is faint

- **Location:** FAQ.tsx:344; PageHero.tsx:19-26
- **Category:** Accessibility
- **Impact:** #CCE3FA on #0074E4 is 3.45:1 and #6B7280 on #111111 is 3.91:1 at 12px; placeholder 2.54:1.
- **WCAG/Standard:** WCAG 1.4.3 (AA)
- **Recommendation:** Use white on Blue Dark; darken the placeholder.
- **Suggested command:** /impeccable colorize

#### [P2] Chip strip hides its scrollbar

- **Location:** FAQ.tsx:329
- **Category:** Responsive Design
- **Impact:** 1007px of chips in 351px at 375 with the scrollbar hidden; chips are 40px tall.
- **WCAG/Standard:** WCAG 2.5.8 passes
- **Recommendation:** Add an edge fade; raise to 44px.
- **Suggested command:** /impeccable adapt

#### [P2] Unannounced new-tab links

- **Location:** FAQ.tsx:492, :519
- **Category:** Accessibility
- **Impact:** Two links open a new tab without saying so.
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

- FSCA, Kenya and Canada sentences are word for word (FAQ.tsx:59).
- Enter and Space toggle aria-expanded; category chips use aria-pressed; visible focus.
- The empty state offers a reset.

## Recommended Actions

1. **[P0] /impeccable harden**: Search text is used as a regular expression (FAQ.tsx:287-290)
2. **[P1] /impeccable harden**: Accordion has no aria-controls and questions are not headings (FAQ.tsx:367-370)
3. **[P1] /impeccable colorize**: Count badges fail contrast; placeholder is faint (FAQ.tsx:344; PageHero.tsx:19-26)
4. **[P2] /impeccable adapt**: Chip strip hides its scrollbar (FAQ.tsx:329)
5. **[P2] /impeccable harden**: Unannounced new-tab links (FAQ.tsx:492, :519)
6. **/impeccable polish**: final pass once the fixes above are in.
