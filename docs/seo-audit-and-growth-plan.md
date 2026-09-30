# SimranShri.in SEO Audit and 30-Day Growth Plan

Date: 2026-05-16

## Executive Priority

Make `https://simranshri.in` the canonical domain, submit a complete sitemap, transfer authority from `legacy .com domain` URL-by-URL, and grow topical coverage around rehabilitation centre, de-addiction, alcohol rehab, drug rehab, detox, and Nasha Mukti Kendra keywords.

## High-Impact Issues

| Impact | Issue | Evidence | Fix |
| --- | --- | --- | --- |
| Critical | GSC verification placeholder was published | `google-site-verification` used `ADD_GSC_VERIFICATION_CODE` | Replaced with `NEXT_PUBLIC_GSC_VERIFICATION_CODE`; add the actual GSC token in Vercel env |
| Critical | `www.simranshri.in` returned 200 | Live check: `https://www.simranshri.in` returned `200` | Added permanent host redirect to `https://simranshri.in/:path*` |
| Critical | Blog articles were not in sitemap | `.in` sitemap listed `/blog` but not the 20 article URLs | Added `getAllArticleSlugs()` to sitemap |
| High | Missing exact Delhi NCR Nasha Mukti Kendra page | `.com` has `/centres/nasha-mukti-kendra-in-delhi-ncr`; `.in` did not | Added `/nasha-mukti-kendra-delhi-ncr` |
| High | Authority transfer not mapped | `.com` has many older service/city URLs | Added primary redirects in `next.config.js`; deploy equivalent rules on current `.com` host if it is not served by this app |
| High | Footer/nav anchors were too generic | Footer used labels like `Delhi`, `Noida`, `Detox` | Updated anchors toward treatment/city keyword clusters |
| Medium | Some pages inherit generic OG instead of page-specific OG | Service/location metadata is mostly title/description/canonical only | Add page-specific OG in next pass for all service/location pages |
| Medium | GSC sitemap submission cannot be confirmed from repo | Requires Search Console property access | Submit `https://simranshri.in/sitemap.xml` manually after deployment |

## Current Technical Status

- Canonical base: `https://simranshri.in`
- Robots: allows indexing and references `https://simranshri.in/sitemap.xml`
- Trailing slash: live `/about/` redirects to `/about`
- HTTP to HTTPS: live `http://simranshri.in` redirects to HTTPS
- GA4: present as `G-ME0DYXG7KG`
- GTM: present as `GTM-W5WM4KG5`
- Conversion tracking: GTM exists, but confirm call, WhatsApp, and form-submit conversion events in GA4/GSC after deployment

## Content Gap From.com Sitemap

Already covered on `.in`:

- Alcohol addiction treatment
- Drug addiction treatment
- Detox program
- Cocaine addiction treatment
- Heroin/smack addiction treatment
- Opioid addiction treatment
- Tobacco addiction treatment
- De-addiction counselling
- 12-step program
- Noida rehab centre
- Delhi rehab centre
- Ghaziabad, Faridabad, Lucknow, Jaipur, Kanpur, Agra, Chandigarh, Meerut rehab pages

Newly added:

- Nasha Mukti Kendra in Delhi NCR: `/nasha-mukti-kendra-delhi-ncr`

Recommended next pages or merged content expansions:

- `/rehab-centre-greater-noida`
- `/alcohol-rehab-delhi`
- `/drug-rehab-delhi`
- `/detox-centre-india` or expand `/detox-program-india` title/H1 to match "detox centre in India"
- `/nasha-mukti-kendra-ghaziabad`
- `/nasha-mukti-kendra-faridabad`
- `/nasha-mukti-kendra-gurugram`
- `/mental-health-and-addiction-treatment` for dual diagnosis, handled carefully without promising standalone psychiatric care
- Substance pages only where clinically useful and original: cannabis/weed, support, prescription opioids, sedatives, brown sugar

Avoid recreating every `.com` thin substance URL immediately. Prioritize pages that match real search demand and clinical fit.

## Metadata and Schema Plan

Global:

- Keep `metadataBase` as `https://simranshri.in`
- Keep canonical URLs absolute and slashless
- Add `NEXT_PUBLIC_GSC_VERIFICATION_CODE` in Vercel env

Every service page:

- Unique title under 60-65 characters where possible
- Unique description under 155-165 characters
- Absolute canonical
- Page-specific Open Graph title, description, URL, and image
- `clinicalServiceSchema`
- `FAQPage`
- `BreadcrumbList`

