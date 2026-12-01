# Polish log, 1 December 2026

Follows the critique and audit of the 23 pages not covered before (reports in the critique and audit folders beside this file, written 1 December). Scope chosen by the team: bugs and shared fixes, claims and licence wording, doors and labels, and page rebuilds. The scores in the critique and audit folders are from before these fixes; re-run /impeccable critique on a page to get a fresh score.

## Decisions recorded
- Online: Shopify has a ready-made plugin. WooCommerce and Magento are built to order with the team; never shown as installable or "coming soon".
- Unapproved claims are removed and replaced with approved wording: the FSCA sentence from one constant, "same day", "1% or less".
- The Terms and Privacy text on /resources/legal, and the older blog posts in src/pages/BlogPost.tsx (December 2025 and earlier, and the April 2026 policy post), stay exactly as issued. Only the page around them changed.
- The May 2026 checkout post and the July 2026 Sunbet post are not "older": they were kept, and their claims were fixed.

## Done
Shared
- FAQ search no longer crashes on "+27", "(" or "*" (FAQ.tsx highlightText); a route error boundary now shows a way back instead of a blank site (RouteErrorBoundary.tsx).
- PageHero: the two heading lines have a space between them; the search box has a readable placeholder, a clear button and a spoken result count (used by the hub, FAQ, Manual, blog and directory).
- NewTab (sr-only "(opens in a new tab)") on 55 external links across 21 files; Home now imports the shared one.
- HERO_TRUST (src/lib/heroTrust.tsx): the exact FSCA sentence and the KYC/KYB line under the hero on In-store, Online, Platforms, Payouts, Wallets, OTC, Pricing, Sign-up and Legal; the FSCA sentence on Developers, About and Contact.
- ScrollToTop goes to an in-page heading when the link names one (#terms-5-...), otherwise to the top.
- darkHero.ts: /resources/legal, /signup, /blog/* and /resources/stores/* open on the dark hero.

Pages
- Online: no blur or "Coming Soon"; WooCommerce and Magento say "built to order" with Talk to the team; platform tabs have aria-pressed; title, FAQ data, hero, Solutions, FAQ, Home and llms.txt all match.
- In-store: rebuilt (ePOS and QR code side by side with the R150 price, real headings, steps, merchant logos, one close).
- Pricing: four plan cards became a rate ledger; unlisted offers removed; labels paired.
- Developers: environment switch is a blue pill with status dots (was 2.15:1 and 2.54:1), copy buttons named and announced, endpoint tabs wrap to 3x2 on phones, badge contrast fixed, labels aligned.
- Payouts, Wallets, OTC, Platforms: paraphrased licence wording replaced; speed claims and superlatives removed; OTC leads with Talk to the team; closings paired.
- About: unapproved figures out, duplicate React key fixed, investor credits readable, images lazy, closing rewritten.
- Careers, Contact: licence wording, "instantly", "24/7" qualified, hype closing rewritten, one filled button on Contact, chat widget frames removed on leaving.
- Legal: dark hero, pill tabs that write the address, "On this page" list from the clause headings, 68-72 character lines, Compliance tab rebuilt from the shared entity data with the exact sentences. Terms and Privacy text verified identical (76,273 characters).
- User Manual: all nine coins, tabs and flows have aria-pressed, accordion has aria-expanded, tabs wrap on phones, #tab links, search results open the answer clicked, "Get started" label, "usually instant" removed.
- Resources hub: real content only, whole-card links, tools list, search that hands off to the FAQ and Manual (?q=), linked from the footer as "Help centre".
- FAQ: questions are headings linked to their answers; ?q= opens a search.
- Blog index: pill categories with wrap on phones, featured post not repeated, no tutorials promise, closing paired.
- Blog post template: dark header, named share buttons, heading rhythm restored, 68ch running text.
- The May 2026 checkout post and July 2026 Sunbet post (and the FAQ data behind them): removed "68% cheaper", "130+ stores", the 40,000 transactions figure, every "instant", "in seconds" and "within minutes", the "100%" absolutes, "faster, cheaper", "the first" and "only African ... partner"; the FSCA sentence is exact; the plugin line matches the Shopify-only decision; the headline "Africa's most comprehensive crypto checkout" is now "A crypto checkout for Africa that takes any wallet" (same URL). Every other post is identical to before.
- Where to Spend: one link per card, location and "in store or online" line, branch addresses searchable, how-to-pay line, wrapped categories, no Pexels fallback.
- Store pages: dark hero, one back link, steps for the customer, support line, no floating button, no "instant".
- 404 and Sign-up: 404 clears the header and uses flat cards; Sign-up is on the shared hero with the real steps and published pricing.

## Not done
- Blog covers: the Sunbet and checkout cover images still say "ZAR T+1 Settlement" and "From 1%" (they are images and need a design export). The restricted-wallets post (November 2026) was left as issued, including 53 source links without a new-tab notice.
- Images: no resizing tool here. Lazy loading and dimensions added where I rewrote; the big files (blog covers up to 17x oversized, ~3 MB of directory photos, the 6000x4800 ePOS image, the header logo) are not resized.
- Developers: signing a request is still not shown (needs the exact string-to-sign); sample inconsistencies (payout.ezeebit.com in the UAT response, payId mismatch) and the "UAT account" route to the production sign-up are unchanged.
- Book a call: untouched (nine required fields, privacy line, validation, focus after the step change, false "check your details" for fast autofill).
- Payouts, Wallets and OTC still share one card template.
- Manual: still opens on Getting started; no refund or wrong-network steps; no real ePOS screens.
- FAQ: no link to a single question. Directory: no city or in-store filter and no coins per store (the data is not normalised).
- Content to confirm: Careers "(hybrid)" against "we work from our office"; About "Founded in 2023" against the 2022 registration; Ritual still a "limited-time pop-up"; Sunbet's card has no 18+ note.
- Contact: the widget cleanup could not be tested here because the page loads Zendesk from the internet.
- Em dashes remain in Careers (2), the Manual (2) and blog excerpts.

## Checks
Type check passes. Production build and pre-render: 60 routes, 0 failed. Every changed page loads with no errors and no overflow at 1440 and 375 (Contact and Book a call not opened, see above). Detector over the changed files: 0 primary, 47 advisory type-size notes, nearly all older.
