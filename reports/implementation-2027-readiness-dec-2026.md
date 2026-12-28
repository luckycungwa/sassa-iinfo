# sassagranthub.co.za — 2027 readiness and AdSense round

Date: 27 December 2026
Repo: sassa-iinfo (Next.js 15, OpenNext on Cloudflare Workers)

This report records what changed, what was tested and what still blocks an
AdSense application. Nothing was deployed.

## 1. What was wrong before this round

Taken from the existing audit (`reports/ymyl-adsense-audit-dec-2026.md`) and
from reading the code.

- The whole site stopped at 2026. The homepage, the payment-dates hub and the
  sitemap had no 2027 payment dates, two days before January 2027.
- The SRD R370 section had no 2027 windows and no plain statement that SASSA
  had not published the 2027 batch dates.
- Every article was signed by an anonymous "SASSA Grant Hub Editorial Team".
  AdSense and Google's helpful-content guidance expect a named person who is
  responsible for the content.
- There was no consent notice and no Google consent-mode default. AdSense
  served ads with no consent signal.
- The footer and the payment-dates hub still advertised "2026".

## 2. What was verified before writing content

Checked on 27 December 2026 against official sources:

- The Department of Social Development published the 2026/2027 social grant
  payment schedule, approved by National Treasury on 20 March 2026.
  - January 2027: 5 January (Older Persons), 6 January (Disability),
    7 January (Children's grants).
  - February 2027: 2, 3, 4 February.
  - March 2027: 2, 3, 4 March.
- No 2027 grant increase has been announced. The Budget Speech is in
  February 2027 and increases normally start in April.
- SASSA has not published the SRD R370 batch dates for 2027.
- SASSA offices closed on 28 December 2026 and reopen on 4 January 2027.

Only these facts were published. No later 2027 dates and no increase figures
were invented.

## 3. Changes made

Data and pages

- `lib/data/paymentDates.ts`: added January, February and March 2027 with
  `status: "confirmed"` and `confirmedOn: "2026-03-20"`. Schedule review date
  set to 27 December 2026.
- `lib/data/srd.ts`: added 2027-01/02/03 windows marked `unconfirmed`, shown
  as "Not yet announced".
- New pages: `content/payment-dates/2027-january.json`, `2027-february.json`,
  `2027-march.json`. Each page has a confirmed date table, the current amounts,
  a scam warning about fake increases, the SRD section, the office-closure
  note, a checklist, five FAQs, sources and related links.
- `app/(site)/payment-dates/page.tsx`: hub now covers 2026 and 2027, with a
  January 2027 link and a new FAQ.
- `app/(site)/layout.tsx` and `app/(site)/page.tsx`: titles no longer say
  2026. Footer now says "Payment Dates 2027" and "view the 2027 payment
  schedule".
- `npm run dates:sync` regenerated the December 2026 and three grant date
  tables so every table matches the data file.

Authorship

- 110 content files: byline changed from "SASSA Grant Hub Editorial Team" to
  "Lucky Cungwa" (the publisher), with roles Editor, Senior Editor or Founder.
  No new person and no new credential was invented.

Consent

- `app/(site)/layout.tsx`: Google consent mode v2 defaults, all set to
  `denied`, written before any tag loads. A stored "granted" choice upgrades
  them, and a stored choice hides the notice before first paint.
- `components/ConsentBanner.tsx`: small bottom notice with "Essential only"
  and "Accept ads". It is plain server HTML, hidden by CSS, so it cannot
  cause a hydration mismatch.
- `components/ConsentSettings.tsx`: footer link "Ad & cookie settings" clears
  the stored choice so a visitor can change their mind.
- `app/globals.css`: one rule that hides the notice once a choice is stored.

## 4. Tests run

- `npm run build`: pass. Content validation 144/144 files pass, 203 static
  pages built, lint and type checks pass with warnings only (pre-existing
  `<img>` and `<a>` warnings).
- `npm run validate:content`: 144 passed, 0 failed.
- `npm run dates:check`: 0 files updated, 0 problems.
- Local production server, pages returned 200: `/`, `/payment-dates`,
  `/payment-dates/2027-january`, `/payment-dates/2027-february`,
  `/payment-dates/2027-march`, `/sitemap.xml`.
- `sitemap.xml` now has 151 URLs and lists the three 2027 pages.
- The January 2027 page has the right title, canonical
  (`https://www.sassagranthub.co.za/payment-dates/2027-january`), OG title,
  OG description and OG URL.
- Consent, checked in the browser on the production build:
  - First visit: notice shows.
  - "Essential only": stores `denied`, sends a consent `update` with all four
    signals `denied`, notice hides.
  - "Accept ads": stores `granted`, sends a consent `update` with all four
    signals `granted`.
  - Return visit: notice stays hidden.
  - No React hydration error in the console.
- Not tested: the banner on a real phone, and a full click-through of every
  page. Clicks near the bottom of the browser panel did not reach the page in
  this tool, so the button handlers were tested by dispatching the click in
  the page.

## 5. Not done

- Nothing is committed, pushed or deployed. Deployment is one command
  (`npm run cf:deploy`) when you decide.
- No Search Console or AdSense access, so the application history, the
  rejection reasons and the rejection date could not be checked.

## 6. What still blocks an AdSense application

Ordered by size of the problem.

1. Contact details. The contact page gives only `44tagstudios@gmail.com`. A
   real publisher address and a named person, or a business address, are
   normal AdSense expectations for a YMYL site.
2. No named reviewer with a health or legal background for the medical and
   appeals content. The site now names an editor, but the medical-assessment
   and appeal pages are still written by that editor alone.
3. Old pages. 96 content files still show `lastUpdated: 2026-08-25`. A date
   that old on most of the site looks stale to a reviewer.
4. Thin local data. Only two office records (`gp-pretoria-central`,
   `wc-cape-town`) feed the office pages, while nine province pages promise
   office information.
5. No backlinks. A new domain with almost no inbound links is a common
   AdSense refusal reason, and nothing in the code can fix it.
6. No 2027 grant-increase tracker page, which is the next likely search
   demand after the February 2027 Budget.

## 7. Readiness

The site is in much better shape than before this round: the content is
current into 2027, the byline is a real person, consent mode is in place, and
the build is clean. Items 1, 3 and 4 above are still visible to a reviewer.

## 8. When to reapply

This cannot be dated exactly without the AdSense account history. Use these
rules instead:

- Deploy these changes first. A reviewer must see the 2027 dates, not the 2026
  ones.
- Wait at least two to four weeks after deploying, and only apply once the
  contact address and the stale dates are fixed.
- If a rejection is already on record, follow the date in that email. AdSense
  normally asks you to wait about two weeks before you apply again, and a
  repeat application with no visible change is refused again.
- A sensible target is after the February 2027 Budget, when the site can add
  the confirmed 2027 increase figures. That gives the reviewer fresh,
  verifiable content.
