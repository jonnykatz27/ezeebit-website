---
target: "critique and audit all other pages that still require it: Sign-up"
p3_count: 0
url: "http://localhost:5175/signup"
pr: 
p2_count: 1
total_score: 17
max_score: 32
na_heuristics: 7,9
p0_count: 0
p1_count: 1
heuristics: [{"n":1,"score":2},{"n":2,"score":2},{"n":3,"score":3},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":3},{"n":8,"score":2},{"n":10,"score":1}]
target_path: "src/pages/SignUp.tsx"
timestamp: 2026-12-01T10-57-16Z
slug: src-pages-signup-tsx
---
Method: dual-agent (A: design-review sub-agent · B: detector sub-agent)

# Critique: Sign-up (/signup)

Reviewed in one batch with: Contact, Book a call, 404. Mode: Persuade. H7 n/a (Persuade page); H9 n/a (nothing to type and no failure state; one outbound link).

## Design Health Score

| # | Heuristic | Score |
|---|-----------|-------|
| 1 | Visibility of System Status | 2 |
| 2 | Match System / Real World | 2 |
| 3 | User Control and Freedom | 3 |
| 4 | Consistency and Standards | 2 |
| 5 | Error Prevention | 2 |
| 6 | Recognition Rather Than Recall | 3 |
| 7 | Flexibility and Efficiency | n/a |
| 8 | Aesthetic and Minimalist Design | 2 |
| 9 | Error Recovery | n/a |
| 10 | Help and Documentation | 1 |
| | **Total** | **17/32 (53.1%, Acceptable)** |

## Design Specificity Verdict

Mostly interchangeable with any company in the category; /book-a-call is the one exception. /book-a-call is clearly authored for Ezeebit: it opens on the stage, names the call ("a 30-minute call on Microsoft Teams"), uses the routing questions from Ezeebit's own Calendly form, themes the calendar in Ezeebit Blue and has a fallback for a slow calendar. The other three fail the swap test: Contact reads "Get in touch with our team", "Multiple ways to reach us" and "Don't wait to transform your payment system"; the 404 is the standard giant-blue-numeral template; /signup is a centred headline and a button on white. None of the four states the FSCA sentence in its own body, and none shows a real product card or money moving.

**Deterministic scan:** Source scan: nothing detected in SignUp.tsx. URL scans: 1 advisory at 1440 and 2 at 390 (exit 0).

## Priority Issues for this page

### [P1] /signup is a dead-end bridge that search engines index

- **Where:** SignUp.tsx:17-47; sitemap.xml line 30
- **Why it matters:** Visitors from search get no reason to continue, and nothing steers larger businesses to sales, which PRODUCT.md asks for.
- **Fix:** Either redirect /signup to the portal at the edge, or rebuild it on PageHero with the homepage's three steps, what KYB needs, the published pricing headline (Crypto In 1% or less, no setup fees) and the exact FSCA sentence; change "Continue to signup" to "Get started"; add "Larger platform? Talk to the team"; change "Sign in here" to match the header's "Login".
- **Suggested command:** /impeccable onboard

### [P2] The 404 and /signup sit off the system, and the 404 breaks on phones

- **Where:** NotFound.tsx:16-50: at 375px the "404" h1 sits at y=0 under the 56px fixed header (no top offset); a gradient ground, a shadow-lg card, 8px corners, a 2px blue outline button and Title Case; suggestions skip Platforms, one of the two equal front doors, and Talk to the team; SignUp.tsx:17 uses a gradient ground and a shadowed card on a light surface
- **Why it matters:** The two pages sit outside the Regulated Rail, and on phones the 404's only heading is hidden.
- **Fix:** Rebuild the 404 on PageHero with the shared HERO_PRIMARY and HERO_SECONDARY buttons and flat hairline cards; add Platforms and a search field; use sentence case.
- **Suggested command:** /impeccable polish

## Minor Observations

- SignUp.tsx:19: at 1440 the headline breaks with "account" alone on the second line.
- The portal button opens in the same tab, while every other sign-up link opens a new one.
- SignUp.tsx:34-44: "Sign in here" (87x18), "Terms of Use" (84x16) and "Privacy Policy" (88x16) are under 24px tall, in running text.

## Cognitive Load (batch)

Three checklist failures, so moderate load. Chunking and grouping: the call form puts 10 fields in one undivided block ("About you" has 4, "About your company" 5). Visual hierarchy: on Contact three equal blue buttons; on the 404 a giant numeral, two buttons and four cards compete. Minimal choices: the 404 offers six recovery routes plus the header and footer; "Expected monthly transaction volume" has 7 options. Progressive disclosure is partial: nine required fields stand between the visitor and the calendar they came for.

## Emotional Journey (batch)

/book-a-call: peak is the calendar appearing under "Booking for Jane Doe, Acme" with the answers carried over, which feels handled and personal. The valley is the 10-field form: a head of payments hands over a work email and monthly volume with no reassurance nearby (no privacy line, no FSCA sentence, no logos or Sunbet proof, no word on who they will meet). It ends in Calendly's generic confirmation while the site's own step indicator stays half-done. /signup: search traffic can land here (the page is in sitemap.xml and pre-rendered) and finds an empty white page saying sign-up is somewhere else, with no word on what KYC or KYB will need, how long it takes, what it costs or that Ezeebit is regulated; the homepage's "Sign up, verify, and get paid" block already does this well. /contact: functional for an existing merchant, but it ends on hype, the wrong tone for someone who may be frustrated. 404: neutral, and on phones the "404" heading sits under the fixed header. The only regulatory signal on any of these pages is the footer line in 11px grey.

## What's Working (batch)

- The two-step booking is resilient: the form belongs to the site and renders at once while Calendly loads hidden; the answers go into Calendly's address so nothing is typed twice; the calendar skeleton has role="status", offers "open the calendar in a new tab" after 5 seconds and shows the frame anyway after 20; "Edit details" brings the form back with every answer kept (CalendlyEmbed.tsx; BookCall.tsx:222).
- The form craft is solid: labels above fields and wrapping them; correct autocomplete tokens (given-name, family-name, organization-title, email, organization, url); the website field uses inputMode="url" with an "example.com" placeholder so "acme.co.za" is not rejected; only the optional field is marked; "Next, you will pick a time." sets the expectation; the bot check is a hidden field, not a CAPTCHA, and a real Tab walk skipped it.
- Contact puts the real details on screen: every channel shows its number or address as text, its hours, and a direct tel:, mailto: or wa.me link, so visitors can act at once or copy the details, and the hours stop someone phoning at 9pm.

## Persona Red Flags (batch)

- Jordan (first-timer), /signup: "Account signup is in the Merchant Portal" (SignUp.tsx:23): what is that? "Continue to signup" gives no list of what KYC needs, no time or cost and no regulator, and they are sent to a different domain with a different look and no warning.
- Sam (screen reader or keyboard): on Book a call errors exist only as native pop-ups and fields get no aria-invalid; after "Choose a time" focus is lost because the form that held it unmounts and nothing announces the calendar; on Contact "Start a chat" and "Get started free" open new tabs with no notice (Contact.tsx:147, :175-183); on the 404 the page's only h1 is "404", hidden under the header on phones.
- Riley (stress tester): refreshing on step 2 wipes every answer; autofill plus a quick click gets "Please check your details" although nothing is wrong; in Calendly's details step all answers are packed into one editable line and can be deleted by accident; if a password manager ever fills the hidden bot-check field, "Something went wrong" can never succeed and no other route is offered.
- A head of payments at a large platform booking a call (from PRODUCT.md Users): nothing on /book-a-call shows platform pay-ins and payouts, the Sunbet proof or the FSCA sentence; "Industry" is free text; nothing says who they will meet; reaching Contact from the footer they find only support lines, and at 1024 to 1179px the header has no "Talk to the team" button.
- A small shop owner signing up alone (from PRODUCT.md Users): through "Talk to the team" they meet a required Company website and Job title and volume bands in USD when they think in rand; through /signup they get no pricing (ePOS R150 a month or a free QR code), no KYB checklist and no reassurance.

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

- If the homepage's split closing block ("Sign up, verify, and get paid" next to "Rather talk it through first?") is the site's best conversion moment, why are /signup and /contact not simply that block, on the stage?
- Does /book-a-call need nine required answers before showing a single open slot, or could the calendar come first and the qualifying questions follow inside the booking, where Calendly already asks them?
- Should /contact exist as a separate page at all? One "Talk to us" page could split "I'm starting with Ezeebit" from "I'm already a merchant" in its first screen.
