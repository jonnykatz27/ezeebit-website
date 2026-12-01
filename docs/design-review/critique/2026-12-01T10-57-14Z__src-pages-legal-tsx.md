---
target: "critique and audit all other pages that still require it: Legal"
p3_count: 0
url: "http://localhost:5175/resources/legal"
pr: 
p2_count: 2
total_score: 21
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 1
heuristics: [{"n":1,"score":2},{"n":2,"score":3},{"n":3,"score":2},{"n":4,"score":1},{"n":5,"score":2},{"n":6,"score":2},{"n":7,"score":1},{"n":8,"score":3},{"n":9,"score":3},{"n":10,"score":2}]
target_path: "src/pages/Legal.tsx"
timestamp: 2026-12-01T10-57-14Z
slug: src-pages-legal-tsx
---
Method: dual-agent (A: design-review sub-agent · B: detector sub-agent)

# Critique: Legal (/resources/legal)

Reviewed in one batch with: Resources hub, About, Careers, FAQ, User Manual, Ezeebit Resources (QR landing). Mode: Read. All ten scored.

## Design Health Score

| # | Heuristic | Score |
|---|-----------|-------|
| 1 | Visibility of System Status | 2 |
| 2 | Match System / Real World | 3 |
| 3 | User Control and Freedom | 2 |
| 4 | Consistency and Standards | 1 |
| 5 | Error Prevention | 2 |
| 6 | Recognition Rather Than Recall | 2 |
| 7 | Flexibility and Efficiency | 1 |
| 8 | Aesthetic and Minimalist Design | 3 |
| 9 | Error Recovery | 3 |
| 10 | Help and Documentation | 2 |
| | **Total** | **21/40 (52.5%, Acceptable)** |

## Design Specificity Verdict

Mostly category-interchangeable. On-system: the dark hero stage is ownable and used everywhere except Legal, and the FAQ category pill bar is the signature component. Below the hero the pages are generic: icon-tile card grids (hub, About values, Careers principles), a stats row, a numbered timeline, a logo wall, three contact cards and a dark "Need more help?" closer; every page follows the same outline of dark hero, white card grid, paper section, dark call to action and footer. Three hero search fields behave three ways (the hub filters card titles, the FAQ highlights with a regex, the Manual has a result index). The Regulated Rail is absent: no real product UI appears as white cards and no money moves on screen, and the Manual is exactly where the real ePOS screens belong. Authored for Ezeebit: /ezeebit-resources, the Manual's South African analogies and "No green = no payment", and Careers' candid "We build in the room". Category filler: About's "Security First / Innovation / Customer Success", and "Africa and beyond" eight times on About.

