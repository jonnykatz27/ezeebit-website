---
target: all the solutions pages
p3_count: 4
total_score: 14
max_score: 20
p0_count: 0
p1_count: 3
p2_count: 6
target_path: "src/pages/Solution.tsx"
timestamp: 2026-11-26T20-54-44Z
slug: src-pages-solution-tsx
---
## Audit: the eight solutions pages (src/pages/Solution.tsx)

### Audit Health Score

| # | Dimension | Score | Key Finding |
|---|---|---|---|
| 1 | Accessibility | 3 | Footer group label 3.9:1 at 10-11px on every page (WCAG 1.4.3) |
| 2 | Performance | 3 | Lean (Solution chunk 2 KB gz); every page ships all six hero visuals and three demos (~16 KB gz) |
| 3 | Theming | 3 | Tokens throughout; 11px labels drift from the 12px Label token |
| 4 | Responsive Design | 3 | No overflow at 375; four-column grids squeeze at 1024; chips 36px tall |
| 5 | Implementation Integrity | 2 | Closing line keyed to the wrong field; unapproved claims in the data |
| **Total** | | **14/20** | **Good** |

### Implementation Integrity Verdict
Narrow fail until two fixes land. Coherent, product-specific system (tokens, shared section components, real demos, data-driven template, no hard-coded colours). Two verified failures make the output misleading: the closing line is chosen by s.group (Solution.tsx:223-227), not by its buttons; solutions.ts carries unapproved claims and contradictions. Source scan: 0 primary. Page-scan primaries mostly DESIGN.md signature elements (false positives); real: footer contrast, demo button contrast, tiny demo text.

### Executive Summary
- Audit Health Score: 14/20 (Good)
- Issues: P0 0, P1 3, P2 6, P3 4
- Top: closing line contradicts buttons; unapproved/contradicting claims; footer contrast 3.9:1; four-column grids at 1024px; demo button 4.0:1

### Detailed Findings by Severity
- [P1] Closing line keyed to the page group, not its buttons. Solution.tsx:223-227. Implementation Integrity. Derive from the primary button; Talk button on merchant closes. /impeccable clarify
- [P1] Unapproved and contradicting claims. solutions.ts:91, :99/:107, :108, :153, :225, :269, :279. Implementation Integrity. PRODUCT.md Brand Commitments. Rewrite (approved). /impeccable clarify
- [P1] Footer group label contrast 3.9:1 (#6B7280 on #111111, 10-11px). Footer.tsx:136, :139. Accessibility. WCAG 1.4.3. text-neutral-400 (7.4:1). /impeccable polish
- [P2] Four columns at 1024px. Solution.tsx:143, :198. Responsive. feature-grid xl:grid-cols-4. /impeccable layout
- [P2] One-off heading sizes. Solution.tsx:180 (36px How it works), FAQ 48px above 36px close (:223). Implementation Integrity. .section-title; title-scale FAQ heading. /impeccable layout
- [P2] 11px labels vs 12px Label token. Solution.tsx:37, :161. Theming. text-xs. /impeccable typeset
- [P2] Demo button 4.0:1 (#0074E3 on #E9F2FF). CustomerAccountsDemo.tsx:338. Accessibility. WCAG 1.4.3. Blue Dark #00509E (7.0:1). /impeccable polish
- [P2] FAQ accordion semantics: no aria-controls/id; questions not headings. FaqBlock.tsx:24-35. Accessibility. WCAG 4.1.2 / 1.3.1. /impeccable harden
- [P2] Two labels for /book-a-call. solutions.ts:81 vs Header.tsx:315, :357, :486. Implementation Integrity. "Talk to the team" everywhere. /impeccable clarify
- [P3] All six hero visuals and three demos bundled per page. Solution.tsx:11-21. Performance. Leave (pre-render). /impeccable optimize
- [P3] Sign-up opens a new tab unannounced. Solution.tsx:78. Accessibility. WCAG 3.2.5 (AAA). sr-only note. /impeccable harden
- [P3] Touch targets: chips 36px (Solution.tsx:164), ePOS keys 51x27px. Responsive. Pass 2.5.8, below 44px. /impeccable adapt
- [P3] Google Tag Manager on every page incl. localhost. index.html:18. Performance/privacy. Production only. /impeccable harden

### Patterns & Systemic Issues
- One-off type sizes where a token exists (36px section h2s; 11px labels in template, demo frames, footer).
- Copy built from flags (s.group) rather than from what it describes; marketplaces in businesses vs PRODUCT.md platforms.
- Legacy phone CSS (index.css:518-532) caps children of flex flex-col sm:flex-row gap-4 at 300px.

### Positive Findings
- Global :focus-visible ring and skip link; FAQ uses real buttons with aria-expanded.
- Reduced motion honoured globally (MotionConfig reducedMotion="user"); demos user-driven.
- Lean: 2 KB gz chunk, 1-4 KB hero visuals, lazy demo iframes with titles, 60 KB lazy WebP cover.
- No hard-coded colours in template or shared sections; alt text correct.

### Recommended Actions
1. [P1] /impeccable clarify: closing line from buttons, Talk button in merchant closes, claim rewrites, one sales label.
2. [P1] /impeccable polish: footer label to neutral-400.
3. [P2] /impeccable layout: xl four-column grids, section-title How it works, title-scale FAQ heading, 12px labels.
4. [P2] /impeccable harden: FAQ aria-controls and headings, demo button contrast, new-tab note.
5. [P3] /impeccable harden: GTM in production only (user's call).
6. /impeccable polish: final pass.
