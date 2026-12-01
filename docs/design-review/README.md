# Design review

Reviews of the ezeebit.com marketing site by Impeccable, an AI design review tool, run on 26 and 27 November and 1 December 2026. Every page has two reports: a **critique** (a design review) and an **audit** (technical quality).

## How to read them

- **Critique**: scored on Nielsen's ten usability heuristics, 0 to 4 each. Pages whose job is to persuade score "Flexibility and efficiency" as not applicable, so their maximum is lower than 40; read the percentage and band. Each page was reviewed twice, in isolation: a design review (hierarchy, copy, personas, states) and a scan with browser measurements (contrast, touch targets, overflow, images).
- **Audit**: five technical dimensions (accessibility, performance, theming, responsive design, implementation integrity), 0 to 4 each, out of 20. The measurements are evidence; the scores are a judgment from that evidence.
- **Severity**: P0 blocks a task, P1 is a major problem to fix before release, P2 is a minor problem, P3 is polish.
- **These scores are from before the fixes.** The fixes made on the same branch, and what was left, are in [polish-log-2026-12-01.md](polish-log-2026-12-01.md). Run the review again on a page to get a fresh score.

## Scores

| Page | Critique | Audit |
|---|---|---|
| Homepage (27 Nov) | [26/36, Good](critique/2026-11-27T07-00-42Z__src-pages-home-tsx.md) | [14/20, Good](audit/2026-11-27T07-25-09Z__src-pages-home-tsx.md) |
| Solutions pages (all eight) (26 Nov) | [24/36, Acceptable](critique/2026-11-26T20-49-08Z__src-pages-solution-tsx.md) | [14/20, Good](audit/2026-11-26T20-54-44Z__src-pages-solution-tsx.md) |
| In-store | [18/32, Acceptable](critique/2026-12-01T10-57-04Z__src-pages-instore-tsx.md) | [11/20, Acceptable](audit/2026-12-01T10-57-04Z__src-pages-instore-tsx.md) |
| Online | [23/36, Acceptable](critique/2026-12-01T10-57-10Z__src-pages-online-tsx.md) | [11/20, Acceptable](audit/2026-12-01T10-57-10Z__src-pages-online-tsx.md) |
| Platforms | [28/36, Good](critique/2026-12-01T10-57-11Z__src-pages-platforms-tsx.md) | [15/20, Good](audit/2026-12-01T10-57-11Z__src-pages-platforms-tsx.md) |
| Payouts | [24/36, Acceptable](critique/2026-12-01T10-57-11Z__src-pages-payouts-tsx.md) | [13/20, Acceptable](audit/2026-12-01T10-57-11Z__src-pages-payouts-tsx.md) |
| Wallets | [24/32, Good](critique/2026-12-01T10-57-11Z__src-pages-wallets-tsx.md) | [13/20, Acceptable](audit/2026-12-01T10-57-11Z__src-pages-wallets-tsx.md) |
| OTC desk | [19/32, Acceptable](critique/2026-12-01T10-57-11Z__src-pages-otc-tsx.md) | [13/20, Acceptable](audit/2026-12-01T10-57-12Z__src-pages-otc-tsx.md) |
| Pricing | [20/32, Acceptable](critique/2026-12-01T10-57-12Z__src-pages-pricing-tsx.md) | [15/20, Good](audit/2026-12-01T10-57-12Z__src-pages-pricing-tsx.md) |
| Developers | [27/40, Acceptable](critique/2026-12-01T10-57-12Z__src-pages-developers-tsx.md) | [12/20, Acceptable](audit/2026-12-01T10-57-12Z__src-pages-developers-tsx.md) |
| Resources hub | [17/40, Poor](critique/2026-12-01T10-57-12Z__src-pages-resources-tsx.md) | [14/20, Good](audit/2026-12-01T10-57-13Z__src-pages-resources-tsx.md) |
| About | [23/36, Acceptable](critique/2026-12-01T10-57-13Z__src-pages-about-tsx.md) | [12/20, Acceptable](audit/2026-12-01T10-57-13Z__src-pages-about-tsx.md) |
| Careers | [24/36, Acceptable](critique/2026-12-01T10-57-13Z__src-pages-careers-tsx.md) | [15/20, Good](audit/2026-12-01T10-57-13Z__src-pages-careers-tsx.md) |
| FAQ | [23/40, Acceptable](critique/2026-12-01T10-57-13Z__src-pages-faq-tsx.md) | [14/20, Good](audit/2026-12-01T10-57-13Z__src-pages-faq-tsx.md) |
| Legal | [21/40, Acceptable](critique/2026-12-01T10-57-14Z__src-pages-legal-tsx.md) | [13/20, Acceptable](audit/2026-12-01T10-57-14Z__src-pages-legal-tsx.md) |
| User Manual | [23/40, Acceptable](critique/2026-12-01T10-57-14Z__src-pages-usermanual-tsx.md) | [12/20, Acceptable](audit/2026-12-01T10-57-14Z__src-pages-usermanual-tsx.md) |
| Ezeebit Resources (QR landing) | [25/36, Acceptable](critique/2026-12-01T10-57-14Z__src-pages-ezeebitresources-tsx.md) | [15/20, Good](audit/2026-12-01T10-57-14Z__src-pages-ezeebitresources-tsx.md) |
| Blog index | [23/40, Acceptable](critique/2026-12-01T10-57-15Z__src-pages-blog-tsx.md) | [12/20, Acceptable](audit/2026-12-01T10-57-15Z__src-pages-blog-tsx.md) |
| Blog post template | [22/40, Acceptable](critique/2026-12-01T10-57-15Z__src-pages-blogpost-tsx.md) | [11/20, Acceptable](audit/2026-12-01T10-57-15Z__src-pages-blogpost-tsx.md) |
| Where to Spend | [20/40, Acceptable](critique/2026-12-01T10-57-15Z__src-pages-wheretospend-tsx.md) | [12/20, Acceptable](audit/2026-12-01T10-57-15Z__src-pages-wheretospend-tsx.md) |
| Store page | [19/40, Poor](critique/2026-12-01T10-57-16Z__src-pages-storedetail-tsx.md) | [13/20, Acceptable](audit/2026-12-01T10-57-16Z__src-pages-storedetail-tsx.md) |
| Book a call | [27/40, Acceptable](critique/2026-12-01T10-57-16Z__src-pages-bookcall-tsx.md) | [14/20, Good](audit/2026-12-01T10-57-17Z__src-pages-bookcall-tsx.md) |
| Contact | [26/40, Acceptable](critique/2026-12-01T10-57-16Z__src-pages-contact-tsx.md) | [13/20, Acceptable](audit/2026-12-01T10-57-16Z__src-pages-contact-tsx.md) |
| 404 | [21/36, Acceptable](critique/2026-12-01T10-57-17Z__src-pages-notfound-tsx.md) | [14/20, Good](audit/2026-12-01T10-57-17Z__src-pages-notfound-tsx.md) |
| Sign-up | [17/32, Acceptable](critique/2026-12-01T10-57-16Z__src-pages-signup-tsx.md) | [15/20, Good](audit/2026-12-01T10-57-16Z__src-pages-signup-tsx.md) |

The Contact and Book a call pages load third-party widgets (Zendesk and Calendly), so they were reviewed with those requests kept to a minimum.
