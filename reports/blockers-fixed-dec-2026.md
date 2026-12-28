# sassagranthub.co.za — blocker round

Date: 27 December 2026
Repo: sassa-iinfo (Next.js 15, OpenNext on Cloudflare Workers)

This round closes the six blockers listed in
`reports/implementation-2027-readiness-dec-2026.md`. Nothing was deployed.

## 1. Contact details — fixed, one gap left

The contact page now shows a real publisher, not an email address alone:

- Publisher: 44Tag Studios, Johannesburg, South Africa.
- Editor: Lucky Cungwa, with a link to his editor page.
- Phone: 069 494 4349 (also a tap-to-call link).
- WhatsApp: wa.me/27694944349.
- Email: 44tagstudios@gmail.com.
- Working hours: Monday to Friday, 09:00 to 17:00 (SAST).
- Reply promise: a factual correction is acknowledged within two working days.

Every detail comes from the operator's own contact page
(44tagstudios.co.za/contact), checked on 27 December 2026. No street address is
published there, so none was invented. The same details are now in the site's
Organization and ContactPage structured data (`lib/site.ts`,
`lib/json-ld.ts`).

Gap: a full street address is still missing. If the publisher has one they are
willing to publish, it closes the last part of this blocker.

## 2. Named medical or legal reviewer — cannot be fixed honestly, so the claim changed

No clinician or lawyer works on this site, so no fake name was added. Instead:

- `lib/schema/contentSchema.ts` has a new optional `contentStandard` field
  (`medical` or `legal`).
- `components/ContentStandardNotice.tsx` renders a standing notice on those
  pages. It says the page is not medical or legal advice, that no doctor, nurse
  or lawyer reviews it, and where to get real help.
- 16 pages carry it: the four medical-assessment and disability/care-dependency
  grant pages, and all eleven appeal guides plus the appeals hub.
- `/editorial-policy` has a new "Health and Legal Content" principle that states
  the same limit, and a correction-log entry.

This is the honest version of the signal AdSense looks for. A real reviewer
would still be better, but that is a hiring decision, not a code change.

## 3. Stale dates — fixed by a real review, not by rewriting dates

81 content files still showed `lastUpdated: 2026-08-25`. Before touching them I
checked their facts:

- All grant amounts were compared with the 2026/27 figures: Older Person and
  Disability R2,400, War Veterans R2,420, Child Support R580, Foster Care
  R1,300, Care Dependency R2,400, Grant-in-Aid R580, SRD R370.
- All means-test limits were checked: R112,200 / R224,400 a year for income and
  R1,584,000 / R3,168,000 for assets; SRD income limit R624 a month.
  Sources: SASSA's means-test leaflet (amounts at 1 April 2026) and National
  Treasury's 2026 Budget material.
- Payment tables are machine-checked against `lib/data/paymentDates.ts`.

Result: 95 pages now carry `lastReviewed: "2026-12-27"` and show
"Last updated: 2026-08-25 | Reviewed: 2026-12-27". `lastUpdated` was not
changed where the text did not change, so no date claim is false.

`npm run freshness` now reports 0 stale pages of 143.

## 4. Offices — already fixed before this round

`lib/data/offices.ts` holds 40 offices across all nine provinces, so the
"only two offices" note in the last report was out of date. All nine province
pages now have office records behind them. Nothing was changed here.

## 5. Backlinks — not a code problem

Nothing in the repository can create inbound links. This stays open. The useful
next steps are outside the code: a Google Business Profile for 44Tag Studios,
listings on South African grant and money sites, and replies to journalists or
forums that need a source. Do not buy links.

## 6. 2027 increase tracker — added

New page: `/news/sassa-grant-increase-2027`
(`content/news/sassa-grant-increase-2027.json`).

- States plainly that no 2027 increase is announced as at 27 December 2026.
- Table of every amount in force now.
- Steps that explain how an increase is decided and paid (February Budget,
  DSD confirmation, 1 April start).
- The 2026/27 means-test limits, so readers see that an increase does not
  change the test.
- Scam warning: no one can buy a bigger grant.
- How and when the page is updated.
- Five FAQs with FAQ structured data.
- Sources: National Treasury, SASSA leaflet, DSD, SASSA.

Linked from the payment-dates hub and from the Updates index.

## 7. Errors found and fixed during the review

The amount check found three real arithmetic errors on YMYL pages. The sliding
scale works on annual income (R1 less for every R2 a year), and the pages had
applied it to monthly income:

- Older Person, Disability and Care Dependency pages said the grant reaches
  zero at R117,000, R229,200 and R292,800. The correct figures are R169,800
  (single), R282,000 (married) and R345,600 (single caregiver).
- The Older Person Grant examples divided an annual reduction by the month.
- The Child Support Grant page said the grant is reduced on a sliding scale.
  It is all or nothing: no partial grant is paid.

All four pages were corrected, dated 27 December 2026 and added to the
correction log on `/editorial-policy`.

## 8. Checks run

- `npm run validate:content`: 145 passed, 0 failed.
- `npm run dates:check`: 0 problems.
- `npm run freshness`: 143 published pages, 0 stale.
- `npm run build`: exit 0, all pages prerendered, warnings only (the known
  `<img>` and `<a>` lint warnings).
- Local production server, all returned 200: `/contact`,
  `/news/sassa-grant-increase-2027`, `/grants/disability-grant`,
  `/editorial-policy`, `/payment-dates`, `/sitemap.xml`.
- `/contact` shows the publisher name and phone number.
- The new page has the right title and canonical
  `https://www.sassagranthub.co.za/news/sassa-grant-increase-2027`.
- The medical notice appears on `/grants/disability-grant` and the legal notice
  on `/appeals/how-to-appeal`.
- An old page (`/guides/how-to-apply-sassa-grant`) shows
  "Last updated: 2026-08-25 · Reviewed: 2026-12-27".
- `sitemap.xml` has 152 URLs and lists the new page.
- Not checked: layout on a real phone, and a real-mouse click-through of every
  page.

## 9. What to do next

1. Deploy: `npm run cf:deploy`. The live site must show the 2027 dates and the
   new contact details before any application.
2. Wait two to four weeks after the deploy.
3. Apply for AdSense.
4. Optional: add a street address, and start earning real backlinks.
