# December 2026 SEO and topical-authority implementation

Date: 3 December 2026
Branch: `seo/december-2026-topical-authority`
Stacked on: `seo/december-2026-confirmed-payment-dates` (PR #4)

This is the record of what was audited, what was changed and what remains open. It is not a
research-only report: the changes listed here are in this branch.

## 1. What PR #4 already covered

PR #4 (`seo/december-2026-confirmed-payment-dates`) had already:

- corrected the December 2026 payment page to confirmed 2, 3 and 4 December dates and the
  7 December review arrangement;
- added the January 2027 dates and the 28 December to 4 January office closure to that page;
- rewritten the SRD extension article so the March 2028 date is described as reported and
  subject to formal implementation, while the March 2027 extension is the confirmed one;
- shortened AdSense-risky metadata and removed unverified office addresses.

This branch therefore did not repeat that work. It fixes the layer PR #4 left inconsistent
(the payment-date source of truth) and builds the linking, FAQ and audit work on top.

**Defect found in PR #4:** `content/payment-dates/2026-december.json` was edited by hand, but
`lib/data/paymentDates.ts` still marked December `provisional` with an estimated SRD row and
no `confirmedOn` date. `npm run validate:content` and `npm run dates:check` both failed on the
branch before this work (140 passed, 1 failed). The content table is generated from the data
file, so the correct fix was in the data layer, not another hand edit.

## 2. Data and date corrections

| File | Change |
| --- | --- |
| `lib/data/paymentDates.ts` | December 2026 marked confirmed (`confirmedOn: 2026-11-30`), current-month flags corrected, review day 7 December kept, notes/description rewritten around the confirmed dates, office closure and January 2027 cycle. Reference date moved to 3 December 2026. |
| `lib/data/srd.ts` | December 2026 SRD window now carries `unconfirmed: true` and displays "Not announced"; no invented batch dates. |
| `scripts/lib/payment-dates.mjs` | Generated SRD status reads "Not announced — check the SRD portal" for unconfirmed months. |
| `content/payment-dates/2026-december.json` | Table regenerated from the data file: Older Persons 2 Dec (paid), Disability 3 Dec, Children 4 Dec, review cases 7 Dec, SRD "Not announced". |
| `content/payment-dates/*-grant-payment-dates.json` | Status column regenerated after the reference-date change. |

January 2027 dates (5, 6, 7 January; review cases 8 January) remain on the December page as a
verified table, which is where PR #4 put them. A standalone `/payment-dates/2027-january` page
is deliberately deferred: it would be thin this far out and needs its own SRD window, which
has not been announced.

## 3. Internal-link audit tool

New: `scripts/internal-link-audit.mjs`, run with `npm run audit:links` (`--json` for machine
output). It is read-only and resolves routes from:

- static App Router pages and route handlers;
- redirect sources in `next.config.ts`;
- published content slugs;
- office ids generated from `lib/data/offices.ts`.

It reports orphans, weakly connected pages, broken destinations and cross-family title
overlap, and prints the seven watchlist pairs from the brief with their editorial decision.
It exits non-zero only for a broken internal destination, so it can run in CI.

Before and after (content-level links only):

| Metric | Before | After |
| --- | ---: | ---: |
| Published pages audited | 139 | 139 |
| Orphans (no inbound content link) | 31 | 9 |
| Weakly connected (1 inbound source) | 18 | 24 |
| Broken internal destinations | 2* | 0 |

\* Both "broken" destinations were office routes that exist through `lib/data/offices.ts`; the
audit now resolves them. The underlying content files are drafts, so the pages render the
"details not independently verified" variant. That is a content-ownership question, not a
broken link, and is left for a separate cleanup.

Weakly connected rose because former orphans gained their first link. The 24 remaining are
mostly child pages whose parent link is their main discovery path (medical assessment, means
test detail, court-order guide, appeal documents), which is structurally correct.

The nine remaining orphans are the nine provincial hubs. They are reachable from `/provinces`
but receive no contextual link from another content page. Adding links from unrelated guides
would be filler, so this is documented rather than forced.

## 4. Pages improved

Related-page additions (60 link entries across the branch):

- **SRD R370 pillar** → status check, monthly review, payment methods, reconfirm guide,
  appeal after decline, December payment dates, SRD extension news, Cash Send guide.
- **Disability Grant pillar** → how to appeal, means test, suspense/restoration, declined
  status, payment not reflecting, December dates, documents checklist.
- **Child Support Grant pillar** → means-test detail, CSG payment dates, caregiver
  eligibility, foster-parent eligibility, documents checklist, appeal after decline.
- **Older Person Grant pillar** → grant amounts, payment methods, approved status, December
  dates, grant increases news.
- **Grant review cluster** → review-crackdown article now connects to the restoration guide,
  eLife certification, bank-verification status and the contact route.
- **Banking cluster** → bank-verification page gained two FAQs and a status link; payment
  methods links to balance checking; update-bank-details links to the consent form.
- **Status cluster** → declined ↔ cancelled, no-records ↔ deceased record, pending ↔
  pending-30-days, pending-30-days ← status guide, UIF status ← UIF appeal guide.
- **Downloads and appeals** → templates now have inbound links from the documents checklist,
  appeal guide and consent/bank-change pages.

Inline contextual links added in prose (rendered as descriptive anchors):

- Disability pillar → medical assessment walkthrough, and → SRD pillar for the comparison.
- Child Support pillar → means-test detail on the existing "means test" phrase.
- Older Person pillar → how to appeal on the "Independent Tribunal for Social Assistance
  Appeals" phrase.
- Grant review article → restoration guide on "permanent grant review".

The audit confirms every internal destination resolves.

## 5. Topic clusters completed

| Cluster | Parent | State |
| --- | --- | --- |
| SRD R370 | `/grants/srd-r370-grant` | Parent links to registration/apply, eligibility, monthly review, status meanings, appeals, payment methods, no-bank collection and the extension news. |
| Disability | `/grants/disability-grant` | Parent links to eligibility, medical assessment, documents, application, reviews/restoration, payment dates and appeals. |
| Child Support | `/grants/child-support-grant` | Parent links to caregiver eligibility, means test, documents, application, payment dates, foster care distinction and appeals. |
| Older Persons | `/grants/older-person-grant` | Parent links to eligibility, means test, application, review notices, payment dates and banking. Grant-in-Aid was already linked. |
| Banking | `/banking` | Hub lists all banking guides dynamically; guides now cross-link verification, detail changes, Cash Send, no account, third-party accounts, card replacement and missing payments. |
| Grant reviews | review-crackdown + suspense guide | Review notice → documents/means test → suspension → restoration → appeal, with official channels on the contact page. |

## 6. Cannibalisation decisions

| Pair | Decision |
| --- | --- |
| `/payment-dates/2026-august` vs `/news/august-2026-payment-dates` | Keep separate. Calendar owns the schedule; news retitled to "SASSA Added a Fourth August 2026 Payment Day: What Changed" and now explains the change. Calendar links to it. |
| `/payment-dates/2026-september` vs `/news/september-2026-payment-dates` | Keep separate. News retitled to the announcement framing; calendar links to it. |
| `/payment-dates/2026-november` vs revised news | Keep separate. Calendar carries dates; news explains why the schedule moved. Already cross-linked. |
| `/guides/how-to-apply-sassa-grant` vs `/banking/how-to-register-for-srd-portal` | Keep separate. One is the grant application process; the other is SRD portal account setup. Titles already distinguish them. |
| `/guides/how-to-check-sassa-status` vs `/grants/srd-r370-grant/status-check` | Keep separate. Channel-by-channel checking vs SRD status-code meanings. Each now links to the other. |
| SRD pillar vs extension news | Keep separate. Pillar is evergreen eligibility/process; news is the policy record. Pillar links to the news with the confirmed-vs-reported caveat. |
| Disability pillar vs medical assessment | Keep separate. Pillar summarises; the child page walks through Form A and the District Surgeon. |

No redirects and no deletions were made. No indexed URL changed.

## 7. FAQs added and evidence

| Page | Question | Evidence |
| --- | --- | --- |
| SRD pillar | Is the SRD grant increasing to R700? | DSD/MTBPS coverage checked: the February 2026 extension kept R370; the October 2026 MTBPS reporting describes a duration extension to March 2028, not an increase. |
| SRD pillar | Someone applied for SRD using my ID number. What should I do? | SASSA's published fraud hotline (0800 60 10 11) and existing scam guidance already on the site. |
| Disability pillar | What is the referral form for the disability medical assessment? | The existing medical-assessment walkthrough documents Form A, the treating doctor's role and the District Surgeon review. |
| Bank verification | Does SASSA check all my bank accounts? | The page already explains automated account/ID matching. The answer deliberately does not claim what SASSA can see and points to truthful declaration. |
| Bank verification | Can my grant be paid into someone else's bank account? | Account must match the beneficiary; Cash Send is the documented alternative. |
| Update bank details | Can I switch my SASSA grant payment to FNB? | Existing page documents own-name accounts, verification and next-cycle cut-off. |

Existing FAQs already covered eLife camera access, appointment travel, review notices, card
loss and missing payments, so no duplicate blocks were created.

## 8. Official sources checked

- Department of Social Development, "SASSA confirms 2026/2027 social grant payment schedule
  and increases" (27 October 2026): December 2026 (2, 3, 4) and January 2027 (5, 6, 7).
- SASSA festive-season statement of 30 November 2026, as reported by IOL, DFA, Bizcommunity,
  Current Affairs ZA, Globe Post and MDNtv: office closure 28 December 2026 to 4 January 2027,
  fourth-day review payments on 7 December 2026 and 8 January 2027.
- Existing site sources for SRD extension status (PR #4): SAnews/DSD February 2026 notice,
  Black Sash MTBPS analysis, GroundUp and Newsday reporting.
- `sassa.gov.za`, `srd.sassa.gov.za` and `gov.za` remain the linked official destinations.

No December SRD batch date was published in the sources checked, so none is stated.

## 9. Validation and build

Run on this branch after all edits:

```
npm run validate:content   → 141 passed, 0 failed
npm run dates:check        → 0 tables out of date, 0 problems
npm run freshness          → 139 published, 22 stale (see below)
npm run audit:links        → 0 broken internal destinations
npm run lint               → passes with pre-existing warnings only
npm run build              → succeeds
```

Freshness: 22 pages are older than their classification threshold. Seven news articles are
about 100 days old against a 90-day limit; twelve monthly payment pages and the three
grant-date pages are 44 days old against a 35-day limit. Past-month pages do not need a new
review date simply because time passed, and back-dating `lastReviewed` would be false. They
are left flagged rather than cosmetically refreshed.

## 10. Remaining work

1. **Merge order.** Merge PR #4 first, or merge this branch into it. The diff here assumes
   PR #4's December correction and SRD rewording are present.
2. **Combined Search Console export.** Only aggregate query and page tables were supplied.
   Query-to-page mapping, and therefore per-URL query intent, still needs the combined
   export before further title experiments.
3. **Standalone January 2027 page.** Worth creating in late December once the SRD January
   window is announced.
4. **Provincial hubs.** Nine hubs still have no contextual inbound link. A province selector
   with real local content would justify links; generic cross-links would not.
5. **Office content duplicates.** `content/offices/*.json` are drafts while
   `lib/data/offices.ts` generates the live office entries. Decide which is authoritative
   before publishing office details.
6. **Stale monthly pages.** If the site wants a clean freshness report, past months need a
   rule change (for example, stop ageing months that have already been paid) rather than
   edited dates.
7. **Deferred queries.** Appointment booking, FNB-specific transfer steps and "which accounts
   SASSA can see" need official documentation before they get dedicated answers.
