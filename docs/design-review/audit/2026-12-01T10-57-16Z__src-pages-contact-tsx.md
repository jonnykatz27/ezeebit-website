---
target: "critique and audit all other pages that still require it: Contact"
p3_count: 1
total_score: 13
max_score: 20
p0_count: 0
p1_count: 1
p2_count: 2
title: "Contact Ezeebit: phone, email, and WhatsApp"
target_path: "src/pages/Contact.tsx"
timestamp: 2026-12-01T10-57-16Z
slug: src-pages-contact-tsx
---
# Audit: Contact (/contact)

Audited in one batch with the other pages in "Conversion pages and the 404". The measurements come from the scanner sub-agents; the scores were set against the audit rubric from that evidence.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | Zendesk iframes persist after leaving the page with tabindex=0; two new-tab links unannounced |
| 2 | Performance | 3 | Third-party Zendesk (static.zdassets.com, ekr.zdassets.com) loads on idle or first interaction; no images |
| 3 | Theming | 3 | 0 hard-coded colours |
| 4 | Responsive Design | 3 | No overflow; the 64x64 launcher overlaps content at 375 |
| 5 | Implementation Integrity | 2 | "24/7 support" overstated; hype close; label drift |
| | **Total** | **13/20** | **Acceptable** |

### Implementation Integrity Verdict

Partial. The details are real and visible; the framing is generic and the chat widget leaks onto later pages.

Deterministic evidence: Source scan: nothing detected in Contact.tsx. URL scans: 8 findings at 1440 (5 warnings, 3 advisories; exit 2) and 7 at 390: hero eyebrow, icon-tile-stack x3 (48x48 tiles above the h3s, Contact.tsx:128-131), radial-halo, stragglers ("way." PageHero.tsx:113, "channels." Contact.tsx:113, "settlement." in the footer). All true by the rule. The live overlay reported the same 8.

### Executive Summary

- Audit Health Score: **13/20** (Acceptable)
- Issues found: P0 0, P1 1, P2 2, P3 1
- Top issues: [P1] Zendesk iframes stay after leaving /contact; [P2] Unannounced new-tab links; [P2] Chat launcher overlaps content on phones
- Recommended next steps: fix the P0 and P1 items first, then the shared-component fixes listed under Patterns, which clear the same issue on many pages at once.

### Detailed Findings by Severity

#### [P1] Zendesk iframes stay after leaving /contact

- **Location:** Contact.tsx:15-34, :41-44
- **Category:** Accessibility
- **Impact:** After client-side navigation to /book-a-call or /signup the "Close message" iframe (40x40, opacity 0) and the "Message from company" iframe (141x44) remain in the DOM with tabindex=0, adding invisible keyboard stops.
- **WCAG/Standard:** WCAG 2.4.3
- **Recommendation:** Remove all widget nodes on unmount.
- **Suggested command:** /impeccable harden

#### [P2] Unannounced new-tab links

- **Location:** Contact.tsx:70, :147, :175-178
- **Category:** Accessibility
- **Impact:** "Start a chat" (wa.me) and "Get started free" open a new tab without saying so.
- **WCAG/Standard:** WCAG G201 (advisory)
- **Recommendation:** Add NewTab text.
- **Suggested command:** /impeccable harden

#### [P2] Chat launcher overlaps content on phones

- **Location:** Contact page (Zendesk)
- **Category:** Responsive Design
- **Impact:** A fixed 64x64 launcher at (295, 732) overlaps content at 375; the "Close message" button is 40x40.
- **WCAG/Standard:** WCAG 2.5.8 passes
- **Recommendation:** Offset the launcher or load it only on request.
- **Suggested command:** /impeccable adapt

#### [P3] Hero name reads run together

- **Location:** PageHero.tsx:106-107
- **Category:** Accessibility
- **Impact:** The h1's accessible name reads "Get in touchwith our team".
- **WCAG/Standard:** WCAG 2.4.6
- **Recommendation:** Add a space between the spans.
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

- Real contact details are shown as text with hours and direct links.
- No console errors beyond the shared router warning.

## Recommended Actions

1. **[P1] /impeccable harden**: Zendesk iframes stay after leaving /contact (Contact.tsx:15-34, :41-44)
2. **[P2] /impeccable harden**: Unannounced new-tab links (Contact.tsx:70, :147, :175-178)
3. **[P2] /impeccable adapt**: Chat launcher overlaps content on phones (Contact page (Zendesk))
4. **[P3] /impeccable polish**: Hero name reads run together (PageHero.tsx:106-107)
5. **/impeccable polish**: final pass once the fixes above are in.
