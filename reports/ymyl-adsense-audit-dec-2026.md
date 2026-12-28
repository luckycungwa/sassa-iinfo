# YMYL, topical authority and AdSense audit — sassagranthub.co.za

Date: 11 December 2026
Scope: live site (www.sassagranthub.co.za), repository at `5a713f4`, Search Console snapshot from November 2026.
Method: live HTTP checks, rendered HTML, 140 content JSON records, policy pages, schema, sitemap, internal link structure.

This audit is intentionally blunt. It is not a score. Where I could not verify something, I say so.

---

## 0. What is already strong (do not rebuild it)

- **Technical base is clean.** Live pages return 200, canonical host is `www`, every page is `index, follow`, robots.txt allows all content, and the sitemap lists 148 canonical URLs. No duplicate-host or trailing-slash problem was found in the live HTML.
- **Policy set is complete.** About, named author page, editorial policy, corrections policy with a real log, privacy policy, terms, disclaimer, contact. Most competitor sites have none of this.
- **Schema is better than competitors.** The SRD status-check page emits Article, FAQPage, BreadcrumbList, WebPage, Person and Organization. That is more than srdstatustool.co.za or checkgrantstatus.co.za emit.
- **Content depth is real, not scraped.** 110 JSON pages across 8 clusters; the SRD page alone is ~13,200 words. The four-pillar status breakdown (meaning, cause, checks, next step) is a genuine differentiator.
- **Ads setup is technically ready.** `/ads.txt` returns `google.com, pub-8180440849942257, DIRECT, ...`, and the AdSense script is present on live pages.

The weaknesses below are not technical. They are trust, authorship, duplication and links.

---

## Part 1 — YMYL / E-E-A-T audit

### Experience: WEAK
The author page says Lucky Cungwa is "a South African developer and the founder of 44tagstudios". That is honest, but it is **not experience with SASSA processes**. There is no statement of:
- time spent working with grant applicants, advice offices, or beneficiary communities;
- interviews with SASSA staff or tribunal officials;
- first-hand testing of the portal, USSD flow, appeal portal or queue process, with dates and screenshots.

Google's YMYL guidance rewards first-hand involvement. A developer who reads gazettes is an aggregator with good sourcing, not a practitioner. Competitors are weaker here too, which is the opportunity: one page of genuine field notes would beat all of them.

### Expertise: WEAK, and the byline is the main cause
- **110 of 140 content records are bylined "SASSA Grant Hub Editorial Team".** Only 30, all news, carry the name "Lucky Cungwa". Grant, status, appeal and banking pages — the money pages — have no named human author.
- The author page has no photograph, no LinkedIn or public profile, no years of experience, and no verifiable credential beyond a link to a web-design studio. "Editor and founder" is a role, not expertise.
- **No independent reviewer.** The team file deliberately leaves medical and legal reviewers empty. That is more honest than inventing one. But `/grants/disability-grant-medical-assessment` and `/grants/care-dependency-grant-medical-assessment` make medical-adjacent claims with no clinical reviewer. For YMYL health content this is a visible gap.
- Sourcing itself is good: grant amounts and dates cite sassa.gov.za, DSD, gazettes and Treasury; the extension article cites SAnews, Black Sash, GroundUp and Newsday. Keep this.

### Authoritativeness: WEAK — this is the ranking ceiling
- **No evidence of a single earned link** from a `.gov.za`, `.ac.za`, News24, Daily Maverick or BusinessTech page. The only `sameAs` is 44tagstudios.co.za, the operator's own studio site.
- No press page, no citable dataset, no annual "SASSA payment dates" reference asset that journalists or advice offices would link to.
- Search Console confirms the consequence: 2,393 impressions at position 12.3 for the main SRD page, but the dedicated status-check page sits at position 78.4. Position 78 is what a site ranks at when relevance is fine and authority is absent.

This is the single limit on the top-7 goal. No amount of on-page work fixes it.

### Trustworthiness: GOOD, with three gaps
Present and working: HTTPS, HSTS, about page, author page, editorial policy, corrections policy with three dated corrections, privacy policy with POPIA language, disclaimer, visible last-updated dates, official links, no data collection, ads.txt.

