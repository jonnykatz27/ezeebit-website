---
target: "critique and audit all other pages that still require it: User Manual"
p3_count: 0
total_score: 12
max_score: 20
p0_count: 0
p1_count: 1
p2_count: 3
target_path: "src/pages/UserManual.tsx"
timestamp: 2026-12-01T10-57-14Z
slug: src-pages-usermanual-tsx
---
# Audit: User Manual (/resources/user-manual)

Audited in one batch with the other pages in "Resources and company pages". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | Tabs, the flow selector and the accordion expose no state; ticker 2.54:1 |
| 2 | Performance | 3 | Payments tab: 9 logos without dimensions, up to 16x oversized |
| 3 | Theming | 3 | 0 hard-coded colours |
| 4 | Responsive Design | 2 | 3 of 5 tabs hidden at 390; tabs 36px tall |
| 5 | Implementation Integrity | 2 | "Usually instant"; coin list disagrees with the FAQ |
| | **Total** | **12/20** | **Acceptable** |

### Implementation Integrity Verdict

Partial. A well-voiced manual that does not open where staff need it and hides most of its navigation on a phone.

Deterministic evidence: Source scan: nothing detected in UserManual.tsx. URL scans: 4 findings at 1440 (hero kicker, low-contrast, straggler, radial-halo) and 9 at 390 (straggler 5, low-contrast, unbalanced-heading, kicker, radial-halo).

### Executive Summary

- Audit Health Score: **12/20** (Acceptable)
- Issues found: P0 0, P1 1, P2 3, P3 0
- Top issues: [P1] Tabs, flow selector and accordion expose no state; [P2] Ticker text and placeholder fail contrast; [P2] Three of five tabs hidden at 390
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P1] Tabs, flow selector and accordion expose no state

- **Location:** UserManual.tsx:376-388, :513-524, :624-635
- **Category:** Accessibility
- **Impact:** Active state shown by colour or a rotated chevron only; confirmed at runtime for the tabs.
- **WCAG/Standard:** WCAG 4.1.2 (A)
- **Recommendation:** aria-pressed or tab roles; aria-expanded on the accordion.
- **Suggested command:** /impeccable harden

#### [P2] Ticker text and placeholder fail contrast

- **Location:** UserManual.tsx:560; PageHero.tsx:19-26
- **Category:** Accessibility
- **Impact:** Ticker 2.54:1 at 28px (needs 3:1); placeholder 2.54:1.
- **WCAG/Standard:** WCAG 1.4.3
- **Recommendation:** Darken both.
- **Suggested command:** /impeccable colorize

#### [P2] Three of five tabs hidden at 390

- **Location:** UserManual.tsx:372
- **Category:** Responsive Design
- **Impact:** The strip hides its scrollbar and tabs are 36px tall.
- **WCAG/Standard:** WCAG 2.5.8 passes
- **Recommendation:** Wrap into a grid or add an edge fade; raise to 44px.
- **Suggested command:** /impeccable adapt

#### [P2] Logos undimensioned and oversized; redundant alt

- **Location:** UserManual.tsx:307, :558
- **Category:** Performance
- **Impact:** The Payments tab loads 9 PNG logos up to 16x oversized with no width/height, and alt repeats the h3.
- **WCAG/Standard:** -
- **Recommendation:** Resize, add dimensions, alt="".
- **Suggested command:** /impeccable optimize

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

- Search shows a result count and offers support when nothing matches.
- Visible focus and no unnamed controls.

## Recommended Actions

1. **[P1] /impeccable harden**: Tabs, flow selector and accordion expose no state (UserManual.tsx:376-388, :513-524, :624-635)
2. **[P2] /impeccable colorize**: Ticker text and placeholder fail contrast (UserManual.tsx:560; PageHero.tsx:19-26)
3. **[P2] /impeccable adapt**: Three of five tabs hidden at 390 (UserManual.tsx:372)
4. **[P2] /impeccable optimize**: Logos undimensioned and oversized; redundant alt (UserManual.tsx:307, :558)
5. **/impeccable polish**: final pass once the fixes above are in.
