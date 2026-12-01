---
target: the homepage
p3_count: 4
total_score: 14
max_score: 20
p0_count: 0
p1_count: 2
p2_count: 7
title: "Ezeebit | Crypto and stablecoin payment infrastructure"
target_path: "src/pages/Home.tsx"
timestamp: 2026-11-27T07-25-09Z
slug: src-pages-home-tsx
---
## Audit: the homepage (src/pages/Home.tsx)

### Audit Health Score

| # | Dimension | Score | Key Finding |
|---|---|---|---|
| 1 | Accessibility | 3 | Tour-tab sub-labels 3.2:1 and 3.9:1 (Home.tsx:747); moving logos and hero loop have no pause control |
| 2 | Performance | 3 | 23 KB gz chunk, demos prefetched, hero pauses off screen; Google tag on every host |
| 3 | Theming | 3 | Tokens throughout; 11px labels and 13/15px sizes off the scale |
| 4 | Responsive Design | 3 | No overflow at 375; solution cards break the phone compact-row rule; no visible action on phones for ~8,900px |
| 5 | Implementation Integrity | 2 | Unapproved "instant"/"no fee" in copy and demo; "Book a call" left over; illustrative "Live" on a scripted loop |
| **Total** | | **14/20** | **Good** |

### Implementation Integrity Verdict
Narrow fail. Coherent, product-specific system; the words fail: "instant" and "no fee" in page and demo, old close label. Detector: 0 primary source findings; page-scan primaries mostly DESIGN.md signature elements; real: tour-tab contrast and phone solution cards.

### Executive Summary
- Audit Health Score: 14/20 (Good)
- Issues: P0 0, P1 2, P2 7, P3 4

### Detailed Findings by Severity
- [P1] Unapproved "instant"/"no fee". Home.tsx:260, :263; CustomerAccountsDemo.tsx:207, :304, :307. Implementation Integrity. Remove (SOC 2 and payout countries kept per user). /impeccable clarify
- [P1] Tour-tab sub-label contrast 3.2:1 / 3.9:1 at 14px. Home.tsx:747. Accessibility. WCAG 1.4.3. White active, Fog idle. /impeccable polish
- [P2] No pause control for continuous motion. PartnerCarousel.tsx, HomeFlowVisual.tsx. Accessibility. WCAG 2.2.2. /impeccable animate
- [P2] Restart buttons ~4.35:1 at 11px. FlowDemo.tsx:186, PortalPanel.tsx:39. Accessibility. WCAG 1.4.3. Blue Dark, 12px. /impeccable polish
- [P2] Solution cards not compact rows on phones. Home.tsx:941-955. Responsive. /impeccable adapt
- [P2] 11px page labels vs 12px Label. Home.tsx:385, :428, :569, :984. Theming. /impeccable typeset
- [P2] "Book a call" label left over. Home.tsx:1225. Implementation Integrity. /impeccable clarify
- [P2] Google tag on every host. index.html:17-24. Performance/privacy. ezeebit.com only. /impeccable harden
- [P2] No visible action on phones for ~8,900px. Shared header. Responsive. /impeccable adapt
- [P3] Testimonial changes unannounced; stars label on a div. Home.tsx:1041-1060. Accessibility. /impeccable harden
- [P3] New-tab links unannounced (4). Home.tsx. Accessibility. WCAG 3.2.5. /impeccable harden
- [P3] Illustrative "Live" and "+5.2%" on a scripted loop. HomeFlowVisual.tsx:250, :281. Implementation Integrity. /impeccable clarify
- [P3] Two FAQ patterns; claims filter guards structured data only. Home.tsx:1140, FaqBlock.tsx, faqSchema.ts:7. Implementation Integrity. /impeccable harden

### Patterns & Systemic Issues
- Off-scale 11px labels and 13/15px text across page and demo frames.
- Claims live in page copy and demo scripts; only structured data is checked.

### Positive Findings
- Native details FAQ, labelled testimonial controls, global focus ring, skip link, one accurate hero description.
- Reduced motion respected; hero pauses off screen.
- 23 KB gz chunk; demos prefetched; lazy images sized.
- No hard-coded colours outside mockup token sets.

### Recommended Actions
1. [P1] /impeccable clarify: remove instant/no fee; relabel the close.
2. [P1] /impeccable polish: tour-tab contrast.
3. [P2] /impeccable typeset: 12px labels; Restart in Blue Dark.
4. [P2] /impeccable adapt: compact solution rows on phones; phone action bar (later).
5. [P2] /impeccable harden: Google tag on ezeebit.com only; testimonial live region; new-tab notes.
6. [P2] /impeccable animate: pause control (later).
7. /impeccable polish: final pass.