Gaps:
1. **Contact is a Gmail address only.** No phone, no physical address, no company registration. A reviewer cannot tie the publisher to a real organisation.
2. **Editorial policy admits AI-assisted drafting.** That is honest and allowed, but it weakens the "written by an expert" signal unless a named human is shown as checker on each page.
3. **The December SRD window (21–23 December) is not linked to an official SASSA page.** It is stated as confirmed. I could not find an official December 2026 SRD notice in this session. If that window came from a secondary source, it must be labelled "reported" or linked to the primary notice. One wrong payment date destroys trust faster than ten good pages build it.

---

## Part 2 — Topical authority audit

### Coverage: strong and focused
148 indexable URLs, all inside the SASSA topic. 20 status pages, 16 grants, 16 payment-date pages, 16 guides, 13 appeals, 12 banking, 12 eligibility, 13 news, 10 provinces, 8 downloads. There is no off-topic content diluting focus. siteFocusScore should be healthy.

### Where the cluster is thin
1. **Old monthly payment pages are near-duplicates.** Twelve month pages share one template; the three shortest (March 491 words, May 429, June 400) add no information a reader cannot get from the 2026 schedule page. They are the clearest "programmatic sameness" signal on the site.
2. **Provinces are a facade.** Nine province pages exist, but the office database has **two offices** (Pretoria Central, Cape Town). A user searching "SASSA office near me" in Limpopo gets a page with no local office. That is a thin-content and user-trust problem at once.
3. **No 2027 schedule.** Correct not to invent dates. But there is no page explaining what is and is not confirmed for January–March 2027, which is a rising query every December.
4. **No real status tool, by design.** This is ethically right — no ID harvesting. But it means the site cannot satisfy the transactional intent behind "check my SASSA status" and will keep losing those SERPs to the official portal and to fakes. Compete on the informational tail instead, and say so plainly on the page.
5. **Missing subtopics** (ranked by gap vs srdstatustool.co.za and checkgrantstatus.co.za):
   - SASSA status check via USSD and call centre, step by step, with screenshots.
   - "Approved but no pay date" December-specific checklist (a section exists; it deserves its own page).
   - Bank verification stuck: what each error actually means (account type, name mismatch, closed account, FICA).
   - Appeal outcome timelines with real date ranges, not "90 days".
   - Grant increase 2027 tracker tied to the February Budget.
   - "Payment not received" by payment method: bank, Cash Send, Postbank card.
   - SASSA office queues and best times by region (needs real data).
6. **Nothing to prune for topic reasons.** Prune for quality, not relevance.

---

## Part 3 — AdSense readiness

**Assessment: MEDIUM.** Not low — the site is clearly better than most approved SASSA sites — but I would not apply this week.

What a human reviewer will see: a clean, fast, well-organised site with real policies, real sources and long guides. That is the good news.

What will make them hesitate:
1. **Bylines say "Editorial Team" on 110 pages.** Google's and AdSense's low-value-content policy both single out content with no demonstrable authorship or expertise. This is the cheapest fix with the largest effect.
2. **Twelve templated month pages plus nine province pages with almost no local data.** Reviewers call this "insufficient unique content" even when the words differ.
3. **Publisher identity is thin.** Gmail contact, no address, no registration, no photo, no second person. AdSense does not require a company, but it does require a real, contactable publisher.
4. **142 "Discovered – currently not indexed" URLs** (last snapshot) against 61 indexed. That is not an approval criterion, but it is a quality signal a reviewer can see in the coverage report if they look, and it means most pages get no traffic to justify ads.
5. **No consent banner.** Privacy policy promises consent "where required by law", but no CMP exists in the code. For EEA/UK traffic this is an AdSense policy requirement. South African traffic dominates, but fix it before enabling personalised ads.

Not blockers: ads.txt (correct), invalid ad slots (none), noindex (only `/search`), policy pages (present), affiliation claims (none).

---

## Part 4 — Technical sanity

| Check | Result |
| --- | --- |
| Indexing | All content pages `index, follow`; only `/search` is noindex. robots.txt correct. |
| Canonicals | Self-referential, `www`, correct on live pages. |
| Sitemap | 148 URLs, all `www`, no duplicates. |
| Structured data | Article/NewsArticle, FAQPage, BreadcrumbList, WebPage, Person, Organization, WebSite, SearchAction. No HowTo on the status-check page despite step content — add it. |
| Freshness signals | 70 URLs still carry `lastmod` 2026-08; only 28 are December. Google will treat two-thirds of the site as stale. |
| CWV risk | Homepage HTML is 153 KB; two web fonts load with `display: swap`. LCP is likely the hero image or font, not JS. I did not run Lighthouse, so this is unverified. |
| Metadata | Status-check SERP title was still the old, weaker "SRD Status Check: SRD R370 Grant Status Meaning" although the page title was rewritten on 10 December. Fixed in this pass. |