Every city page:

- Unique title with `rehab centre + city`
- Description mentions Noida facility, pickup/coverage, family therapy, and aftercare
- `LocalBusiness`/`clinicalBusiness` reference through global org schema
- `FAQPage`
- `BreadcrumbList`

Blogs:

- Ensure every blog has Article schema, author, reviewer where clinically relevant, published/modified dates, and related service links
- Sitemap now includes all registered articles

## Internal Linking Plan

Navigation:

- Treatment dropdown links to alcohol, drug, detox, de-addiction counselling, Nasha Mukti Kendra Delhi NCR, family therapy, relapse prevention
- Resources dropdown links to Noida and Delhi rehab pages plus major pillar pages

Footer:

- Treatment anchors now include "Detox Centre India", "Nasha Mukti Kendra Noida", and "Nasha Mukti Kendra Delhi NCR"
- City anchors now use "Rehab Centre {City}"

Next internal link additions:

- Link `/rehab-centre-delhi` to `/nasha-mukti-kendra-delhi-ncr`, `/alcohol-addiction-treatment`, `/drug-addiction-treatment`, and `/detox-program-india`
- Link `/rehab-centre-noida` to `/nasha-mukti-kendra-noida` and `/nasha-mukti-kendra-delhi-ncr`
- Link all alcohol blogs to `/alcohol-addiction-treatment` and `/alcohol-withdrawal`
- Link all drug/opioid blogs to `/drug-addiction-treatment`, `/heroin-smack-addiction-treatment`, and `/opioid-addiction-treatment`
- Link detox blogs to `/detox-program-india`, `/withdrawal-management`, `/alcohol-withdrawal`, and `/drug-withdrawal`

## Local SEO / E-E-A-T Checklist

Strengthen or confirm:

- UP government approval/Approval number visible on About, footer, and key landing pages
- Full NAP: SimranShri Rehabilitation Centre, A-46 Sector 92, Noida, Uttar Pradesh 201304, +91 99580 24680
- Clinical staff profiles with credentials and role boundaries
- Treatment methodology: detox, counselling, group therapy, family therapy, 12-step, aftercare
- Real facility photos across homepage, facilities, Noida, and Delhi NCR pages
- Testimonials with consent-safe wording
- Confidentiality/privacy details near all forms and CTAs
- Emergency admission process page linked from nav/footer and high-intent pages
- Google Business Profile website URL updated to `https://simranshri.in`
- Social profiles and citations updated to `.in`

## Measurement

Set up or confirm:

- Google Search Console domain property for `simranshri.in`
- Submit `https://simranshri.in/sitemap.xml`
- GA4 key events:
 - `click_call`
 - `click_whatsapp`
 - `form_submit`
 - `admission_form_success`
- Weekly GSC checks:
 - Indexed pages
 - Duplicate without user-selected canonical
 - Crawled currently not indexed
 - Top queries: SimranShri, rehabilitation centre, alcohol rehab, drug rehab, detox, Nasha Mukti Kendra

## 30-Day Roadmap

Days 1-3:

- Deploy technical fixes
- Add `NEXT_PUBLIC_GSC_VERIFICATION_CODE`
- Verify GSC property
- Submit sitemap
- Validate redirects for HTTP, www, trailing slash, and old high-value paths
- Request indexing for homepage, treatment pages, Noida, Delhi, Delhi NCR Nasha Mukti, and blog index

Days 4-10:

- Deploy `.com` 301 rules on the current `.com` host
- Update GBP, social, directory citations, and high-value backlinks to `.in`
- Add page-specific OG metadata to service and city pages
- Add visible Approval/accreditation details where available

Days 11-20:

- Create or expand pages for alcohol rehab Delhi, drug rehab Delhi, detox centre India, Greater Noida rehab, and Nasha Mukti Kendra Ghaziabad/Faridabad/Gurugram
- Add internal links from all 20 blog posts to matching service/city pages
- Add facility image blocks to high-intent city/service pages

Days 21-30:

- Publish 4-6 supporting blogs around alcohol rehab, drug rehab, detox, and family admission questions
- Audit GSC coverage and canonical reports
- Refresh sitemap submission after new URLs
- Track rankings and compare `.com` vs `.in` cannibalization
- Build citations to `.in` from clinical/local directories and partner mentions
