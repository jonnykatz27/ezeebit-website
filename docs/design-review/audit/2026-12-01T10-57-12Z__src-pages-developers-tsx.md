---
target: "critique and audit all other pages that still require it: Developers"
p3_count: 3
total_score: 12
max_score: 20
p0_count: 0
p1_count: 1
p2_count: 4
target_path: "src/pages/Developers.tsx"
timestamp: 2026-12-01T10-57-12Z
slug: src-pages-developers-tsx
---
# Audit: Developers (/developers)

Audited in one batch with the other pages in "Pricing and Developers". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | Environment switch 2.15:1 and 2.54:1; tabs without roles or arrow keys; copy buttons unnamed |
| 2 | Performance | 3 | Nine coin logos below the fold not lazy (dimensions set); no heavy imports |
| 3 | Theming | 3 | 0 hard-coded colours; status colours are not DESIGN.md's tokens |
| 4 | Responsive Design | 2 | No overflow, but 3 of 6 tabs hidden at 375 and 20px-tall copy buttons |
| 5 | Implementation Integrity | 2 | Samples contradict each other; label drift |
| | **Total** | **12/20** | **Acceptable** |

### Implementation Integrity Verdict

Partial. Strong content, but the page's key controls fail contrast and keyboard patterns, and several sample details contradict each other.

Deterministic evidence: Source scan: 5 advisories, all design-system-font-size (:18 13px code, :647 11px badge, :890 13px, :894 11px, :899 13px; true positives). URL scans: 16 findings at 1440 (low-contrast 7, straggler 4, undersized 2, tiny-text, hero kicker, radial-halo) and 19 at 390. The detector missed the Live-state contrast fail (2.54:1); it only reads the default UAT state.

### Executive Summary

- Audit Health Score: **12/20** (Acceptable)
- Issues found: P0 0, P1 1, P2 4, P3 3
- Top issues: [P1] Environment switch fails contrast and exposes no state; [P2] Badge and caption contrast; [P2] Endpoint tabs: no roles or arrow keys; half hidden at 375
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P1] Environment switch fails contrast and exposes no state

- **Location:** Developers.tsx:554-573
- **Category:** Accessibility
- **Impact:** UAT is white on #F59E0B (2.15:1) and Live white on #10B981 (2.54:1); neither button has aria-pressed and the "Environment:" text is not tied to the group, so the selected state is shown by colour alone.
- **WCAG/Standard:** WCAG 1.4.3 (AA), 4.1.2 (A)
- **Recommendation:** Use Blue Dark or Settled Green #047857 fills, add aria-pressed and a group label.
- **Suggested command:** /impeccable harden

#### [P2] Badge and caption contrast

- **Location:** Developers.tsx:708, :767, :647, :841
- **Category:** Accessibility
- **Impact:** POST and "code 200" badges 3.77:1 (12px); "N endpoints" badge 4.39:1 (11px); hierarchy caption 4.2:1.
- **WCAG/Standard:** WCAG 1.4.3 (AA)
- **Recommendation:** Darken text or background to reach 4.5:1.
- **Suggested command:** /impeccable colorize

#### [P2] Endpoint tabs: no roles or arrow keys; half hidden at 375

- **Location:** Developers.tsx:680-695
- **Category:** Accessibility / Responsive
- **Impact:** Buttons use aria-pressed with no tablist, tab or tabpanel roles and no arrow keys; 696px of tabs in a 351px bar with the scrollbar hidden; tabs are 40px tall.
- **WCAG/Standard:** WCAG 2.1.1, 4.1.2
- **Recommendation:** Reuse the homepage tab pattern; 3x2 grid on phones.
- **Suggested command:** /impeccable adapt

#### [P2] Copy buttons: unnamed, silent on failure, small

- **Location:** Developers.tsx:743-750, :771-778, :505-507
- **Category:** Accessibility
- **Impact:** Both named "Copy"; "Copied!" appears for 2 seconds with no live region; failure only logs console.error; buttons are 55x20.
- **WCAG/Standard:** WCAG 4.1.3, 2.5.8
- **Recommendation:** Name them, add aria-live, show a failure message.
- **Suggested command:** /impeccable harden

#### [P2] Unannounced new-tab links

- **Location:** Developers.tsx:535-653
- **Category:** Accessibility
- **Impact:** 12 links in the main content (Get API keys x2, Full documentation x2, 6 product cards, Read the reference, Merchant & store) open a new tab without saying so; the card icon is opacity-0 until hover.
- **WCAG/Standard:** WCAG G201 (advisory)
- **Recommendation:** Add the NewTab text; show the icon at rest.
- **Suggested command:** /impeccable harden

#### [P3] Off-ramp type sizes

- **Location:** Developers.tsx:18, :647, :890, :894, :899
- **Category:** Implementation Integrity
- **Impact:** 11px and 13px text; the DESIGN.md ramp has no code step.
- **WCAG/Standard:** DESIGN.md type ramp
- **Recommendation:** Add a code step to DESIGN.md or use 12px and 14px.
- **Suggested command:** /impeccable typeset

#### [P3] Status colours are not the design tokens

- **Location:** Developers.tsx:554-573; DevelopersHeroVisual.tsx:12-14, :71
- **Category:** Theming
- **Impact:** warning-500, success-500 and success-600 stand in for Soon Amber #B45309 and Settled Green #047857; raw sky, emerald, amber and orange scales in the hero visual.
- **WCAG/Standard:** DESIGN.md colours
- **Recommendation:** Use the documented status tokens.
- **Suggested command:** /impeccable colorize

#### [P3] Coin logos not lazy

- **Location:** Developers.tsx:888
- **Category:** Performance
- **Impact:** Nine logos about 4,700px down at 375 lack loading="lazy" (dimensions are set).
- **WCAG/Standard:** -
- **Recommendation:** Add loading="lazy".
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

- No contrast failures in the code samples (white on #111827 is 17.7:1).
- Visible focus indicator throughout; one h1, no skipped levels.
- Keyboard use works: Enter on Live switched the samples to api.ezeebit.com and Space activates tabs.
- The reduced-motion check covers the hero loops (heroKit.tsx:64-79).

## Recommended Actions

1. **[P1] /impeccable harden**: Environment switch fails contrast and exposes no state (Developers.tsx:554-573)
2. **[P2] /impeccable colorize**: Badge and caption contrast (Developers.tsx:708, :767, :647, :841)
3. **[P2] /impeccable adapt**: Endpoint tabs: no roles or arrow keys; half hidden at 375 (Developers.tsx:680-695)
4. **[P2] /impeccable harden**: Copy buttons: unnamed, silent on failure, small (Developers.tsx:743-750, :771-778, :505-507)
5. **[P2] /impeccable harden**: Unannounced new-tab links (Developers.tsx:535-653)
6. **[P3] /impeccable typeset**: Off-ramp type sizes (Developers.tsx:18, :647, :890, :894, :899)
7. **[P3] /impeccable colorize**: Status colours are not the design tokens (Developers.tsx:554-573; DevelopersHeroVisual.tsx:12-14, :71)
8. **[P3] /impeccable optimize**: Coin logos not lazy (Developers.tsx:888)
9. **/impeccable polish**: final pass once the fixes above are in.
