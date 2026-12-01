---
target: "critique and audit all other pages that still require it: Ezeebit Resources (QR landing)"
p3_count: 0
url: "http://localhost:5175/ezeebit-resources"
pr: 
p2_count: 0
total_score: 25
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 0
heuristics: [{"n":1,"score":3},{"n":2,"score":3},{"n":3,"score":3},{"n":4,"score":3},{"n":5,"score":2},{"n":6,"score":3},{"n":8,"score":3},{"n":9,"score":3},{"n":10,"score":2}]
target_path: "src/pages/EzeebitResources.tsx"
timestamp: 2026-12-01T10-57-14Z
slug: src-pages-ezeebitresources-tsx
---
Method: dual-agent (A: design-review sub-agent · B: detector sub-agent)

# Critique: Ezeebit Resources (QR landing) (/ezeebit-resources)

Reviewed in one batch with: Resources hub, About, Careers, FAQ, Legal, User Manual. Mode: Persuade. H7 n/a (Persuade page); H9 scored 3 (static page, no error states).

## Design Health Score

| # | Heuristic | Score |
|---|-----------|-------|
| 1 | Visibility of System Status | 3 |
| 2 | Match System / Real World | 3 |
| 3 | User Control and Freedom | 3 |
| 4 | Consistency and Standards | 3 |
| 5 | Error Prevention | 2 |
| 6 | Recognition Rather Than Recall | 3 |
| 7 | Flexibility and Efficiency | n/a |
| 8 | Aesthetic and Minimalist Design | 3 |
| 9 | Error Recovery | 3 |
| 10 | Help and Documentation | 2 |
| | **Total** | **25/36 (69.4%, Acceptable)** |

## Design Specificity Verdict

Mostly category-interchangeable. On-system: the dark hero stage is ownable and used everywhere except Legal, and the FAQ category pill bar is the signature component. Below the hero the pages are generic: icon-tile card grids (hub, About values, Careers principles), a stats row, a numbered timeline, a logo wall, three contact cards and a dark "Need more help?" closer; every page follows the same outline of dark hero, white card grid, paper section, dark call to action and footer. Three hero search fields behave three ways (the hub filters card titles, the FAQ highlights with a regex, the Manual has a result index). The Regulated Rail is absent: no real product UI appears as white cards and no money moves on screen, and the Manual is exactly where the real ePOS screens belong. Authored for Ezeebit: /ezeebit-resources, the Manual's South African analogies and "No green = no payment", and Careers' candid "We build in the room". Category filler: About's "Security First / Innovation / Customer Success", and "Africa and beyond" eight times on About.

**Deterministic scan:** Source scan: 2 advisories (EzeebitResources.tsx:70 text-[13px] and :71 text-[11px], true positives; the contrast is fine at 6.14:1). URL scans: 2 findings at 1440 (hero kicker, straggler) and 3 at 390.

## Priority Issues for this page

None above P3 for this page; see Minor Observations.

## Minor Observations

- EzeebitResources.tsx:66-74: the "Pay from" tiles look tappable but do nothing.
- EzeebitResources.tsx:87-90: "User guide" sends shoppers to the merchant manual.
- EzeebitResources.tsx:79: "Merchant sign-up" departs from "Get started".
- The page has no h2: sections use p eyebrows (EzeebitResources.tsx:28 and :48).
- The page lists 8 coins (no DAI) against the FAQ's 9.
- zarp-logo is 16.7x oversized.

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
