---
target: "critique and audit all other pages that still require it: Pricing"
p3_count: 2
total_score: 15
max_score: 20
p0_count: 0
p1_count: 0
p2_count: 2
target_path: "src/pages/Pricing.tsx"
timestamp: 2026-12-01T10-57-12Z
slug: src-pages-pricing-tsx
---
# Audit: Pricing (/pricing)

Audited in one batch with the other pages in "Pricing and Developers". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | No contrast failures (lowest 4.55:1); four new-tab links in the main content unannounced |
| 2 | Performance | 4 | One lazy, dimensioned image; no heavy imports |
| 3 | Theming | 3 | 0 hard-coded colours in the page; one rgba shadow in PricingPlans |
| 4 | Responsive Design | 3 | No overflow at any width; the "In-store payments" link is 26px tall |
| 5 | Implementation Integrity | 2 | Label drift and unlisted claims; generic structure |
| | **Total** | **15/20** | **Good** |

### Implementation Integrity Verdict

Partial. Technically the cleanest page in the batch, but the structure (four plan cards, a generic close) could belong to any SaaS company, and three claims are not in PRODUCT.md.

Deterministic evidence: Source scan: 1 advisory (Pricing.tsx:65, 15px, off the ramp; PricingPlans.tsx uses 15px in 4 more places that were not scanned). URL scans: 5 findings at both widths (straggler 3, hero kicker, radial-halo). The overlay also reported a "line length too long" on the ePOS paragraph (PricingPlans.tsx:110, 688px at 15px, about 182 characters over 2 lines).

### Executive Summary

- Audit Health Score: **15/20** (Good)
- Issues found: P0 0, P1 0, P2 2, P3 2
- Top issues: [P2] Unannounced new-tab links; [P2] Off-ramp 15px text; [P3] Very long line
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P2] Unannounced new-tab links

- **Location:** PricingPlans.tsx:94; Pricing.tsx:97
- **Category:** Accessibility
- **Impact:** Start free (x2), Payout docs and Wallet docs open a new tab without saying so; only the header "Get started" does.
- **WCAG/Standard:** WCAG G201 (advisory)
- **Recommendation:** Add the NewTab sr-only text.
- **Suggested command:** /impeccable harden

#### [P2] Off-ramp 15px text

- **Location:** Pricing.tsx:65; PricingPlans.tsx (4 places)
- **Category:** Implementation Integrity
- **Impact:** The detector flags 15px on the "Every account includes" items.
- **WCAG/Standard:** DESIGN.md type ramp
- **Recommendation:** Use the 16px Body or 14px card step.
- **Suggested command:** /impeccable typeset

#### [P3] Very long line

- **Location:** PricingPlans.tsx:110
- **Category:** Responsive Design
- **Impact:** The ePOS paragraph runs about 182 characters over 2 lines at 1440.
- **WCAG/Standard:** -
- **Recommendation:** Cap the measure at about 68ch.
- **Suggested command:** /impeccable typeset

#### [P3] Stragglers

- **Location:** PricingPlans.tsx:84
- **Category:** Responsive Design
- **Impact:** "paying." and "wallet." are left alone on a line.
- **WCAG/Standard:** -
- **Recommendation:** Add text-wrap: pretty.
- **Suggested command:** /impeccable typeset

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

- No contrast failures (lowest text 4.55:1) and a visible 2px focus outline throughout.
- One h1, no skipped levels, the FAQ accordion has aria-expanded and aria-controls (FaqBlock.tsx:28-34).
- MotionConfig reducedMotion="user" covers the page.

## Recommended Actions

1. **[P2] /impeccable harden**: Unannounced new-tab links (PricingPlans.tsx:94; Pricing.tsx:97)
2. **[P2] /impeccable typeset**: Off-ramp 15px text (Pricing.tsx:65; PricingPlans.tsx (4 places))
3. **[P3] /impeccable typeset**: Very long line (PricingPlans.tsx:110)
4. **[P3] /impeccable typeset**: Stragglers (PricingPlans.tsx:84)
5. **/impeccable polish**: final pass once the fixes above are in.
