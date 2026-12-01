---
target: "critique and audit all other pages that still require it: Online"
p3_count: 1
total_score: 11
max_score: 20
p0_count: 0
p1_count: 2
p2_count: 2
target_path: "src/pages/Online.tsx"
timestamp: 2026-12-01T10-57-10Z
slug: src-pages-online-tsx
---
# Audit: Online (/online)

Audited in one batch with the other pages in "Product pages". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | Platform tabs expose no selected state; blurred panels stay in the accessibility tree |
| 2 | Performance | 2 | 22 images, none lazy, 17 without dimensions; a 362 KB logo at 32px |
| 3 | Theming | 3 | No hard-coded colours |
| 4 | Responsive Design | 3 | No overflow; platform tabs 36px tall |
| 5 | Implementation Integrity | 1 | Title, FAQ and hero contradict the Coming Soon panels |
| | **Total** | **11/20** | **Acceptable** |

### Implementation Integrity Verdict

Fail. The page asserts in three places, including FAQPage structured data, that three plugins exist, then blurs two of them as in development. A misleading-content problem, not a styling one.

Deterministic evidence: Source scan: nothing detected in Online.tsx. URL scans: 10 findings at 1440 (icon-tile-stack 4, hero kicker, tiny-text, low-contrast, nested-cards, straggler, radial-halo) and 6 at 390. The nested-cards hit is a false positive (the rows mock the real checkout list); the tiny-text and low-contrast hits are inside the hero illustration.

### Executive Summary

- Audit Health Score: **11/20** (Acceptable)
- Issues found: P0 0, P1 2, P2 2, P3 1
- Top issues: [P1] Tabs expose no state; blurred panels remain readable; [P1] Plugin availability contradicts itself; [P2] Unannounced new-tab links
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P1] Tabs expose no state; blurred panels remain readable

- **Location:** Online.tsx:133-143, :158-168
- **Category:** Accessibility
- **Impact:** Screen-reader users cannot tell which platform is selected and hear features for integrations marked in development.
- **WCAG/Standard:** WCAG 4.1.2 (A)
- **Recommendation:** Tab roles or aria-pressed with arrow keys; inert and aria-hidden on blurred panels.
- **Suggested command:** /impeccable harden

#### [P1] Plugin availability contradicts itself

- **Location:** Online.tsx:16, :79; OnlineHeroVisual.tsx:164
- **Category:** Implementation Integrity
- **Impact:** Title, FAQ data and hero logos say the plugins exist; the tabs say they are in development.
- **WCAG/Standard:** -
- **Recommendation:** Decide the truth, then align title, FAQ, hero and tabs.
- **Suggested command:** /impeccable clarify

#### [P2] Unannounced new-tab links

- **Location:** Online.tsx:100, :211 (YouTube "View Guide"), :323
- **Category:** Accessibility
- **Impact:** Three links open a new tab without saying so; only :202 does.
- **WCAG/Standard:** WCAG G201 (advisory)
- **Recommendation:** Add the NewTab sr-only text.
- **Suggested command:** /impeccable harden

#### [P2] Heavy eager images

- **Location:** OnlineHeroVisual.tsx:167; Online.tsx:179, :227
- **Category:** Performance
- **Impact:** woocommerce-logo.png is 840x859 and 362 KB at 32x32; magento-logo.png 800x800 and 86 KB; exchange logos 512x512 at 24 to 28px. 22 images, 0 lazy, 17 without dimensions.
- **WCAG/Standard:** -
- **Recommendation:** Resize to rendered size, add dimensions, lazy-load.
- **Suggested command:** /impeccable optimize

#### [P3] Redundant alt text

- **Location:** Online.tsx:172
- **Category:** Accessibility
- **Impact:** The platform logo alt repeats the heading beside it.
- **WCAG/Standard:** WCAG 1.1.1
- **Recommendation:** Use alt="".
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

- Skeleton, headings and control names are sound.
- The unavailable-integration state is handled visually, and the page has no console errors.

## Recommended Actions

1. **[P1] /impeccable harden**: Tabs expose no state; blurred panels remain readable (Online.tsx:133-143, :158-168)
2. **[P1] /impeccable clarify**: Plugin availability contradicts itself (Online.tsx:16, :79; OnlineHeroVisual.tsx:164)
3. **[P2] /impeccable harden**: Unannounced new-tab links (Online.tsx:100, :211 (YouTube "View Guide"), :323)
4. **[P2] /impeccable optimize**: Heavy eager images (OnlineHeroVisual.tsx:167; Online.tsx:179, :227)
5. **[P3] /impeccable polish**: Redundant alt text (Online.tsx:172)
6. **/impeccable polish**: final pass once the fixes above are in.
