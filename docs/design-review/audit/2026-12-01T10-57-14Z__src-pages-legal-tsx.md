---
target: "critique and audit all other pages that still require it: Legal"
p3_count: 1
total_score: 13
max_score: 20
p0_count: 0
p1_count: 3
p2_count: 0
target_path: "src/pages/Legal.tsx"
timestamp: 2026-12-01T10-57-14Z
slug: src-pages-legal-tsx
---
# Audit: Legal (/resources/legal)

Audited in one batch with the other pages in "Resources and company pages". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | Tab buttons expose no state; no anchors or table of contents |
| 2 | Performance | 4 | No images; one large page file |
| 3 | Theming | 3 | 0 hard-coded colours; arbitrary padding values |
| 4 | Responsive Design | 3 | No overflow; 19,729px tall on a phone |
| 5 | Implementation Integrity | 1 | An invented "Certified" status; off-system hero |
| | **Total** | **13/20** | **Acceptable** |

### Implementation Integrity Verdict

Fail. The page that a regulator reads is the least precise and most off-system one in the group.

Deterministic evidence: Source scan: nothing detected in Legal.tsx. URL scans: 61 findings at 1440 (line-length 50, straggler 11; exit 2) and 22 at 390 (straggler 21, low-contrast 1; exit 0, all advisory). The line-length findings are true: all 72 body paragraphs run over 80 characters, median 121, in a max-w-4xl column. The trust badges (#6B7280 on the gradient) measure 4.49:1 at 390 (borderline).

### Executive Summary

- Audit Health Score: **13/20** (Acceptable)
- Issues found: P0 0, P1 3, P2 0, P3 1
- Top issues: [P1] Tabs expose no state and do not write the hash; [P1] Line length and no way to navigate; [P1] An unapproved certification claim and paraphrased licence wording
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P1] Tabs expose no state and do not write the hash

- **Location:** Legal.tsx:790-806, :15-20
- **Category:** Accessibility
- **Impact:** Active tab is shown by colour only; the hash is read on load but never updated.
- **WCAG/Standard:** WCAG 4.1.2 (A)
- **Recommendation:** aria-pressed or tab roles; write the hash on change.
- **Suggested command:** /impeccable harden

#### [P1] Line length and no way to navigate

- **Location:** Legal.tsx:816
- **Category:** Responsive Design
- **Impact:** Median 121 characters per line across 72 paragraphs; 10,690px at 1440 and 19,729px at 390 with no table of contents.
- **WCAG/Standard:** WCAG 1.4.8 (AAA)
- **Recommendation:** Cap at 68ch; add a table of contents and clause anchors.
- **Suggested command:** /impeccable layout

#### [P1] An unapproved certification claim and paraphrased licence wording

- **Location:** Legal.tsx:30-31, :37-41, :673-674
- **Category:** Implementation Integrity
- **Impact:** FIC status "Certified"; "under the exemption"; the Compliance tab omits Kenya and Canada.
- **WCAG/Standard:** PRODUCT.md Positioning, Do not fabricate
- **Recommendation:** Rebuild with the approved sentences.
- **Suggested command:** /impeccable clarify

#### [P3] Trust badges borderline

- **Location:** Legal hero
- **Category:** Accessibility
- **Impact:** #6B7280 on the gradient is 4.49:1 at 390.
- **WCAG/Standard:** WCAG 1.4.3
- **Recommendation:** Use #4B5563.
- **Suggested command:** /impeccable colorize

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

- Skip link, landmarks, one h1, no overflow at any width.
- The Terms text is left as issued.

## Recommended Actions

1. **[P1] /impeccable harden**: Tabs expose no state and do not write the hash (Legal.tsx:790-806, :15-20)
2. **[P1] /impeccable layout**: Line length and no way to navigate (Legal.tsx:816)
3. **[P1] /impeccable clarify**: An unapproved certification claim and paraphrased licence wording (Legal.tsx:30-31, :37-41, :673-674)
4. **[P3] /impeccable colorize**: Trust badges borderline (Legal hero)
5. **/impeccable polish**: final pass once the fixes above are in.
