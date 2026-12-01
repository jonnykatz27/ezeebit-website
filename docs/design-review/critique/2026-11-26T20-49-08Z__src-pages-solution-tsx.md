---
target: all the solutions pages
p3_count: 0
url: 
pr: 
p2_count: 2
total_score: 24
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 3
heuristics: [{"n":1,"score":3},{"n":2,"score":3},{"n":3,"score":3},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":3},{"n":8,"score":3},{"n":9,"score":3},{"n":10,"score":2}]
target_path: "src/pages/Solution.tsx"
timestamp: 2026-11-26T20-49-08Z
slug: src-pages-solution-tsx
---
Method: dual-agent (A: design-review sub-agent · B: detector sub-agent)

## Critique: the eight solutions pages (src/pages/Solution.tsx)

### Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | Demos and hero UI show state well; current solution not marked in the Solutions menu; "Get started free" opens another site in a new tab unannounced |
| 2 | Match System / Real World | 3 | Buyer language ("From the till to your bank"); "Book transfers", "whitelisted address", "Payout Gateway", "BSC" unexplained |
| 3 | User Control and Freedom | 3 | Demos restart, FAQs toggle; no jump from hero to demo or pricing |
| 4 | Consistency and Standards | 2 | "Talk to sales" (header) vs "Talk to the team" (page) for one /book-a-call; 48px and 36px section h2s on one page; FSCA sentence in three versions |
| 5 | Error Prevention | 2 | Large-trades close says "Sign up free" with no sign-up button; Sunbet cover says T+1 and "From 1%" |
| 6 | Recognition Rather Than Recall | 3 | /book-a-call re-asks the industry; chip descriptions only in title tooltips |
| 7 | Flexibility and Efficiency | n/a | One-visit persuasion page; no repeat tasks |
| 8 | Aesthetic and Minimalist Design | 3 | Disciplined; large-trades states the same three facts four times; gaming stacks ten near-identical cards |
| 9 | Error Recovery | 3 | Demo fallback after 4s and restart; mistyped /solutions/ URL 404 suggests In-store/Online/Pricing, not solutions |
| 10 | Help and Documentation | 2 | Three FAQs per page mostly repeat the cards; price, limits, jurisdictions, minimum OTC size unanswered |
| **Total** | | **24/36** | **Acceptable (67%)** |

Applicable maximum 36; heuristic 7 scored n/a.

### Design Specificity Verdict

**LLM assessment:** Half authored. Gaming and betting is its own page (operator language, working deposit checkout and payout claim, Sunbet story). The other seven are one data-filled template: split hero, "Why Ezeebit" over four equal cards, "How it works" with four steps beside a demo, three FAQs, dark close. The same SETTLE sentence is step 4 on five pages; gaming, trading and gateways share one hero visual; FAQ answers repeat the cards. The visual system is followed closely; the missing character is content (no sub-merchant API call on gateways, no multi-branch view on shops, end-user wallet missing on neobanks, none of PRODUCT.md's logos or testimonials).

**Deterministic scan:** Source scan: 0 primary, 74 advisory (72 design-system-font-size, 2 design-system-color), mostly inside Merchant Portal mockups with their own token set; PortalScreens is not rendered on these pages. Real: 11px labels at Solution.tsx:37 and :161 (DESIGN.md Label is 12px). Page scans (gaming, gateways, wallets, shops, large-trades at 1440x900 and 390x844): 159 findings, 89 primary. Caught beyond the design review: footer group-companies label #6B7280 on #111111 at 3.9:1, 10-11px (Footer.tsx:136, :139) on every page (WCAG AA failure); CustomerAccountsDemo.tsx:338 button at 4.0:1. False positives: radial-halo, icon-tile-stack, hero-eyebrow-chip, kicker-above-heading (DESIGN.md signature elements); nested-cards (gateways tree diagram); PageHero 3.25/3.75rem (responsive Display steps); FlowDemo.tsx:30 #000 (mask alpha).

**Visual overlays:** Injected; live in the [Human] tab on /solutions/gaming-and-betting (hero glow, hero kicker, "Pay-ins" eyebrow, footer contrast). Console: 4-8 findings per page; undercounts scroll-revealed content.

### Overall Impression

Disciplined, on-system, with the best possible proof embedded (real checkout, payout claim, ePOS, portal). Loses at the decision points: the close contradicts its buttons, regulation sits in the footer, proof points contradict each other. Biggest opportunity: make hero and close carry the trust and the right next step for each buyer.

### What's Working

1. The real product as proof, beside numbered steps.
2. Copy that respects a payments buyer: specific, checkable, no hype.
3. Two front doors that hold up; no horizontal overflow at 375px.

### Priority Issues

**[P1] The closing section contradicts its buttons, and big merchants have no sales path**
- Why it matters: Line chosen by s.group, not by the buttons. Online stores and shops say "or talk to us first" with no talk button; marketplaces and large trades say "Sign up free and pay only when money moves" above "Talk to the team". A multi-store COO's only sales route is the header button, hidden behind the burger on phones.
- Fix: Pick the line from the primary button; give merchant pages a sales button in the close; desk-specific line for large trades; one label for /book-a-call everywhere.
- Suggested command: /impeccable clarify

**[P1] The proof contradicts itself**
- Why it matters: Sunbet cover fact row says "ZAR T+1 Settlement" and "From 1%" vs same day and "1% or less"; "You never hold crypto" (solutions.ts:99) vs "How much crypto you hold is up to you" (:107); "Live with regulated operators" shows one; "instant" three times (:91, :269, :279), unapproved; wallets calls transfers free though customer-accounts pricing is unpublished; FSCA sentence paraphrased on gaming and gateways (gateways drops the FSP number).
- Fix: Rewrite those lines in src/lib/solutions.ts; crop the cover's fact row on this card.
- Suggested command: /impeccable clarify

**[P1] Regulation isn't where the decision happens**
- Why it matters: PageHero's trust slot is never filled by Solution.tsx; five pages say nothing about regulation in the body; licence number only in the footer.
- Fix: Fill the trust row on all eight pages with the exact FSCA sentence and "KYC/KYB, screening and Travel Rule handled".
- Suggested command: /impeccable shape

**[P2] Seven pages are one template with the nouns swapped**
- Why it matters: No proof beyond Sunbet; partner logos and homepage testimonials unused; six of eight pages give no price anchor; gateways promises payouts and never explains them; shops never mentions multiple stores.
- Fix: Per-solution proof module, pricing line, FAQs that add information, page-specific heroes for gateways and neobanks. New content, beyond polish.
- Suggested command: /impeccable shape, then /impeccable bolder

**[P2] The page ends quietly, and phones lose the action**
- Why it matters: FAQ heading (48px, three lines) outranks the closing heading (36px); gaming has no cta and falls back to "Ready when you are"; marketplaces' close repeats its H1; gaming runs about 9,000px on phones with no visible action between hero and close.
- Fix: FAQ heading to title size; write gaming and marketplaces closes; sticky phone action bar is adapt work.
- Suggested command: /impeccable layout, then /impeccable adapt

### Persona Red Flags

- Jordan (first-timer): "Talk to sales" vs "Talk to the team"; no "talk to us first" button on online stores; sign-up opens another site unannounced.
- Riley (stress tester): T+1 vs same day, "From 1%" vs "1% or less", "never hold" vs "up to you", "operators" with one example; large trades offers a sign-up that doesn't exist.
- Casey (mobile): ePOS demo keys 51x27px; hero-visual text about 6px; cover fact row unreadable at 343px; no action in thumb reach for most of the scroll.
- Head of payments, gaming operator: respects the demos; trust stalls on a paraphrased FSCA line in the fourth card, no price, T+1 in the only case study.
- COO, multi-store retailer: one till, no branches or consolidated settlement; no retailer logos; no sales button in the page body.

### Minor Observations

- "Check out more" and gateways diagram label at 11px (Label is 12px).
- Demo-variant "How it works" heading is a one-off 36px, not .section-title.
- "Why Ezeebit" and steps grids go four across at 1024px.
- Kicker repeats the headline on gaming, online stores and large trades.
- Wallets headings break at the hyphen ("first-/class", "cash-/out").
- On phones the "Check out more" chips come before the gateways diagram.
- Case-study card keeps 32px padding on phones.
- Gateways pricing answer: "volume pricing, based on their volumes".
- "Integrations take days, not months" isn't in PRODUCT.md's evidence.

### Questions to Consider

1. The demos are the one thing competitors can't copy. Why are they in section three instead of the hero?
2. If regulation is the proof, why does a visitor have to reach the footer to read FSP No. 53664?
3. Would four deep pages, one per buyer job, persuade better than eight template fills?
4. Should a 50-store retailer and a corner cafe land on the same "Get started free" page?

Run notes: A and B isolated; B's report arrived before A finished, synthesis began after A finished. Cached engine 0.1.31 (checksum match), telemetry off, no update check. Overlay helper stopped; git status unchanged. The site loads Google Tag Manager on every page (index.html:18), so the scanner's 16 page loads sent the site's own analytics hits.
