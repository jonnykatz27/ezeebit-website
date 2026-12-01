---
target: the homepage
p3_count: 0
url: 
pr: 
title: "Ezeebit | Crypto and stablecoin payment infrastructure"
total_score: 26
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 3
p2_count: 2
heuristics: [{"n":1,"score":3},{"n":2,"score":3},{"n":3,"score":3},{"n":4,"score":2},{"n":5,"score":3},{"n":6,"score":3},{"n":8,"score":3},{"n":9,"score":3},{"n":10,"score":3}]
target_path: "src/pages/Home.tsx"
timestamp: 2026-11-27T07-00-42Z
slug: src-pages-home-tsx
---
Method: dual-agent (A: design-review sub-agent · B: detector sub-agent)

## Critique: the homepage (src/pages/Home.tsx)

### Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | Tour state clear on desktop; phones don't name the Pay-ins channel; "Live" tag on a scripted hero loop |
| 2 | Match System / Real World | 3 | Platform buyers fine; merchants meet "MPC wallets on SOC 2 audited infrastructure", "book transfers"; "Stablecoin" never explained |
| 3 | User Control and Freedom | 3 | Demos restart, Escape closes menus; carousel and hero have no pause control without OS reduced motion |
| 4 | Consistency and Standards | 2 | Close says "Book a call" vs "Talk to the team"; "Get Started" vs "Get started free"; four heading sizes |
| 5 | Error Prevention | 3 | Demos guard well; "Global" reads as a fourth market; primary button sends major clients to self-serve |
| 6 | Recognition Rather Than Recall | 3 | In-store/online demos behind a menu; Solutions cards don't look clickable; quotes hidden in a carousel |
| 7 | Flexibility and Efficiency | n/a | One-visit persuasion page |
| 8 | Aesthetic and Minimalist Design | 3 | Disciplined craft; 12 sections repeat chargebacks, settlement, pricing |
| 9 | Error Recovery | 3 | Demo states explain themselves; failed demo frame stays blank after 4s, no retry |
| 10 | Help and Documentation | 3 | 12-question FAQ; regulation is question 10 of 12 |
| **Total** | | **26/36** | **Good (72%)** |

Applicable maximum 36; heuristic 7 scored n/a.

### Design Specificity Verdict

LLM assessment: Top third is Ezeebit-only (hero mechanism: pay-ins in, one portal balance cycling ZAR/KES/NGN/USD, USDT payouts out; live product tour). From Solutions down: logo carousel, "Backed by leading investors.", five-star testimonial carousel, three security cards, pricing box, 12-question FAQ. Licence never in the body; Sunbet a moving logo; angels behind a link; "700+ wallets" unused; "Stablecoin payments, made Ezee." is the "X, made easy" template.

Deterministic scan: CLI (11 files): 0 primary, 106 advisory (102 font-size, 4 colour), mostly mockups with the portal's own tokens (PortalScreens 30, CustomerAccountsDemo 29, HomeFlowVisual 18). Real: 11px page text (Home.tsx:385, :428, :569, :984; Restart buttons) vs 12px Label; off-ramp 13/15px. URL: 33 at 1440 (27 primary), 28 at 390 (21 primary). Detector-only: tour-tab sub-label contrast 3.2:1 and 3.9:1 (Home.tsx:747). Agreement: solution cards not compact rows on phones; "+5.2%" chips; 11px Restart. False positives: eyebrows, kickers, glow, desktop icon tiles, nested product-UI side cards, #000 mask alphas.

Visual overlays: injected in the [Human] tab on the homepage, 28 findings; boxes draw when the tab is visible.

### Overall Impression
Hero mechanism and live tour are the site's best work; the bottom half reverts to stock patterns and buries the regulated proof. Urgent: unapproved claims live on the most-visited page. Biggest opportunity: licence and a real peer where decisions happen, and a way in for each audience.

### What's Working
1. Hero visual as a working mechanism, motion-aware, one accurate screen-reader description.
2. Product tour: prefetch, fixed-height frames, keyboard support, side cards.
3. Figures and pricing match PRODUCT.md; FSCA sentence word for word in the FAQ; no em dashes.

### Priority Issues

