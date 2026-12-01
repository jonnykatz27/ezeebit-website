---
target: "critique and audit all other pages that still require it: In-store"
p3_count: 0
url: "http://localhost:5175/in-store"
pr: 
p2_count: 2
total_score: 18
max_score: 32
na_heuristics: 7,9
p0_count: 0
p1_count: 3
heuristics: [{"n":1,"score":3},{"n":2,"score":3},{"n":3,"score":3},{"n":4,"score":1},{"n":5,"score":2},{"n":6,"score":2},{"n":8,"score":2},{"n":10,"score":2}]
target_path: "src/pages/InStore.tsx"
timestamp: 2026-12-01T10-57-04Z
slug: src-pages-instore-tsx
---
Method: dual-agent (A: design-review sub-agent · B: detector sub-agent)

# Critique: In-store (/in-store)

Reviewed in one batch with: Online, Platforms, Payouts, Wallets, OTC desk. Mode: Persuade. H7 n/a (Persuade page); H9 n/a (no inputs or failure states).

## Design Health Score

| # | Heuristic | Score |
|---|-----------|-------|
| 1 | Visibility of System Status | 3 |
| 2 | Match System / Real World | 3 |
| 3 | User Control and Freedom | 3 |
| 4 | Consistency and Standards | 1 |
| 5 | Error Prevention | 2 |
| 6 | Recognition Rather Than Recall | 2 |
| 7 | Flexibility and Efficiency | n/a |
| 8 | Aesthetic and Minimalist Design | 2 |
| 9 | Error Recovery | n/a |
| 10 | Help and Documentation | 2 |
| | **Total** | **18/32 (56.3%, Acceptable)** |

## Design Specificity Verdict

The heroes are authored for Ezeebit: each shows the product's own UI as white cards on the dark stage (the Platforms webhook card going from Waiting to verified, the Wallets multi-currency flags, the OTC firm quote with a dealer card). Below the hero, five of the six fall back to a template: a six-card icon grid, three numbered step cards, a short FAQ and a centred dark call to action. Platforms is authored all the way down (live checkout and payout demos, the Sunbet case study). Payouts is half authored. In-store is a legacy layout outside the system.

**Deterministic scan:** Source scan: 1 advisory (InStore.tsx:360, 15px step text, off the type ramp; true positive). URL scans: 11 findings at 1440 (icon-tile-stack 4, undersized-ui-text 4, hero kicker, straggler, radial-halo) and 11 at 390 (undersized 6, straggler 2, low-contrast, kicker, radial-halo). The undersized and low-contrast hits are inside hero illustrations.

## Priority Issues for this page

### [P1] Several pages route the wrong audience to the wrong door, and the labels drift

- **Where:** OTC.tsx:97 (primary "Get started free" while its FAQ says the desk "starts with a conversation", :15), :102 ("Talk to the desk"), :212 (closing sign-up only); Payouts.tsx:330-341 (closing says "or talk to us about volume" with only "Sign up"); Online has no sales route; InStore.tsx:100-105 ("Get your ePOS device", "Book a demo"); Online.tsx:100 and :324 ("Install a plugin"); Wallets.tsx:218 ("Sign up")
- **Why it matters:** It breaks "self-serve for small, sales for scale": major clients on OTC and Payouts are pushed into self-serve, and the labels differ from the recorded "Talk to the team" and "Get started".
- **Fix:** Reuse TALK (exported from lib/solutions.ts) and export SIGNUP from the same file. Pick the primary per audience (Talk to the team for Platforms, Payouts and OTC; Get started for In-store, Online and Wallets) and always pair both on the closing section, as Solution.tsx does.
- **Suggested command:** /impeccable shape

### [P1] The licence is missing from every hero, and paraphrased in the bodies

