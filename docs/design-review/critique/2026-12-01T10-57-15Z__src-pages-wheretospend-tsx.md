---
target: "critique and audit all other pages that still require it: Where to Spend"
p3_count: 0
url: "http://localhost:5175/resources/where-to-spend"
pr: 
title: "Where to spend crypto in South Africa | Ezeebit"
total_score: 20
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 3
p2_count: 1
heuristics: [{"n":1,"score":2},{"n":2,"score":2},{"n":3,"score":3},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":2},{"n":7,"score":1},{"n":8,"score":2},{"n":9,"score":3},{"n":10,"score":1}]
target_path: "src/pages/WhereToSpend.tsx"
timestamp: 2026-12-01T10-57-15Z
slug: src-pages-wheretospend-tsx
---
Method: dual-agent (A: design-review sub-agent · B: detector sub-agent)

# Critique: Where to Spend (/resources/where-to-spend)

Reviewed in one batch with: Blog index, Blog post template (Sunbet), Store detail (iStore). Mode: Operate. All ten scored.

## Design Health Score

| # | Heuristic | Score |
|---|-----------|-------|
| 1 | Visibility of System Status | 2 |
| 2 | Match System / Real World | 2 |
| 3 | User Control and Freedom | 3 |
| 4 | Consistency and Standards | 2 |
| 5 | Error Prevention | 2 |
| 6 | Recognition Rather Than Recall | 2 |
| 7 | Flexibility and Efficiency | 1 |
| 8 | Aesthetic and Minimalist Design | 2 |
| 9 | Error Recovery | 3 |
| 10 | Help and Documentation | 1 |
| | **Total** | **20/40 (50%, Acceptable)** |

## Design Specificity Verdict

Authored only in the hero; category-interchangeable below it. Authored for Ezeebit: the shared PageHero on the blog and directory (Near Black stage, Blue Mid second line, kicker) and the blog cover art, which is pure Regulated Rail. Generic below the hero: pale-blue rounded-rectangle filter tabs, gradient initials avatars, "Read More" cards with hover shadows, two-button store cards, four generic icon steps and boilerplate partner copy ("This forward-thinking approach..."). The post and store templates have no Near Black stage at all and open on a white page, so they read as a different, older system.

**Deterministic scan:** Source scan: nothing detected in WhereToSpend.tsx. URL scans: 4 findings at 1440 (3 warnings: low-contrast on the search placeholder, hero kicker, radial-halo; 1 advisory) and 5 at 390. The live overlay reported the same 4 (hero-eyebrow-chip, low-contrast placeholder 2.5:1, straggler, radial-halo).

## Priority Issues for this page

### [P1] Unapproved, contradictory and paraphrased claims in the blog and directory

- **Where:** "68% cheaper" at BlogPost.tsx:296 (FAQ data), :594, :892; "130+ stores" at :747 and :864 (the directory lists 24); "instant" or "instantly" on 17 lines of BlogPost.tsx (:249, :261, :284, :385, :410, :417 (an H2), :452, :477, :497, :502, :594, :650, :822, :848 "Settlement is instant.", :873, :1014, :1015), stores.ts:55-56 (Sunbet) and StoreDetail.tsx:47 and :178; cover images say "ZAR T+1 Settlement" and "From 1%" while the article says same day; FSCA wording paraphrased at BlogPost.tsx:292 (FAQ data), :439, :621, :860 (appended clauses at :149 and :265); the blog's featured slot (Blog.tsx:78, hero: true) promotes the checkout post, which carries most of these claims
- **Why it matters:** PRODUCT.md lists "68% cheaper than cards", "instant" crediting, transfers or settlement, and old store counts as unapproved, and fixes the FSCA wording. Several of these feed FAQPage or JSON-LD data that answer engines read. A compliance reviewer will check the wording against the FSCA register.
- **Fix:** A copy pass using the Positioning sentence verbatim, "same day" and "1% or less"; remove the store counts and the 68% figure; re-export the two covers; consider featuring the Sunbet post instead.
- **Suggested command:** /impeccable clarify

### [P1] Where to Spend does not serve crypto holders

- **Where:** WhereToSpend.tsx:107-164 (cards carry no location, no in-store or online flag, no coins); :16-24 (search covers name, excerpt and category only); StoreDetail.tsx:241-245 (iStore says "30+ stores" but lists 5 locations without saying whether only those accept crypto); :43-48 (generic online-checkout steps for an in-store retailer); the page closes by recruiting merchants (:196, :200)
- **Why it matters:** A holder's three questions (which branch, in store or online, which coins) are never answered, and search ignores branch addresses.
- **Fix:** Add cities, in-store/online and assets fields to stores.ts and show them as a one-line fact row on each card; index branch addresses in search and add city and channel pills; make the whole card link to the detail page with "Visit website" as a quiet text link; on the detail page say "Accepted at these branches" and give steps that fit the channel.
- **Suggested command:** /impeccable shape

### [P1] The post and store templates skip the Stage and drift from the system

- **Where:** No Near Black hero (BlogPost.tsx:1176-1276; StoreDetail.tsx:77-153); shadow-lg on light surfaces (BlogPost.tsx:1271; StoreDetail.tsx:142); filters are rounded-rectangle tints, not pills (Blog.tsx:194-217; WhereToSpend.tsx:53-79); the "Featured" badge is filled Ezeebit Blue (Blog.tsx:237, :342); hover shadows and scale on cards (Blog.tsx:332; WhereToSpend.tsx:114; StoreDetail.tsx:258); wrong call-to-action labels and route ("Become a Partner" and "Contact sales", WhereToSpend.tsx:196, :200; "Get started today" and "Contact our team" linking to /contact, BlogPost.tsx:1312-1316); Title Case buttons
- **Why it matters:** These templates carry the site's sharing and search traffic, and they look like an older, different product from the pages that link to them.
- **Fix:** Put PageHero on the post (category as kicker; date and author as the lead) and on the store page (split hero with the store photo); use pill filters with aria-pressed; change the calls to action to "Get started" and "Talk to the team" linking to /book-a-call, leading with the call on platform posts.
- **Suggested command:** /impeccable polish

### [P2] Index states, responsive behaviour and image weight

- **Where:** The featured post repeats in the grid (Blog.tsx:166, :327); category counts never change when searching and nothing announces results (Blog.tsx:150-154, WhereToSpend.tsx:69-72); at 1024 the featured cover is cropped by lg:h-full object-cover, cutting the wordmark to "eebit" (Blog.tsx:233); the filter bars hide options with no scroll cue (5 of 11 directory chips off-screen at 1440, including "Fashion & Apparel" with 13 of 24 stores; 3 of 11 visible at 375); blog grid images load eagerly with no dimensions, about 0.94 MB (blog-rebranding.webp is 6603x2612 at 382x192, Blog.tsx:335-339); directory images total about 3.0 MB (tintswalo-store.webp 1920x1280, 393 KB; scoin-store.webp 1981x1486; "luxity-store copy.webp"; diesel-store.webp 2436x1308 at 6.4x); the store hero is lazy-loaded above the fold (StoreDetail.tsx:141) and the broken-image fallback hotlinks Pexels (WhereToSpend.tsx:126, StoreDetail.tsx:146); a fixed 148x50 "Visit Store" button covers body text at 375 with no reserved space (StoreDetail.tsx:294-304)
- **Why it matters:** Slower loads on phones, content hidden with no cue, and a floating button over the text people came to read.
- **Fix:** Exclude the featured post from the grid, show "N posts" in a live region, use object-contain or a fixed aspect ratio, add an edge fade to the filter bars, resize images, add dimensions, lazy-load below the fold and eager-load the store hero, self-host the fallback, and reserve space under the sticky button.
- **Suggested command:** /impeccable harden

## Minor Observations

- WhereToSpend.tsx:47: "verified merchants" does not say verified by whom.
- WhereToSpend.tsx:151 and :100: Title Case "More Information" and "View All Stores".
- stores.ts has 21 em dashes; stores.ts:279 still lists Ritual as a "limited-time pop-up"; the Sunbet card is a betting site with a cartoon mascot banner and no 18+ note.
- At 1024 the category pills cover store signage in the photos.
- stores.ts:37: the image is named "istore-store copy copy.webp".
- The empty state's h3 follows the h1 directly because the sr-only h2 (:105) only renders when there are results.

## Cognitive Load (batch)

Where to Spend fails 5 items (single focus; chunking: 10 categories, 7 with one store; visual hierarchy: 48 equal buttons; one thing at a time: two decisions per card; minimal choices) and carries a high load. The store page fails 3 (three "Visit Store" buttons, one floating; single focus; progressive disclosure, with a boilerplate About before the locations a holder needs). The post fails 2 (a six-card platform grid mid-article; links mid-flow) and the blog index 1 (the duplicated featured post). Decision points over 4: the directory category bar (11), the directory grid (48 actions, two per card), and the end of the Sunbet post (4 competing links with two routes to "talk to the team").

## Emotional Journey (batch)

Blog index: peak is the dark hero plus the featured cover; valleys are a dead band of about 280px between the featured post and "All Posts" (Blog.tsx:221, :226, :310) and the same post repeated in the grid; it ends on a generic close, "Join the merchants featured in our stories", which this blog does not have. Post: peak is the framing "A deposit is not a checkout"; valleys are the jump from the dark site to a stage-less white page, lines of about 100 characters, a gap of about 200px between the cover and the body, and 55 em dashes in the file; the high-stakes moment is the compliance section, where the FSCA wording is paraphrased (BlogPost.tsx:439); it ends with a good FAQ, then a band that sends a platform evaluator to /contact. Where to Spend: peak is the real store photography; the valley is the wall of buttons; it ends by recruiting merchants, so the crypto holder is dropped. Store page: the high-stakes moment, standing at the till, gets no reassurance (no list of accepting branches, no coins, no support contact, nothing on a stalled payment), and the page ends abruptly on the location cards.

## What's Working (batch)

- The cover art (public/blog/*-cover.webp) is the strongest brand moment in the group: a Near Black stage, a Blue Mid accent line, real checkout UI in a phone and a fact strip. It also becomes the share card (OG image) and the BlogPosting image, so the brand travels.
- The restricted-wallets post (BlogPost.tsx:141-243) is exemplary "say only what is verified" content: grouped, with every platform carrying pills that link to the sanctions list naming it, plain-question headings, and a close with self-check resources and a support route.
- The Sunbet post's structure speaks precisely to a platform evaluator (attribution, idempotency, the six numbered steps of a deposit, FAQs that feed FAQPage data), and the directory's empty state (icon tile, plain message, reset button) is well done.

## Persona Red Flags (batch)

- Jordan (first-timer), Where to Spend: it is unclear whether "More Information" or "View Store" tells you that you can pay; "View Store" leaves for the retailer's site with no hint about how crypto works there; nothing says you can use any wallet and need no Ezeebit app; "Select cryptocurrency payment at checkout" makes no sense at an iStore counter.
- Casey (mobile): each directory card is about 470px tall, so 24 cards run to roughly 11,000px; the filter bar shows 3 of 11 categories; addresses are not map links and phone fields are empty; the floating "Visit Store" button covers paragraph text; the store page is a long column of centred body text under a left-aligned breadcrumb.
- Riley (stress tester): "Sandton" and "Cape Town" miss iStore; "USDT" and "bitcoin" return nothing; the blog search "payouts" returns nothing; a single blog match appears twice and the counts do not move; Ritual is still listed as a "limited-time pop-up" linking to Instagram (stores.ts:279); the Sunbet cover says T+1 while the body says same day.
- Thandi, a crypto holder (from PRODUCT.md Users) with USDT on Luno who wants an iPhone in Cape Town: no card or detail page says whether Luno Pay works in store or which coins are accepted (the coin list appears only in JSON-LD); her search for "Cape Town" does not surface iStore; there is no support contact for a stalled payment; the only closing call to action, "Become a Partner", is not for her.
- A head of payments at a platform, reading the Sunbet post (from PRODUCT.md Users): the FSCA sentence is paraphrased (:439); the "Instant crediting" H2 conflicts with the "T+1" cover; the superlatives are not backed; the closing band leads with merchant self-serve ("Get started today") and sends "Contact our team" to /contact rather than the call page; there is no link to the API docs at the close.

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

- Sunbet is the only published case study. Why is it the second card under "Product", while the blog's lead slot goes to the post with the most unapproved claims?
- Who is Where to Spend for? If crypto holders, why does it never name coins or branches, and end by recruiting merchants? If it is really merchant social proof, should it be a logo wall on /in-store instead?
- Could the store page become a "show this at the till" card (branch, coins, wallet steps, support line) instead of a brochure about Apple?
- Should a 2025 rebrand press release and two off-site MyBroadband links carry the same weight as authored product posts, or should "Press" be split from "Insights"?