**Deterministic scan:** Source scan: nothing detected in Legal.tsx. URL scans: 61 findings at 1440 (line-length 50, straggler 11; exit 2) and 22 at 390 (straggler 21, low-contrast 1; exit 0, all advisory). The line-length findings are true: all 72 body paragraphs run over 80 characters, median 121, in a max-w-4xl column. The trust badges (#6B7280 on the gradient) measure 4.49:1 at 390 (borderline).

## Priority Issues for this page

### [P1] Unapproved and paraphrased claims on the pages an evaluator or regulator reads

- **Where:** About.tsx:16 "99.99% Uptime" (PRODUCT.md: do not fabricate uptime), :44 and :104 "bank-grade security", :66 "10,000 Transactions Processed" (not in Evidence on Hand), :77 "$2.05m" (PRODUCT.md and the funding post say R35 million; probably the same round, but state one currency), :103 "FSCA regulated"; Careers.tsx:48 and :90 "FSCA-regulated", :77 "instantly hedged and settled"; Legal.tsx:30-31 "Operating under the exemption as a Crypto Assets Services Provider", :37-41 FIC status "Certified", :673-674 "full regulatory compliance... highest standards", :711 "Compliance certifications... powered by Vanta" (can read as Ezeebit's own SOC 2), and the Compliance tab omits Kenya and Canada; UserManual.tsx:102 "Transactions are usually instant"; 31 em dashes (UserManual 23, Careers 6, FAQ.tsx:192, Legal.tsx:711)
- **Why it matters:** PRODUCT.md principle 5, "Say only what is verified". A regulator or CFO reads exactly these pages, and "Certified" is a certification claim that is not approved.
- **Fix:** Use the FSCA constant plus the Kenya and Canada sentences everywhere; rebuild the Compliance tab as three entity cards with the approved wording; remove the uptime, bank-grade and FIC Certified claims or get them signed off; restate the seed round in one currency; in the Manual say "Wait for the green screen; Bitcoin can take up to 30 minutes." Leave the Terms text as issued.
- **Suggested command:** /impeccable clarify

### [P2] Legal is off-system and hard to navigate

- **Where:** Legal.tsx:755-763 (the only page in the group with a light gradient hero and gradient text; missing from darkHero.ts:10-14); :790-804 (a fourth tab style with no aria state); tabs do not write the hash or scroll to the document top (:15-20); no table of contents in a page 10,689px tall at 1440 and 19,729px at 390; the Privacy Policy is dated "January 1, 2024" (:281) and covers only the South African company; body text runs about 121 characters per line (:816)
- **Why it matters:** Clicking Privacy Policy 5,000px into the Terms landed on Privacy section 9 with the document title 4,434px above the screen. A compliance reader cannot find or link to a clause.
- **Fix:** Use PageHero and the dark pill tab bar (writing the hash and scrolling to the top on change); add a sticky table of contents on desktop and a jump menu on phones with clause anchors; link clause references; cap the measure near 68ch.
- **Suggested command:** /impeccable layout

### [P2] No deep links, and search dead-ends

- **Where:** FAQ answers, Manual tabs and Legal clauses cannot be linked to; hub search for "refund" returns "No guides match" (Resources.tsx:130, :188) although FAQ #26 answers it; FAQ counts do not update while searching; no live region announces results
- **Why it matters:** Support staff and customers cannot share an answer, and search misses content that exists.
- **Fix:** Write the hash for FAQ questions, Manual tabs and Legal sections; search the FAQ and Manual from the hub; announce results in a live region.
- **Suggested command:** /impeccable harden

## Minor Observations

- Legal.tsx:711: "Compliance certifications... powered by Vanta" could read as Ezeebit's own SOC 2.
- Date formats are mixed: "13 November 2026" in the Terms against "January 1, 2024" in the Privacy Policy.
- Legal.tsx:839 sends the closing call to action to /contact instead of the call page.
- Legal.tsx:83 gives a 2022 registration that About.tsx:85 ("Founded in 2023") does not match.

## Cognitive Load (batch)

Four checklist items fail across the group and two are partial, so load is high on the hub, FAQ and Legal and low on /ezeebit-resources and Careers. Fails: single focus (the hub shows 15 equally weighted links; the FAQ stacks search, 7 categories, 32 questions, 3 contact buttons and a closing call to action); chunking (32 questions in the "All" view, 18 in "Popular"); minimal choices; working memory (a clicked Manual search result opens the first FAQ, UserManual.tsx:325 and :339-342; Legal cross-references such as "clause 5.7" are not linked in a 10,689px document). Partial: visual hierarchy (the hub has no lead item) and progressive disclosure (Legal shows the whole document with no table of contents). Decision points over 4: FAQ category bar (7), header Resources menu (8), the hub (15 destinations, 5 unique among the first 9), the FAQ support area (3 filled blue buttons plus 2 more calls to action).

## Emotional Journey (batch)

Peaks: /ezeebit-resources opens with "Scanned our QR code? You are in the right place." (instant orientation), and About's investor section (real faces, DCG, the named angels) is the most credible moment in the group. Valleys: the hub's broken Quick links cards look unfinished, which is a trust hit for a payments firm; the FAQ goes blank on "+27"; Legal opens on an off-brand pale hero claiming "FIC Certified"; the Manual starts with owner setup before any till steps. Ends: every page closes on the same dark help or sign-up block; About ends on "Be part of the stablecoin and crypto payment revolution", the hype the system rejects. Reassurance at high-stakes moments: the Compliance tab, where a CFO or compliance officer checks licences, has the weakest regulatory copy on the site and contradicts the approved FSCA line in the footer a few hundred pixels below; the FAQ's "Is Ezeebit regulated?" answer is verbatim-correct but sits collapsed at number 6 of 32.

## What's Working (batch)

- /ezeebit-resources is built for its arrival context: it speaks to people who scanned a QR code, shows real coin and exchange marks, and offers one primary and two secondary actions, all above the fold and thumb-reachable at 390.
- The User Manual teaches the way till staff think: choosing a network is "like choosing a bank for an EFT", "No green = no payment", an ePOS / QR / Online switcher that matches the real modes, a search with a result count that offers support when nothing matches, and printable PDFs.
- The FAQ gets the hard parts right: the FSCA, Kenya and Canada sentences are word for word (FAQ.tsx:59), category counts are derived from the data, the dark pill bar matches the homepage and uses aria-pressed, hairline rows keep the list calm, and the empty state offers a reset.

## Persona Red Flags (batch)

- Jordan (first-timer): the hub's bullet sub-items look like links but are not; "FSCA Compliance Explained, 7 min read" lands at the top of the Terms; the Manual says to click "Sign Up" while the button reads "Get started"; the QR page coins have no visible names; ERC20, BSC-BEP20 and SPL tags appear with no explanation.
- Riley (stress tester): "+27" blanks the FAQ; hub "refund" search dead-ends although FAQ #26 answers it; the wrong Manual answer opens from search; a shared /resources/legal link always shows the Terms; coin counts differ (9 in the FAQ, 8 on the QR page, 5 in the Manual); "Pundi X Partnership" on the hub against "IP acquisition" on About; Careers says "(hybrid)" (Careers.tsx:25) against "We work from our office... a deliberate choice" (:128).
- Casey (mobile): Manual and Legal tabs are hidden off-screen; Legal is 19,729px tall with no table of contents or back-to-top; the hub stacks 5 full cards (about 2,000px) because cards do not collapse into compact rows, as DESIGN.md asks; the FAQ is one 32-row list.
- Thandi, store staff (from PRODUCT.md Users), confirming a payment mid-sale: she lands on "Create your account"; "Transactions are usually instant" contradicts Bitcoin's 30 minutes; the golden rules sit at the bottom of the second tab; a customer offering ZARP, or asking for a refund, finds nothing; she cannot bookmark the payments tab and Downloads is hidden on her phone.
- Priya, CFO of a multi-store retailer (from PRODUCT.md Users), verifying legitimacy and booking a call: the Compliance tab paraphrases the FSCA, says "under the exemption" and "FIC Certified", and omits the Kenya and Canada entities; About claims 99.99% uptime; neither About nor Legal offers "Talk to the team" (About.tsx:535 and Legal.tsx:839 go to /contact).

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

- Every hub destination is already in the header menu. If /resources cannot be the one search box across the FAQ, Manual and Legal, why keep a page the navigation cannot reach?
- Who scans the Ezeebit Pay QR's "learn more": the shopper at the till, or a merchant? If it is the shopper, why is "Merchant sign-up" the only blue button?
- Why is the Compliance tab, the page a regulator or CFO reads, the least precise regulatory copy on the site, when an approved constant is one import away?
