# December 2026 SEO update and audit

Date: 10 December 2026
Site: https://www.sassagranthub.co.za
Data used: Search Console queries and pages exports (10 Sep - 10 Dec 2026), Google Trends top and rising queries for ZA, and the content files in this repo.

## 1. What the data shows

- Total clicks are low and impressions are high, so the site earns visibility but loses the click. The main reason is a low CTR on pages that sit between position 8 and 15.
- Worst click loss on high impressions:
  - `/grants/srd-r370-grant` - 2,393 impressions, 0.84% CTR, position 12.3
  - `/grants/disability-grant` - 2,619 impressions, 0.50% CTR, position 10.7
  - `/eligibility/i-have-no-bank-account` - 1,345 impressions, 2.3% CTR, position 6.9
  - `/payment-dates/2026-november` - 1,207 impressions, 0.41% CTR
- The worst ranking gap is the status-check intent:
  - `/grants/srd-r370-grant/status-check` - 5 impressions, position 78.4
  - Queries in that intent are the largest group in the export: "srd status check", "sassa status check for srd r370", "srd status check using id number", "srd status check balance".
- Rising queries confirm the December window and the appeal intent:
  - "sassa payment dates for december 2026", "december sassa payment dates" (Breakout)
  - "sassa december 2026 grant dates" (Breakout)
  - "sassa appeal status check", "appeal status check", "sassa appeal" (about +60%)
- Competitors `srdstatustool.co.za` and `checkgrantstatus.co.za` compete on one thing: a fast, clear status-check page. They do not compete on payment dates or grant detail. The site already owns the date and grant intent, so the gap is the status-check page, not the whole site.

## 2. Changes made in this update

Data (single source of truth):

- `lib/data/srd.ts`: December 2026 SRD R370 window set to 21-23 December 2026 and the "not announced" flag removed.
- `lib/data/paymentDates.ts`: "as of" date moved to 10 December 2026, December notes and description now state the SRD window.
- `content/payment-dates/*` tables regenerated with `npm run dates:sync`.

Pages refreshed:

- `/payment-dates/2026-december`: new SRD section with the 21-23 December batches, updated hero, callout, intro, FAQ and sources. Updated meta description and keywords.
- `/grants/srd-r370-grant/status-check`: retitled for "SRD status check", new December 2026 block, new "check with your ID number" steps, camera and eLife note, free-check warning, updated status table and keywords. This is the page aimed at the two competitor sites.
- `/grants/srd-r370-grant`: December payment callout and internal links to the status-check page and the December date page.
- `/appeals/appeal-status-check`: retitled for "appeal status check", December note, updated keywords.
- `/guides/how-to-check-sassa-status`: December 2026 status note.
- `/news/srd-r370-grant-extended-to-2028`: December payment update callout, fixed the fixed "23rd-31st" payment line, new update date.

## 3. Checks run

- `npm run dates:sync` - 0 tables out of date after the run.
- `npm run validate:content` - 141 passed, 0 failed. One warning remains: the author of the SRD extension article is not marked verified.
- `npm run build` - run after the content changes.

## 4. Next steps, in order of expected gain

1. Internal links: add a link to `/grants/srd-r370-grant/status-check` from the home page, the SRD grant page hero and the December date page. A page at position 78 needs links more than new words.
2. Title and description rewrite for the three high-impression, low-CTR pages listed in section 1. The current titles do not repeat the query the page answers.
3. Keep one page per intent. Do not build a second status-check page for the competitor keywords. Improve the existing page and give it links.
4. Mark the SRD extension article author as verified, or remove the `verified` flag, so the build has no warning.
5. Recheck in 30 days: position of `/grants/srd-r370-grant/status-check`, CTR of `/grants/srd-r370-grant` and clicks on the December date page.
