---
target: "critique and audit all other pages that still require it: Pricing"
p3_count: 0
url: "http://localhost:5175/pricing"
pr: 
p2_count: 1
total_score: 20
max_score: 32
na_heuristics: 7,9
p0_count: 0
p1_count: 2
heuristics: [{"n":1,"score":3},{"n":2,"score":2},{"n":3,"score":3},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":3},{"n":8,"score":3},{"n":10,"score":2}]
target_path: "src/pages/Pricing.tsx"
timestamp: 2026-12-01T10-57-12Z
slug: src-pages-pricing-tsx
---
Method: dual-agent (A: design-review sub-agent · B: detector sub-agent)

# Critique: Pricing (/pricing)

Reviewed in one batch with: Developers. Mode: Persuade. H7 n/a (Persuade page); H9 n/a (no inputs and no failure states; every control is a link or the FAQ toggle).

## Design Health Score

| # | Heuristic | Score |
|---|-----------|-------|
| 1 | Visibility of System Status | 3 |
| 2 | Match System / Real World | 2 |
| 3 | User Control and Freedom | 3 |
| 4 | Consistency and Standards | 2 |
| 5 | Error Prevention | 2 |
| 6 | Recognition Rather Than Recall | 3 |
| 7 | Flexibility and Efficiency | n/a |
| 8 | Aesthetic and Minimalist Design | 3 |
| 9 | Error Recovery | n/a |
| 10 | Help and Documentation | 2 |
| | **Total** | **20/32 (62.5%, Acceptable)** |

## Design Specificity Verdict

/developers is authored for Ezeebit in content and generic in its frame. The authored parts are real endpoints and field names with endpoint counts per product, the merchant, sub-merchant and store tree, and code comments that read like a senior engineer's warnings; the frame is stock (a five-step quick start with icon tiles, a 3x2 card grid, a coin grid, "Ready to start building?"). /pricing is close to category-interchangeable: four pricing cards with a featured Enterprise card, checklists, an "Every account includes" row, an FAQ accordion and "Ready to get started?". Only "Pay when money moves", the in-and-out fee model and the ePOS strip are Ezeebit's. The Regulated Rail's main idea, regulation as the proof, is missing from both bodies.

**Deterministic scan:** Source scan: 1 advisory (Pricing.tsx:65, 15px, off the ramp; PricingPlans.tsx uses 15px in 4 more places that were not scanned). URL scans: 5 findings at both widths (straggler 3, hero kicker, radial-halo). The overlay also reported a "line length too long" on the ePOS paragraph (PricingPlans.tsx:110, 688px at 15px, about 182 characters over 2 lines).

## Priority Issues for this page

### [P1] Pricing sells fees that add up as four plans

- **Where:** PricingPlans.tsx:18-54 and :59-104; the 15px and 2.25rem weights at :78
- **Why it matters:** Buyers read tier cards as "pick one", but every account pays Crypto In and Crypto Out. "Quoted rate" and "Custom" are styled as prices while the real figures are understated (weight 600 at 2.25rem, not the Figure style of 700 at 3rem). On a phone this is three screens of cards. The card line "You receive exactly the amount you charged" (:24) sits under "1% or less per payment" and reads as fee-free; the FAQ answer (Pricing.tsx:24) is about exchange-rate loss.
- **Fix:** Replace the grid with one rate ledger: Crypto In 1% or less per payment; Crypto Out $0.75 or less per payout; conversion at a quoted rate; setup R0; monthly platform R0; ePOS R150 a month (optional); QR free. Set the figures in the Figure style with one "Get started" button, add an Enterprise band with "Talk to the team", and reword the line to "no loss on the exchange rate".
- **Suggested command:** /impeccable layout

### [P1] No regulatory proof, and claims that are not in PRODUCT.md

- **Where:** Pricing.tsx:51-56 (no trust row in the hero); Developers.tsx:544-548 (technical items only); "24/7 support" (Pricing.tsx:11; true for email only, per the homepage and FAQ); "Dedicated account manager" and "white-label options" (PricingPlans.tsx:51)
- **Why it matters:** PRODUCT.md principle 2, "Regulation is the proof", and principle 5, "Say only what is verified". The Solutions pages put the exact FSCA sentence in the hero; here the only licence mention is the 11px footer line at the moment a buyer weighs cost and risk.
- **Fix:** Add the FSCA constant to the Pricing hero trust row and beside its closing call to action, and to the Developers trust row. Remove or get sign-off on the three unlisted offers, and qualify "24/7" as email.
- **Suggested command:** /impeccable clarify

### [P2] Labels and patterns have drifted from the reference pages

- **Where:** "Start free" (Pricing.tsx:97, PricingPlans.tsx:26); "Contact sales" (Pricing.tsx:101); "Book a call" (PricingPlans.tsx:52); "Get API keys" (Developers.tsx:535, :922); both close with the generic "Ready to...?" (Pricing.tsx:84, Developers.tsx:909); em dashes at Developers.tsx:325 and :334; two white sections in a row (:667, :805) leaving a 176px dead band; the Pricing FAQ answer "at scale volume pricing, based on their volumes" (Pricing.tsx:32) is garbled
- **Why it matters:** Breaks the recorded labels ("Talk to the team", "Get started") and the two-panel close used on the homepage.
- **Fix:** Use the shared SIGNUP and TALK constants, reuse the homepage closing call to action, make the store section paper-coloured, and rewrite the FAQ answer.
- **Suggested command:** /impeccable polish

## Minor Observations

- Pricing.tsx:51-56: the hero has no actions, unlike every other stage.
- Pricing.tsx:11: "No setup fees" repeats the hero; the includes row has 5 items.
- PricingPlans.tsx:70: the featured card's shadow is not DESIGN.md's Featured panel token.
- PricingPlans.tsx:107-117: on a phone the "In-store payments" link sits flush left while the text is indented by the image width.
- Pricing.tsx:13-34: the FAQ restates the cards and does not answer what sets "or less", who pays network fees, or withdrawal costs.
- Pricing figures match PRODUCT.md exactly; no "instant", "68%", store-count or transfer-fee claims were found.

## Cognitive Load (batch)

Pricing fails 3 items (single focus: the plans grid offers sign-up, developer docs and sales; visual hierarchy: the real prices are no louder than "Quoted rate" and "Custom", and the featured Enterprise card outranks self-serve sign-up; minimal choices: 5 actions in the plans area) and is borderline on working memory (fees in %, $ and R, with the currency key a footnote). Developers fails 3 (chunking: 5 quick-start steps, 6 product cards, 6 tabs, 9 assets; minimal choices at the 6-tab API bar plus language toggle and 2 copy buttons; working memory: the environment chosen in the hero governs the code far below with no reminder, and signing is described but never shown). Decision points over 4: Developers API tabs (6) and product cards (6); Pricing plans area (5 actions).

## Emotional Journey (batch)

Pricing: peak is the first screen at 1440 ("Pay when money moves" with the model sentence and "No setup fees and no monthly platform fees"). Valleys: the four cards create a "which one am I?" moment; "Quoted rate" and "Custom" land flat after real numbers; "Payout docs" and "Wallet docs" send a CFO into developer docs; on a phone the plans section is about 2,450px tall. The close is flat. Developers: peak is the API examples with their candid warning comments. Valleys: at first paint the hero terminal is an empty black box (every line pre-renders at opacity 0, DevelopersHeroVisual.tsx:80), half the tabs are hidden on a phone, and signing is absent. The close is concrete ("Create a UAT account, generate a key, and make your first signed call") but the button goes to the production sign-up. No licence line, Sunbet proof or security note at the moment a buyer weighs cost and risk.

## What's Working (batch)

- The Developers sample comments are the most persuasive copy in the batch: storeNum against storeNumber (Developers.tsx:174-175), "parse them as decimals, never as floats" (:241-242), HMAC-SHA512 for requests but SHA256withRSA for webhooks (:338-340), "Verify the raw bytes" (:345), webhooks "can arrive twice" (:360-361). They show competence instead of claiming it.
- The Pricing model sentence and honesty notes: "A percentage on the way in, a flat fee on the way out" maps pricing onto the both-directions principle, and every figure matches PRODUCT.md exactly. The ePOS strip answers "is there a monthly fee?" where the question arises.
- "Where a store number comes from" (Developers.tsx:805-868) explains the one Ezeebit-specific idea that trips integrators, and defaulting the environment to UAT is a sound safe default.

## Persona Red Flags (batch)

- Jordan (first-timer merchant), Pricing, "Start free": four cards that look like a choice of plan; "Crypto In" and "Crypto Out" are never defined; "Quoted rate" is shown as a price; two of the four card buttons are developer docs; "or less" is never explained.
- Riley (stress tester), Developers: switching to UAT still shows payout.ezeebit.com in the Payout response (Developers.tsx:203); the Query Order response's payId differs from the request's (109 against 134); "Create a UAT account" leads to the production sign-up (:913-917); payouts are funded "from your Crypto In balance" (PricingPlans.tsx:34) but "from your fiat balance" (Developers.tsx:409); "24/7 support", "Dedicated account manager" and "white-label options" (Pricing.tsx:11, PricingPlans.tsx:51) are not in PRODUCT.md.
- Casey (mobile): Pricing's plans run about 2,450px with the Enterprise call to action near 2,200px; the Developers tab bar hides 3 of 6 endpoints, including the webhook; the hero terminal sits below the fold and empty; code scrolls both ways inside 260px boxes with no hint.
- Head of payments at a gaming platform, Pricing, "Book a call": the label does not match the header's "Talk to the team"; no Sunbet proof or licence line at the decision point; "local currency" does not name ZAR, KES, NGN or USD; nothing on payout economics at volume beyond "Custom".
- Backend developer evaluating the API, Developers, "Get API keys": cannot see how a request is signed; product cards do not show they link out (the icon appears only on hover, :653); no UAT-specific sign-up; tab state cannot be linked; the cURL sample is the default while the best guidance sits in the JavaScript comments one toggle away.

## Shared components and site-wide notes

- Shared hero heading (src/components/hero/PageHero.tsx:106-107): the two heading lines are block spans with no whitespace between them, so the heading text reads "Resourcesand support" or "Get in touchwith our team" in text extraction and in the browser accessibility tree. A real screen reader may pause at the block edge, but crawlers and some readers will join the words. One-line fix.
- Shared hero search (PageHero.tsx:15-29): the placeholder is #9CA3AF on white, 2.54:1, and it is the only visible label; the aria-label repeats the placeholder; no live region announces filtered results. Affects the hub, FAQ, User Manual, blog index and Where to Spend.
- New-tab links: the homepage has a NewTab (screen-reader-only "(opens in a new tab)") pattern; none of these pages use it, so external links open a new tab without saying so.
- Buttons (index.css:236-262): the .btn-primary, .btn-secondary and .btn-outline focus ring is #3D9AED, 2.98:1 on white, just under the 3:1 needed for a focus indicator on light grounds.
- Footer (shared): the tagline "Leading cryptocurrency and stablecoin payment solutions" (Footer.tsx:58) is an unverified superlative; the entity line in src/lib/entities.tsx:31 drops "Ezeebit is" from the approved sentence; 29 footer links are 14px tall at 375 wide (they pass WCAG 2.5.8 through the spacing exception but not 44px).
- Motion: MotionConfig reducedMotion="user" (main.tsx:20) removes transforms but leaves opacity fades; html { scroll-behavior: smooth } (index.css:126), hover lifts and the Loader2 spinners in the hero visuals are not guarded for prefers-reduced-motion. Checked from source only, the browser tool cannot emulate the setting.
- Hero illustrations carry 8 to 10px mock-UI text (about 5px once the stage scales to 0.63 on a phone). They are role="img" with an aria-label, so the detector's tiny-text and low-contrast hits inside them are incidental to WCAG, but unreadable as a legibility point.
- Measurement note: the browser pane was hidden, which freezes entrance animations; reviewers forced opacity and turned transitions off to measure. Contrast over gradients was measured against the nearest solid background.
- Shared constants: TALK and FSCA are exported from src/lib/solutions.ts (the exact FSCA sentence is FSCA_LINE in src/lib/faqSchema.ts). The sign-up button there (SIGNUP, solutions.ts:87) is not exported yet.

## Questions to Consider

- If every account pays both Crypto In and Crypto Out, why not show one worked month (say R10,000 in and 50 payouts out) instead of four cards?
- Should Pricing split by front door, merchants and platforms, so each gets its own single blue button, rather than letting Enterprise own the only filled button?
- The JavaScript comments are the page's best argument. Why do they sit behind a toggle while the cURL sample leads? Could "Five things that trip up integrators" be a section?
