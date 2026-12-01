---
target: "critique and audit all other pages that still require it: Where to Spend"
p3_count: 1
total_score: 12
max_score: 20
p0_count: 0
p1_count: 1
p2_count: 3
title: "Where to spend crypto in South Africa | Ezeebit"
target_path: "src/pages/WhereToSpend.tsx"
timestamp: 2026-12-01T10-57-15Z
slug: src-pages-wheretospend-tsx
---
# Audit: Where to Spend (/resources/where-to-spend)

Audited in one batch with the other pages in "Blog and directory". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | 24 "More Information" and 24 "View Store" links that name no store; placeholder 2.54:1 |
| 2 | Performance | 2 | About 3.0 MB of images, up to 6.4x oversized, no dimensions (all lazy) |
| 3 | Theming | 3 | 0 hard-coded colours |
| 4 | Responsive Design | 3 | No overflow; 3 of 11 chips visible at 375; cards run about 11,000px |
| 5 | Implementation Integrity | 2 | Stale and unapproved store copy; off-system labels |
| | **Total** | **12/20** | **Acceptable** |

### Implementation Integrity Verdict

Partial. A strong hero and real photography over a wall of identical buttons that does not answer a crypto holder's questions.

Deterministic evidence: Source scan: nothing detected in WhereToSpend.tsx. URL scans: 4 findings at 1440 (3 warnings: low-contrast on the search placeholder, hero kicker, radial-halo; 1 advisory) and 5 at 390. The live overlay reported the same 4 (hero-eyebrow-chip, low-contrast placeholder 2.5:1, straggler, radial-halo).

### Executive Summary

- Audit Health Score: **12/20** (Acceptable)
- Issues found: P0 0, P1 1, P2 3, P3 1
- Top issues: [P1] Repeated, unnamed link text; [P2] Filter bar hides most of its options; [P2] About 3.0 MB of images for 382x192 slots
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P1] Repeated, unnamed link text

- **Location:** WhereToSpend.tsx:147-162
- **Category:** Accessibility
- **Impact:** 24 "More Information" and 24 "View Store" links, none naming the store; "View Store" opens a new tab signalled only by an icon.
- **WCAG/Standard:** WCAG 2.4.4 (A)
- **Recommendation:** Name each link or make the whole card the link.
- **Suggested command:** /impeccable clarify

#### [P2] Filter bar hides most of its options

- **Location:** WhereToSpend.tsx:49-75
- **Category:** Responsive Design
- **Impact:** 5 of 11 chips off-screen at 1440, including "Fashion & Apparel" (13 of 24 stores), 3 of 11 visible at 375; the scrollbar is hidden (:56); no aria-pressed; counts static; chips 32px tall.
- **WCAG/Standard:** WCAG 2.5.8 passes; 4.1.2
- **Recommendation:** Wrap to rows or add an edge fade; add aria-pressed.
- **Suggested command:** /impeccable adapt

#### [P2] About 3.0 MB of images for 382x192 slots

- **Location:** WhereToSpend.tsx:118-128
- **Category:** Performance
- **Impact:** tintswalo-store.webp 1920x1280 (393 KB), scoin-store.webp 1981x1486 (289 KB), diesel-store.webp 2436x1308 (6.4x); none with width/height; Pexels fallback hotlink (:126).
- **WCAG/Standard:** -
- **Recommendation:** Resize to about 2x display size; add dimensions; self-host the fallback.
- **Suggested command:** /impeccable optimize

#### [P2] Placeholder fails contrast; heading level skipped

- **Location:** PageHero.tsx:19-26; WhereToSpend.tsx:89, :105
- **Category:** Accessibility
- **Impact:** Placeholder 2.54:1; the empty-state h3 follows the h1.
- **WCAG/Standard:** WCAG 1.4.3, 1.3.1
- **Recommendation:** Darken the placeholder; render the h2 always.
- **Suggested command:** /impeccable harden

#### [P3] Stale and unapproved store copy

- **Location:** stores.ts:55-56, :279
- **Category:** Implementation Integrity
- **Impact:** "Instant" in the Sunbet entry; Ritual still a "limited-time pop-up".
- **WCAG/Standard:** PRODUCT.md Undecided
- **Recommendation:** Update from the data owner.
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

- Keyboard use works: Enter on "Electronics" filtered to one card with a visible focus outline.
- No console errors; the empty state is well made.

## Recommended Actions

1. **[P1] /impeccable clarify**: Repeated, unnamed link text (WhereToSpend.tsx:147-162)
2. **[P2] /impeccable adapt**: Filter bar hides most of its options (WhereToSpend.tsx:49-75)
3. **[P2] /impeccable optimize**: About 3.0 MB of images for 382x192 slots (WhereToSpend.tsx:118-128)
4. **[P2] /impeccable harden**: Placeholder fails contrast; heading level skipped (PageHero.tsx:19-26; WhereToSpend.tsx:89, :105)
5. **[P3] /impeccable clarify**: Stale and unapproved store copy (stores.ts:55-56, :279)
6. **/impeccable polish**: final pass once the fixes above are in.
