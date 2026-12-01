---
target: "critique and audit all other pages that still require it: Book a call"
p3_count: 1
total_score: 14
max_score: 20
p0_count: 0
p1_count: 2
p2_count: 3
title: "Book a call with the Ezeebit team"
target_path: "src/pages/BookCall.tsx"
timestamp: 2026-12-01T10-57-17Z
slug: src-pages-bookcall-tsx
---
# Audit: Book a call (/book-a-call)

Audited in one batch with the other pages in "Conversion pages and the 404". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | Placeholders 2.54:1; no inline errors; focus lost on the step change |
| 2 | Performance | 3 | Calendly iframe loads hidden at page open; 10.4 KB chunk |
| 3 | Theming | 3 | No hard-coded colours except the Calendly URL |
| 4 | Responsive Design | 3 | No overflow; all inputs 16px |
| 5 | Implementation Integrity | 3 | Coherent and product-specific; one false-error bug |
| | **Total** | **14/20** | **Good** |

### Implementation Integrity Verdict

Pass with gaps. The best-authored page in the group; its remaining problems are validation, focus and reassurance.

Deterministic evidence: Source scan: nothing detected in BookCall.tsx. No URL scan was run, by agreement, because the page loads Calendly's widget from calendly.com; the form and its markup were measured in the browser pane and the calendar step from source.

### Executive Summary

- Audit Health Score: **14/20** (Good)
- Issues found: P0 0, P1 2, P2 3, P3 1
- Top issues: [P1] No inline error wiring; [P1] Focus is dropped when the form step changes; [P2] Placeholders fail contrast
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P1] No inline error wiring

- **Location:** BookCall.tsx:207
- **Category:** Accessibility
- **Impact:** No aria-invalid, aria-describedby or inline error text; role="alert" is added in the same moment as its text, so announcement is unreliable; nine required fields carry no visual marker.
- **WCAG/Standard:** WCAG 3.3.1, 3.3.3, 4.1.3
- **Recommendation:** Validate on blur, wire errors to fields, keep a persistent live region.
- **Suggested command:** /impeccable harden

#### [P1] Focus is dropped when the form step changes

- **Location:** BookCall.tsx:129-131, :222
- **Category:** Accessibility
- **Impact:** On submit setSent unmounts the form while its button has focus and nothing calls focus() afterwards; "Edit details" does the same in reverse. Assessed from source (no submit allowed).
- **WCAG/Standard:** WCAG 2.4.3
- **Recommendation:** Move focus to the next step's heading.
- **Suggested command:** /impeccable harden

#### [P2] Placeholders fail contrast

- **Location:** BookCall.tsx:64, :186, :201
- **Category:** Accessibility
- **Impact:** "example.com" and the industry example are #9CA3AF on white, 2.54:1.
- **WCAG/Standard:** WCAG 1.4.3
- **Recommendation:** Use #6B7280.
- **Suggested command:** /impeccable colorize

#### [P2] Field focus indicator relies on a 1px border

- **Location:** BookCall.tsx:64
- **Category:** Accessibility
- **Impact:** focus:outline-none plus a ring at 30% of primary-500 is about 1.5:1; only the 1px border (4.55:1) carries the indicator.
- **WCAG/Standard:** WCAG 2.4.11
- **Recommendation:** Keep a 2px outline.
- **Suggested command:** /impeccable harden

#### [P2] False "Please check your details" for fast autofill

- **Location:** BookCall.tsx:125-127
- **Category:** Implementation Integrity
- **Impact:** A submit within the minimum fill time shows an error when nothing is wrong.
- **WCAG/Standard:** -
- **Recommendation:** Wait silently, then submit.
- **Suggested command:** /impeccable harden

#### [P3] Unguarded smooth scroll

- **Location:** BookCall.tsx:131; index.css:126
- **Category:** Accessibility
- **Impact:** scrollIntoView smooth ignores prefers-reduced-motion.
- **WCAG/Standard:** WCAG 2.3.3 (AAA)
- **Recommendation:** Use behavior: auto under reduced motion.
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

- Bot-trap field is aria-hidden, tabIndex -1 and skipped by a real 24-press Tab walk.
- Focus order follows the visual order; all inputs are 16px so iOS does not zoom.
- Correct autocomplete tokens; Calendly preconnect hints are set.

## Recommended Actions

1. **[P1] /impeccable harden**: No inline error wiring (BookCall.tsx:207)
2. **[P1] /impeccable harden**: Focus is dropped when the form step changes (BookCall.tsx:129-131, :222)
3. **[P2] /impeccable colorize**: Placeholders fail contrast (BookCall.tsx:64, :186, :201)
4. **[P2] /impeccable harden**: Field focus indicator relies on a 1px border (BookCall.tsx:64)
5. **[P2] /impeccable harden**: False "Please check your details" for fast autofill (BookCall.tsx:125-127)
6. **[P3] /impeccable animate**: Unguarded smooth scroll (BookCall.tsx:131; index.css:126)
7. **/impeccable polish**: final pass once the fixes above are in.