---

## Critical fixes (do first, ranked by impact)

1. **Replace "SASSA Grant Hub Editorial Team" with "Lucky Cungwa" on all 110 pages**, and make the byline link to `/about/lucky-cungwa`. One scripted content edit. This is the biggest E-E-A-T gain available for the least work.
2. **Earn 5–10 real links before any more content.** One citable asset: a "SASSA payment dates 2026/2027" reference table with a plain-text embed and a short methodology note. Send it to advice offices, community law centres, university social-work departments and local news. Without this, the top-7 target is unreachable.
3. **Rewrite the three money-page SERP titles/descriptions for clicks.** `/grants/srd-r370-grant` gets 2,393 impressions at 0.84% CTR at position 12.3. That CTR is the problem, not the ranking. Add the current month and a concrete promise to the title.
4. **Label the 21–23 December SRD window with its source, or mark it reported.** Link the exact SASSA statement. If no official page exists, say "reported" and show the secondary source. Do not leave a YMYL date looking confirmed without a citation.
5. **Consolidate the six oldest month pages (January–June 2026) into one archive**, 301 the rest. Keep July–December. This removes the strongest duplicate-template signal and raises average page quality.
6. **Give the province and office pages real local data, or noindex them** until each has at least 3–5 offices with addresses and hours. Nine empty province pages hurt more than they help.
7. **Add a named reviewer for the two medical-assessment pages** (a nurse, SASSA-accredited assessor, or disability-sector professional) or remove the clinical claims that need one. Do not invent a reviewer.

## High-impact content to create or expand

New:
- "SASSA Status Check: Official USSD, Portal and Call Centre Steps" — targets the transactional tail without faking a checker.
- "SASSA Payment Dates 2027: What Is Confirmed So Far" — owns the December–January query spike honestly.
- "SASSA Grant Increase 2027: Budget Speech Tracker" — update once, rank all year.
- "SASSA Office Queues: Best Times in Gauteng, KZN and Western Cape" — needs real observed data; that is exactly why it would earn links.
- "SRD Payment Not Received in December 2026: Check These 6 Things" — high-intent, seasonal, low competition.

Expand, do not duplicate:
- `/banking/bank-verification-process` — split by error type, add what each status means.
- `/appeals/appeal-outcomes` — add real outcome ranges and what to do at 90, 120 and 180 days.
- `/status/approved` — own "approved but no pay date" with a December checklist.

## AdSense blockers to clear before applying

1. Named author on every page (fix 1 above).
2. Consolidate or upgrade the templated month and province pages.
3. Add a company/contact identity: physical or postal address, a second contact route, and a photo on the author page.
4. Add a consent banner before serving personalised ads.
5. Resubmit the sitemap and get indexed pages above ~100 before applying; a reviewer who sees 61 indexed of 203 will question value.
6. Keep ad units at zero until approval. That is correct now.

## Realistic assessment

**Can this site reach top 8 for "SASSA status check" without new backlinks? No.**

The official `srd.sassa.gov.za` and `sassa.gov.za` hold the top results, and established competitors hold the rest. At position 78.4 the page is not "almost there"; it is outside the competition on authority. On-page changes can move it to roughly 20–40. Top 8 needs referring domains.

**Minimum realistic requirement:** 8–15 quality referring domains from South African sites that Google already trusts in this topic — advice offices, community law centres, `.ac.za` social-work or public-policy pages, local news, and one or two national outlets. Plus 3–6 months for those links to age, and a CTR above 3% on the pages already at position 8–15.

**What is achievable now, without links:** top 3–7 for the long tail the site already ranks for — "sassa payment dates for december 2026" (currently Breakout), "sassa appeal status check" (+60%), "srd status check december 2026", "sassa approved but no payment". That is where the next 90 days of traffic will come from. The headline term is a 6–12 month project that starts with links, not with more articles.

**AdSense:** apply after fixes 1–3 of the blocker list. Probability then: medium-to-high. Applying today: medium, with a real chance of "low-value content" rejection driven by the templated pages and the anonymous bylines.
