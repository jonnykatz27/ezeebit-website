---
target: "critique and audit all other pages that still require it: Book a call"
p3_count: 0
url: "http://localhost:5175/book-a-call"
pr: 
title: "Book a call with the Ezeebit team"
total_score: 27
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 1
p2_count: 1
heuristics: [{"n":1,"score":3},{"n":2,"score":3},{"n":3,"score":3},{"n":4,"score":3},{"n":5,"score":2},{"n":6,"score":3},{"n":7,"score":3},{"n":8,"score":3},{"n":9,"score":2},{"n":10,"score":2}]
target_path: "src/pages/BookCall.tsx"
timestamp: 2026-12-01T10-57-16Z
slug: src-pages-bookcall-tsx
---
Method: dual-agent (A: design-review sub-agent · B: detector sub-agent)

# Critique: Book a call (/book-a-call)

Reviewed in one batch with: Sign-up, Contact, 404. Mode: Operate. All ten scored. The Calendly step was read from source and not scanned, because it loads calendly.com..

## Design Health Score

| # | Heuristic | Score |
|---|-----------|-------|
| 1 | Visibility of System Status | 3 |
| 2 | Match System / Real World | 3 |
| 3 | User Control and Freedom | 3 |
| 4 | Consistency and Standards | 3 |
| 5 | Error Prevention | 2 |
| 6 | Recognition Rather Than Recall | 3 |
| 7 | Flexibility and Efficiency | 3 |
| 8 | Aesthetic and Minimalist Design | 3 |
| 9 | Error Recovery | 2 |
| 10 | Help and Documentation | 2 |
| | **Total** | **27/40 (67.5%, Acceptable)** |

## Design Specificity Verdict

Mostly interchangeable with any company in the category; /book-a-call is the one exception. /book-a-call is clearly authored for Ezeebit: it opens on the stage, names the call ("a 30-minute call on Microsoft Teams"), uses the routing questions from Ezeebit's own Calendly form, themes the calendar in Ezeebit Blue and has a fallback for a slow calendar. The other three fail the swap test: Contact reads "Get in touch with our team", "Multiple ways to reach us" and "Don't wait to transform your payment system"; the 404 is the standard giant-blue-numeral template; /signup is a centred headline and a button on white. None of the four states the FSCA sentence in its own body, and none shows a real product card or money moving.

**Deterministic scan:** Source scan: nothing detected in BookCall.tsx. No URL scan was run, by agreement, because the page loads Calendly's widget from calendly.com; the form and its markup were measured in the browser pane and the calendar step from source.

## Priority Issues for this page

### [P1] Book a call asks a lot and reassures nothing

- **Where:** BookCall.tsx:170-214: nine required fields including Job title and Company website (:185-187), free-text Industry (:200-202), no word on where the data goes
- **Why it matters:** This is the conversion for larger businesses. A required website shuts out shops and hospitality, which PRODUCT.md names as merchants, and people handing details to a regulated payments firm expect a privacy line.
- **Fix:** Make Website ("Website or social page") and Job title optional; make Industry a select built from the eight Solutions segments; split the form into "About you" and "Your business"; beside the button add "Your answers go only to the Ezeebit team with your booking" with a Privacy Policy link and the exact FSCA sentence; say who the call is with.
- **Suggested command:** /impeccable clarify

### [P2] The call form's validation, focus and end state

- **Where:** BookCall.tsx:118-131, :159, :207: errors appear only as browser pop-ups at submit with no aria-invalid, aria-describedby or styled error state ("jane@" stayed grey after tabbing away); submitting unmounts the focused form without moving focus, and "Edit details" (:222) does the same in reverse; a user who submits within 4 seconds (autofill) is told "Please check your details" when nothing is wrong (MIN_FILL_MS, :125-127); placeholders are #9CA3AF, 2.54:1 (:64, :186, :201); field focus relies on a 1px border change; after booking there is no site confirmation
- **Why it matters:** Screen-reader and keyboard users lose their place, autofill users are told they made a mistake, and nobody is told the booking worked.
- **Fix:** Validate each field when the visitor leaves it after the first edit and show the message under the field; move focus to a "Pick a time" heading or the "Booking for" strip; make the bot-check timer wait silently; on onScheduled tick step 2 and show "You're booked: a Teams invite is on its way to {email}."
- **Suggested command:** /impeccable harden

## Minor Observations

- BookCall.tsx:149-151: the hero says "the team" twice (kicker "Talk to the team", heading "Book a call / with the team.").
- BookCall.tsx:10-14: the calendar hides its host panel, and the comment says "this page says both", but the page never names the host.
- BookCall.tsx:14 duplicates three token colours (0074e4, 111827, ffffff) in the Calendly URL.
- The scrollIntoView at :131 and html scroll-behavior (index.css:126) are not guarded for reduced motion.
- The h1 name reads "Book a callwith the team." (PageHero.tsx:106-107).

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