**[P1] Unapproved claims and an unapproved figure are live**
- Why it matters: "Instant book transfers, with no fee" (Home.tsx:263), "instantly" (:260), demo "Sent instantly, with no fee", "instantly and free" (CustomerAccountsDemo.tsx:207, :304, :307); "SOC 2 audited infrastructure" twice (:289, :1085); "140 payout countries · By bank, mobile wallet, and cash pickup" (:978-987) not an approved figure. faqSchema.ts:7-8 already blocks SOC 2 and instant from structured data only.
- Fix: Strip instant/free/no fee from page and demo; Wallets custody line instead of SOC 2; replace or remove the 140 cell.
- Suggested command: /impeccable clarify

**[P1] The licence, claim #1, is missing from the body**
- Why it matters: Only footer and the tenth of 12 collapsed FAQ answers; solutions heroes now show it, the homepage hero doesn't; "Balances held by an FSCA-regulated provider" (:1085) reads as the custodian's licence.
- Fix: Hero trust row; Security's first card "Regulated" with the exact sentence; regulation question near the top of the FAQ.
- Suggested command: /impeccable layout

**[P1] The proof is generic and merchant-only**
- Why it matters: Three merchant quotes under decorative stars; "Backed by leading investors" unverified superlative; unlabelled logo rows mixing partners and customers; platforms meet no peer.
- Fix: Sunbet block with link; quotes all visible, no stars; investors named; labelled logo rows, customers first.
- Suggested command: /impeccable shape

**[P2] The two audiences don't get visible ways in**
- Why it matters: Eight ungrouped Solutions cards with no link cue; tour opens on a platform cashier with the shop demo behind a menu; phones don't name the channel.
- Fix: "For platforms" / "For merchants" rows with arrows; channels as visible pills; compact rows on phones.
- Suggested command: /impeccable distill

**[P2] The ending demotes the sales route**
- Why it matters: Support email, phone and WhatsApp before an outline "Book a call" (:1195-1226); no action visible on phones for about 8,900px; dark close runs into the dark footer (~1,660px).
- Fix: "Talk to the team" as the panel's main button; contacts in a quieter row; separate close from footer; phone action bar is adapt work.
- Suggested command: /impeccable layout

### Persona Red Flags
- Jordan: "Stablecoin" unexplained; tour opens on a betting cashier; jargon wall; "Talk to the team" vs "Book a call".
- Riley: USDC settlement in FAQ but not in the Settlement fact; "140 payout countries" names a nonexistent product; unsourced stars; "Live" and "+5.2%" on a loop; "Every payer is screened" overclaims.
- Casey: no visible conversion for ~8,900px; tour doesn't name the channel; dots 22x34px, chips 34px.
- Naledi (head of payments, betting platform): licence buried; Sunbet a moving logo; merchant-only quotes; "Instant book transfers, with no fee".
- Gareth (CFO, multi-store retailer): no price-risk headline; ePOS demo behind a dropdown; retail logos second; payout countries irrelevant at a till.

### Minor Observations
- Copy: circular coverage title, "more markets to follow" twice; "Global" with a US flag; KYC should be KYC/KYB; "live in days", "across Africa"; "Leading" in the footer.
- Layout: four heading sizes; white sections back to back three times; tab bar centred under a left heading; ~10 small labels in one tour view; decorative coins; amber stars.
- Accessibility: testimonial changes not announced; stars label on a plain div; tour menus stay open on focus-out; Restart ~4.35:1 at 11px.
- Structured data: "Is Ezeebit regulated?" reaches FAQPage JSON-LD with the Kenya and Canada sentences (filter screens FSCA wording only).

### Questions to Consider
1. If regulation is the proof, why does the page open on a pun?
2. Why is Sunbet, a JSE-listed betting operator, a small logo scrolling past?
3. Would a fork after the hero ("I run a platform" / "I run a shop") decide faster?
4. Why does the claims filter protect only the structured data?

Run notes: A and B isolated, both finished before synthesis. Engine checksum matched, no downloads or update check, helper stopped; git status and 745 file hashes unchanged. No Impeccable outbound traffic; the page's own Google tag sent localhost page views to the production Analytics property.
