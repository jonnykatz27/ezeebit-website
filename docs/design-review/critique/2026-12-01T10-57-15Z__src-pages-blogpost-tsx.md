---
target: "critique and audit all other pages that still require it: Blog post template (Sunbet)"
p3_count: 0
url: "http://localhost:5175/blog/crypto-deposits-igaming-sunbet"
pr: 
p2_count: 1
total_score: 22
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 2
heuristics: [{"n":1,"score":2},{"n":2,"score":3},{"n":3,"score":3},{"n":4,"score":1},{"n":5,"score":1},{"n":6,"score":3},{"n":7,"score":1},{"n":8,"score":2},{"n":9,"score":3},{"n":10,"score":3}]
target_path: "src/pages/BlogPost.tsx"
timestamp: 2026-12-01T10-57-15Z
slug: src-pages-blogpost-tsx
---
Method: dual-agent (A: design-review sub-agent · B: detector sub-agent)

# Critique: Blog post template (Sunbet) (/blog/crypto-deposits-igaming-sunbet)

Reviewed in one batch with: Blog index, Where to Spend, Store detail (iStore). Mode: Read. All ten scored.

## Design Health Score

| # | Heuristic | Score |
|---|-----------|-------|
| 1 | Visibility of System Status | 2 |
| 2 | Match System / Real World | 3 |
| 3 | User Control and Freedom | 3 |
| 4 | Consistency and Standards | 1 |
| 5 | Error Prevention | 1 |
| 6 | Recognition Rather Than Recall | 3 |
| 7 | Flexibility and Efficiency | 1 |
| 8 | Aesthetic and Minimalist Design | 2 |
| 9 | Error Recovery | 3 |
| 10 | Help and Documentation | 3 |
| | **Total** | **22/40 (55%, Acceptable)** |

## Design Specificity Verdict

Authored only in the hero; category-interchangeable below it. Authored for Ezeebit: the shared PageHero on the blog and directory (Near Black stage, Blue Mid second line, kicker) and the blog cover art, which is pure Regulated Rail. Generic below the hero: pale-blue rounded-rectangle filter tabs, gradient initials avatars, "Read More" cards with hover shadows, two-button store cards, four generic icon steps and boilerplate partner copy ("This forward-thinking approach..."). The post and store templates have no Near Black stage at all and open on a white page, so they read as a different, older system.

**Deterministic scan:** Source scan: 14 advisories, all design-system-font-size, all in BlogPost.tsx (text-[1.375rem] card h3s at :380, :384, :388, :392, :476, :480, :484, :488, :492, :496, :1002, :1006, :1010, :1014; true positives, 22px is off the ramp). URL scans: 35 findings at 1440 (line-length 19, heading-rhythm 8, plus warnings and advisories) and 26 at 390. Line length is true (median 106 characters); heading-rhythm is true and caused by the space-y-6 wrapper (:1287). No false positives found.

## Priority Issues for this page

### [P1] Unapproved, contradictory and paraphrased claims in the blog and directory

- **Where:** "68% cheaper" at BlogPost.tsx:296 (FAQ data), :594, :892; "130+ stores" at :747 and :864 (the directory lists 24); "instant" or "instantly" on 17 lines of BlogPost.tsx (:249, :261, :284, :385, :410, :417 (an H2), :452, :477, :497, :502, :594, :650, :822, :848 "Settlement is instant.", :873, :1014, :1015), stores.ts:55-56 (Sunbet) and StoreDetail.tsx:47 and :178; cover images say "ZAR T+1 Settlement" and "From 1%" while the article says same day; FSCA wording paraphrased at BlogPost.tsx:292 (FAQ data), :439, :621, :860 (appended clauses at :149 and :265); the blog's featured slot (Blog.tsx:78, hero: true) promotes the checkout post, which carries most of these claims
- **Why it matters:** PRODUCT.md lists "68% cheaper than cards", "instant" crediting, transfers or settlement, and old store counts as unapproved, and fixes the FSCA wording. Several of these feed FAQPage or JSON-LD data that answer engines read. A compliance reviewer will check the wording against the FSCA register.
- **Fix:** A copy pass using the Positioning sentence verbatim, "same day" and "1% or less"; remove the store counts and the 68% figure; re-export the two covers; consider featuring the Sunbet post instead.
- **Suggested command:** /impeccable clarify

### [P1] The post and store templates skip the Stage and drift from the system

- **Where:** No Near Black hero (BlogPost.tsx:1176-1276; StoreDetail.tsx:77-153); shadow-lg on light surfaces (BlogPost.tsx:1271; StoreDetail.tsx:142); filters are rounded-rectangle tints, not pills (Blog.tsx:194-217; WhereToSpend.tsx:53-79); the "Featured" badge is filled Ezeebit Blue (Blog.tsx:237, :342); hover shadows and scale on cards (Blog.tsx:332; WhereToSpend.tsx:114; StoreDetail.tsx:258); wrong call-to-action labels and route ("Become a Partner" and "Contact sales", WhereToSpend.tsx:196, :200; "Get started today" and "Contact our team" linking to /contact, BlogPost.tsx:1312-1316); Title Case buttons
- **Why it matters:** These templates carry the site's sharing and search traffic, and they look like an older, different product from the pages that link to them.
- **Fix:** Put PageHero on the post (category as kicker; date and author as the lead) and on the store page (split hero with the store photo); use pill filters with aria-pressed; change the calls to action to "Get started" and "Talk to the team" linking to /book-a-call, leading with the call on platform posts.
- **Suggested command:** /impeccable polish

### [P2] The post's reading experience

- **Where:** BlogPost.tsx:1280-1289 (max-w-4xl with prose-lg gives about 106 characters per line, range 59 to 113); :1287 (the space-y-6 wrapper overrides each h2's mt-10 mb-4, e.g. :372, leaving 24px above and 0 below); :339 against :351 (subtitle repeats the lede); :1189 and :1278 (two stacked section-padding sections, about 200px of gap); no table of contents in a six-minute read; :1241-1258 (share buttons have no accessible name, SVGs not aria-hidden, old Twitter bird, window.open with no notice at :1135)
- **Why it matters:** Long lines and collapsed heading rhythm make the post hard to scan, and the share buttons are unusable with a screen reader (WCAG 4.1.2).
- **Fix:** Cap the body at about 68ch, merge the two sections, drop the duplicated lede, add anchors for the h2s, and give the share buttons aria-labels.
- **Suggested command:** /impeccable typeset

## Minor Observations

- BlogPost.tsx:955: the Pundi X post has a bracketed "[27 January 2025]" dateline.
- BlogPost.tsx:560: a hyphen is used as a dash; 55 em dashes in the file.
- The Sunbet cover says "June 2026" while the post is dated July 3.
- Flat type hierarchy at 390: body 18px, h3 22, h2 26, h1 30 (largest step 1.22, below the 1.25 target).
- The post has 32 animations running at load; BlogPost.tsx holds every post's content, so the post route's chunk includes all posts.
- The cover has no dimensions (:1268-1272) and will shift the layout when it loads.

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