- **Where:** None of the six heroes passes trust={[FSCA ...]}; Platforms.tsx:50 and Payouts.tsx:55 drop ", FSP No. 53664."; Wallets.tsx:52 reorders it to "holds your balances as a Crypto Asset Service Provider regulated by the FSCA", which implies Ezeebit holds custody (PRODUCT.md says SOC 2 is the custody provider's audit); Online and OTC never mention regulation
- **Why it matters:** PRODUCT.md principle 2, "Regulation is the proof", and the fixed regulatory wording. Every Solutions hero carries the exact sentence; these do not.
- **Fix:** Add the FSCA trust row under every hero's buttons and use the FSCA constant wherever the sentence appears. Exact matches today are only InStore.tsx:385 and Wallets.tsx:19.
- **Suggested command:** /impeccable clarify

### [P1] In-store sits outside the design system

- **Where:** InStore.tsx:121-128 and :219-225 (raster logo images as section heads), :342 (centred step heads under left-aligned heads), :166 and :212 (two grey sections in a row), :239 and :312 (shadow-2xl on light ground), the "Enterprise-grade specifications" table whose specs are "QR Scan" and "Printed receipts", connectivity repeated four times (:32, :49, :64, :69), the R150 price only in the FAQ (:40), spec values in Blue at 4.35:1 (:190)
- **Why it matters:** This is the merchant front door and it reads oldest and least credible. It breaks the Shared Edge and Flat Ground rules and buries the one price a shop owner asks about.
- **Fix:** Rebuild on the shared blocks: an ePOS-versus-QR comparison with price, hardware, connectivity and receipts side by side; the Fact Strip for specs; the Steps component; a merchant logo row (iStore, Le Creuset and Diesel are approved evidence).
- **Suggested command:** /impeccable layout

### [P2] Images are heavy, undimensioned and never lazy

- **Where:** No <img> in the six page files sets width/height; only the Platforms case-study cover and demo iframe are lazy. woocommerce-logo.png (840x859, 362 KB) shows at 32px and loads eagerly (OnlineHeroVisual.tsx:167); ezeebitpay-copy.webp is 6000x4800 shown at 584px (InStore.tsx:302); epos-image.webp is 799x2144 at 168x451; ezeebitpay-logo.png is 1502x476 at 303x96; luno, valr and Binance logos are 512x512 at 24 to 28px
- **Why it matters:** Slower first load on phones and layout shift as images arrive.
- **Fix:** Resize or convert the assets to their rendered size, add width and height, and lazy-load everything below the fold.
- **Suggested command:** /impeccable optimize

### [P2] Payouts, Wallets and OTC are one copy-pasted template

- **Where:** Card markup is identical at Payouts.tsx:167-186, Wallets.tsx:128-148 and OTC.tsx:127-147; none reuse PillarsSection; all three end on a lone "Sign up" button; InStore.tsx:141 and Online.tsx:256 use feature-grid-4, which squeezes titles at 1024 (PayFlowSections.tsx:47-49 avoids this with xl:grid-cols-4)
- **Why it matters:** The sameness makes three different products read as one, and it is the generic-gateway look the brief rejects.
- **Fix:** Move to the shared PillarsSection, give each page one authored section (a demo, a quote, a payout link), and end each on the paired Get started and Talk to the team.
- **Suggested command:** /impeccable layout

## Minor Observations

- InStore.tsx:246: a spaced hyphen is used as a dash ("No device required - just print and display").
- InStore.tsx:190: spec values are small text in Ezeebit Blue; DESIGN.md sets small text on light in Blue Dark.
- InStore.tsx:359: the "STEP n" label duplicates the number tile.
- InStore.tsx:125: the logo alt is "EPOS".
- InStore.tsx:141: feature-grid-4 squeezes titles at 1024 ("Multi-network support" wraps).
- "Hedged on the spot" in the hero is not explained.

## Cognitive Load (batch)

In-store fails 5 checklist items (single focus: four calls to action with three labels for one sign-up link; chunking; grouping; hierarchy, with a logo image standing in for the heading; working memory, since ePOS versus QR must be carried across four sections and the price sits in the FAQ). Online fails 3. Platforms fails 1 (chunking: the phone page runs about 10,000px). Payouts, Wallets and OTC fail 1 to 2 each (six-item card grids). Decision points with more than 4 options: the header has 8 actions (site-wide); Online's platform card has 5; In-store asks the same decision four ways ("Get your ePOS device", "Book a demo", "Get started", "Get started free").

## Emotional Journey (batch)

Peak: the hero product cards, and on Platforms the live checkout and the Sunbet story. Valleys: the drop from an authored hero to a generic white icon grid at the fold, In-store's filler ("designed for the modern merchant"), and Online's blurred WooCommerce and Magento panel, the moment a merchant finds their platform "in development". Ending: Platforms ends well. Payouts, Wallets and OTC end flat on a lone "Sign up", and OTC's ending contradicts itself ("Speak to our OTC desk" above a button that only signs you up). Reassurance at high-stakes moments is thin: OTC, where large sums move, never mentions the FSCA and shows no dealer name, minimum size or hours; Wallets paraphrases the licence and implies Ezeebit holds the funds.

## What's Working (batch)

- The heroes show the product working in its own UI, in the Regulated Rail style: mechanism made visible. That differentiates better than copy does.
- Platforms and Payouts put working demos beside numbered steps (PayFlowSections.tsx:102-167, Payouts.tsx:233-277), which lowers the evaluation cost for a head of payments.
- At its best the copy answers real objections plainly: "A deposit is not a checkout", "You send a link, not a transfer", "Built for businesses that owe people money".

## Persona Red Flags (batch)

- Jordan (first-timer), In-store: one product goes by four names (ePOS, Ezeebit Pay, static QR, QR code payments). "Get your ePOS device" leads to account sign-up with no cost, delivery or setup explained, and R150 a month appears only in the FAQ (InStore.tsx:40). "Free to use" (:265) reads as no fees although 1% applies.
- Riley (stress tester): Online's title, FAQ and hero say the WooCommerce and Magento plugins exist while the tab says they are in development. OTC's FAQ says the desk "starts with a conversation" but the page offers "Get started free". Wallets says OTC settlement lands "in your Ezeebit wallets" (Wallets.tsx:60) while OTC says "Funds land in your bank account" (OTC.tsx:36). Platforms says "Credited in seconds" while the Payouts FAQ says "usually within minutes".
- Casey (mobile): the phone pages run about 7,200px (In-store) and 10,000px (Platforms); after the hero the only call to action is at the very end; the Platforms hero visual sits entirely below the fold; the Payouts lead is 20px on a phone.
- Head of payments at a betting platform, Payouts (from PRODUCT.md): the primary button is "Get started free", not a call; no price appears in the body; the compliance card omits the FSP number; "View the API" goes to the generic Developers page.
- COO or CFO of a multi-store retailer, In-store (from PRODUCT.md): no multi-store story (cash-ups, per-store reporting, staff), approved merchant logos are not shown, the sales path is labelled "Book a demo", and "Enterprise-grade" is claimed with nothing behind it.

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

- If the heroes already show the product working, why does every page then explain it with six icon cards? What if each carried one live demo the way Platforms does: an ePOS keypad, a Convert panel, an OTC quote that locks?
- OTC, Payouts and Platforms serve buyers moving serious money. Should any of them have a self-serve primary button at all?
- Is Online a product page or an apology? If two of three plugins are not live, would one honest Shopify-plus-API page convert better than three tabs where two are blurred?
