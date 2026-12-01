---
target: "critique and audit all other pages that still require it: Blog post template (Sunbet)"
p3_count: 0
total_score: 11
max_score: 20
p0_count: 0
p1_count: 3
p2_count: 3
target_path: "src/pages/BlogPost.tsx"
timestamp: 2026-12-01T10-57-15Z
slug: src-pages-blogpost-tsx
---
# Audit: Blog post template (Sunbet) (/blog/crypto-deposits-igaming-sunbet)

Audited in one batch with the other pages in "Blog and directory". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | Three share buttons without names; share icons 2.54:1; 9 of 10 new-tab links unannounced |
| 2 | Performance | 2 | Cover without dimensions; route chunk holds every post; 32 animations at load |
| 3 | Theming | 3 | 0 hard-coded colours |
| 4 | Responsive Design | 3 | No overflow; flat hierarchy at 390; heading rhythm collapsed |
| 5 | Implementation Integrity | 1 | 68%, 130+, 17 "instant" lines and paraphrased FSCA wording |
| | **Total** | **11/20** | **Acceptable** |

### Implementation Integrity Verdict

Fail. The claims that PRODUCT.md lists as unapproved appear throughout the post and its FAQ data, and the template has no stage.

Deterministic evidence: Source scan: 14 advisories, all design-system-font-size, all in BlogPost.tsx (text-[1.375rem] card h3s at :380, :384, :388, :392, :476, :480, :484, :488, :492, :496, :1002, :1006, :1010, :1014; true positives, 22px is off the ramp). URL scans: 35 findings at 1440 (line-length 19, heading-rhythm 8, plus warnings and advisories) and 26 at 390. Line length is true (median 106 characters); heading-rhythm is true and caused by the space-y-6 wrapper (:1287). No false positives found.

### Executive Summary

- Audit Health Score: **11/20** (Acceptable)
- Issues found: P0 0, P1 3, P2 3, P3 0
- Top issues: [P1] Share buttons have no accessible name; [P1] Unapproved and paraphrased claims; [P1] Body text runs about 106 characters per line
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P1] Share buttons have no accessible name

- **Location:** BlogPost.tsx:1241-1258, :1135
- **Category:** Accessibility
- **Impact:** Three icon-only buttons with no aria-label or title, SVGs not aria-hidden, opening window.open(..., "_blank") with no warning; the icons are #9CA3AF, 2.54:1 (3:1 needed).
- **WCAG/Standard:** WCAG 4.1.2 (A), 1.4.11
- **Recommendation:** Add aria-labels; darken the icons.
- **Suggested command:** /impeccable harden

#### [P1] Unapproved and paraphrased claims

- **Location:** BlogPost.tsx:296, :594, :892, :747, :864, :439, :621, :860
- **Category:** Implementation Integrity
- **Impact:** 68% cheaper (3), 130+ stores (2), "instant" (17 lines), FSCA wording paraphrased (4 places, plus appended clauses at :149 and :265).
- **WCAG/Standard:** PRODUCT.md Positioning and Undecided
- **Recommendation:** Copy pass with approved wording.
- **Suggested command:** /impeccable clarify

#### [P1] Body text runs about 106 characters per line

- **Location:** BlogPost.tsx:1280-1287
- **Category:** Responsive Design
- **Impact:** max-w-4xl with prose-lg; range 59 to 113 over 52 paragraphs (19 line-length findings).
- **WCAG/Standard:** WCAG 1.4.8 (AAA)
- **Recommendation:** Cap at about 68ch.
- **Suggested command:** /impeccable typeset

#### [P2] Heading rhythm collapsed

- **Location:** BlogPost.tsx:1287, e.g. :372
- **Category:** Implementation Integrity
- **Impact:** The space-y-6 wrapper overrides h2 mt-10 mb-4: computed 24px above and 0 below (8 findings).
- **WCAG/Standard:** -
- **Recommendation:** Remove the wrapper override.
- **Suggested command:** /impeccable layout

#### [P2] Off-ramp type sizes

- **Location:** BlogPost.tsx:380-1014, :372
- **Category:** Implementation Integrity
- **Impact:** 14 card h3s at 1.375rem, plus text-2xl, text-xl and text-sm.
- **WCAG/Standard:** DESIGN.md type ramp
- **Recommendation:** Use the Headline and Body steps.
- **Suggested command:** /impeccable typeset

#### [P2] Cover without dimensions; heavy route chunk

- **Location:** BlogPost.tsx:1268-1272
- **Category:** Performance
- **Impact:** h-auto cover with no width/height shifts layout; 1,326 lines hold every post body.
- **WCAG/Standard:** -
- **Recommendation:** Add dimensions; split posts by route.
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

- No console errors; focus is visible on the back link, share buttons and inline links.
- No horizontal overflow at 375, 768, 1024 or 1440.

## Recommended Actions

1. **[P1] /impeccable harden**: Share buttons have no accessible name (BlogPost.tsx:1241-1258, :1135)
2. **[P1] /impeccable clarify**: Unapproved and paraphrased claims (BlogPost.tsx:296, :594, :892, :747, :864, :439, :621, :860)
3. **[P1] /impeccable typeset**: Body text runs about 106 characters per line (BlogPost.tsx:1280-1287)
4. **[P2] /impeccable layout**: Heading rhythm collapsed (BlogPost.tsx:1287, e.g. :372)
5. **[P2] /impeccable typeset**: Off-ramp type sizes (BlogPost.tsx:380-1014, :372)
6. **[P2] /impeccable optimize**: Cover without dimensions; heavy route chunk (BlogPost.tsx:1268-1272)
7. **/impeccable polish**: final pass once the fixes above are in.
