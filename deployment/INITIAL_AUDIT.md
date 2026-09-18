# Initial Project Audit — SimranShri Rehabilitation Centre

**Date:** September 18, 2026  
**Project:** SimranShri Rehabilitation Centre  
**Target Domain:** `https://simranshrirehab.com`  
**Target Architecture:** Next.js Static Export (`/out`) → GoDaddy cPanel `public_html` → `contact.php` → MySQL → Authenticated SMTP  

---

## 1. Current Architecture

- **Frontend:** Next.js 14.2.15 App Router using React 18, Tailwind CSS, Framer Motion, Lucide icons, Base UI components, MapLibre GL, and Recharts.
- **Export Mode:** `output: 'export'` configured in `next.config.js` with `trailingSlash: true` and `images.unoptimized: true`.
- **Contact Backend (Current):** Next.js App Router Server API Route `app/api/contact/route.ts` handling `POST` requests.
- **Database (Current):** Supabase (PostgreSQL via `@supabase/supabase-js`) logged via `lib/server/contactSubmissionLog.ts`.
- **Email Delivery (Current):** Resend API (`resend` NPM package) using `process.env.RESEND_API_KEY`.
- **Hosting (Current Codebase Target):** Historically prepared for Vercel / Node server; needs full adaptation for static cPanel deployment.

---

## 2. Current Build Configuration

- **`next.config.js`:**
  - `output: 'export'`
  - `trailingSlash: true`
  - `images: { unoptimized: true }`
- **Scripts in `package.json`:**
  - `dev`: `next dev`
  - `build`: `next build`
  - `start`: `next start`
  - `lint`: `next lint`
  - `typecheck`: `tsc --noEmit`
  - `seo:migration`: `node scripts/check-seo-migration.mjs`
- **TypeScript:** Configured with `strict: true` and `@/*` path alias mapping to root directory.

---

## 3. Current Dependencies

### Production Dependencies (`package.json`)
- `@base-ui-components/react`: `^1.0.0-rc.0`
- `@supabase/supabase-js`: `^2.104.1` *(OBSOLETE - to be removed)*
- `cheerio`: `^1.2.0`
- `class-variance-authority`: `^0.7.1`
- `framer-motion`: `^11.18.2`
- `lucide-react`: `^0.469.0`
- `maplibre-gl`: `^5.23.0`
- `next`: `14.2.15`
- `react`: `^18.3.1`
- `react-dom`: `^18.3.1`
- `recharts`: `^3.8.1`
- `resend`: `^6.12.1` *(OBSOLETE - to be removed)*
- `xlsx`: `^0.18.5`

---

## 4. Current Contact Architecture

- **Frontend Component:** `components/ContactForm.tsx`
  - Captures `name`, `phone`, `relationship`, `substance`, `urgency`, `message`, `honeypot` (hidden `company` input), and full `attribution` parameters (`pagePath`, `referrer`, `utmSource`, `utmMedium`, `utmCampaign`, `utmTerm`, `utmContent`, `gclid`, `gbraid`, `wbraid`).
  - Calls `POST /api/contact` using `fetch()`.
- **API Endpoint:** `app/api/contact/route.ts` (Next.js server route, incompatible with static export `/out`).
  - Performs memory-based rate limiting (10-min window, max 5 requests).
  - Validates required fields (`name`, `phone`).
  - Formats HTML/text email content.
  - Logs lead to Supabase using `logContactSubmission()`.
  - Sends notification email using Resend API.
  - Updates lead email status in Supabase.

---

## 5. Current Database Architecture

- **Database Engine:** Supabase PostgreSQL.
- **SQL Schema File:** `supabase/contact_submissions.sql`.
- **Fields:** `id` (uuid), `created_at`, `name`, `phone`, `relationship`, `substance`, `urgency`, `message`, `source`, `ip_address`, `page_path`, `referrer`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`, `gbraid`, `wbraid`, `email_status`, `email_error`, `resend_message_id`.
- **Logging Utility:** `lib/server/contactSubmissionLog.ts` using `@supabase/supabase-js`.

---

## 6. Current Email Architecture

- **Service:** Resend API via `resend` NPM package.
- **Sender:** Configured via `process.env.RESEND_FROM` with fallback to `SimranShri Enquiries <onboarding@resend.dev>`.
- **Recipients:** Configured via `process.env.CONTACT_NOTIFICATION_TO` with fallback to `help@simranshri.in`.

---

## 7. Current Google Integrations

- **Google Business Profile (GBP):**
  - Google Business Profile share link referenced in `lib/site.ts` (`gmbShareUrl`: `https://share.google/Gy8aHMyhJVaT2oxq5`).
  - Embed map link on `app/contact/page.tsx` (`https://maps.google.com/maps?q=SimranShri%20Rehabilitation%20Centre%2C%20A-46%2C%20Sector%2092%2C%20Noida...`).
  - No active Google Business Profile API calls or server-side GCP service-account keys exist in the repository.
- **Google Analytics / GA4:**
  - GA4 ID configured via `NEXT_PUBLIC_GA_ID` in `app/layout.tsx` (default fallback: `G-ME0DYXG7KG`).
  - Custom dataLayer tracking in `lib/analytics.ts` (`lead_form_success`, `phone_click`, `whatsapp_click`).
- **Google Tag Manager (GTM):**
  - GTM Container `GTM-TZHV77MV` hardcoded in `app/layout.tsx` head and noscript iframe.
- **Google Search Console (GSC):**
  - Meta verification tag in `app/layout.tsx` (`content="8jlnGXx2H7BBqy-kChme-NBUb_0wbDH4wFvupM-8wI0"`).

---

## 8. Current SEO Architecture

- **Metadata Base & Canonical Domain:** Currently set to `https://simranshri.in` in `lib/site.ts`, `app/layout.tsx`, `app/page.tsx`, `app/sitemap.ts`, and `components/location/RehabilitationCityLandingPage.tsx`.
- **Sitemap Generator:** `app/sitemap.ts` generates dynamic sitemap containing core pages, pillar guides, service pages, city landing pages, blog posts, longtail pages, and legal pages. Note: contains one hardcoded domain reference (`https://www.simranshri.in`).
- **Robots Generator:** `app/robots.ts` allows all paths except `/api/`, links to sitemap XML.
- **Structured Data (JSON-LD):** Implemented in `components/SchemaOrg.tsx` (`clinicalBusiness`, `FAQPage`, `BreadcrumbList`, `clinicalService`, `clinicalCondition`, `clinicalWebPage`).
- **SEO Validation Script:** `scripts/check-seo-migration.mjs` checks sitemap and old `.com` redirect mappings.

---

## 9. Current Domain References

- **Production Domain Target:** `https://simranshrirehab.com`
- **Legacy Domain References Found:**
  - `https://simranshri.in`: Primary domain in `lib/site.ts`, `app/layout.tsx`, `app/sitemap.ts`, `components/location/RehabilitationCityLandingPage.tsx`, `app/terms/page.tsx`, `app/privacy-policy/page.tsx`, `scripts/check-seo-migration.mjs`.
  - `https://simranshri.com`: Legacy domain referenced in `docs/redirect-map-simranshri-com-to-in.md`, `cpanel-simranshri-com-htaccess.txt`, `scripts/check-seo-migration.mjs`.

---

## 10. Current Security Findings

1. **No exposed private keys or service accounts:** Thorough grep search confirms no GCP service-account JSON, private keys (`BEGIN PRIVATE KEY`), or database passwords are committed in code.
2. **Exposed Server API Route in Static Export:** `/api/contact` exists as a Next.js server route, which cannot execute on a static export `/out` host like cPanel public_html without a Node runtime.
3. **Environment Variables:** `.env.example` exists with non-sensitive placeholders (`NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GSC_VERIFICATION_CODE`). Local `.env` files are properly ignored in `.gitignore`.
4. **Third-party Data Privacy Disclosure:** `app/privacy-policy/page.tsx` contains text stating "Our contact form uses Resend for email delivery", which will be inaccurate once migrated to PHP/SMTP.

---

## 11. Current Environment Variables

| Variable Name | Scope / Purpose | Status | Target Action |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_GA_ID` | Frontend GA4 Tracking ID | Active | Keep |
| `NEXT_PUBLIC_GSC_VERIFICATION_CODE` | Frontend GSC Verification | Active | Keep |
| `SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_URL` | Supabase URL | Obsolete | Remove |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Admin Key | Obsolete | Remove |
| `RESEND_API_KEY` | Resend Email API Key | Obsolete | Remove |
| `RESEND_FROM` | Resend Sender Address | Obsolete | Remove |
| `CONTACT_NOTIFICATION_TO` | Recipient Email Address | Obsolete in Node | Replaced in PHP `contact.php` config |

---

## 12. Files Requiring Modification

- `package.json` & `package-lock.json`: Remove `@supabase/supabase-js` and `resend`.
- `lib/site.ts`: Update primary domain from `https://simranshri.in` to `https://simranshrirehab.com`, update email to `help@simranshrirehab.com`.
- `app/layout.tsx`: Update `metadataBase`, OpenGraph URL, canonical URL to `https://simranshrirehab.com`.
- `app/page.tsx`: Update canonical URL to `https://simranshrirehab.com`.
- `app/sitemap.ts`: Update hardcoded domain reference `https://www.simranshri.in` to `SITE.url`.
- `lib/rehabilitationCityLandingData.ts` & `components/location/RehabilitationCityLandingPage.tsx`: Update base domain references to `SITE.url`.
- `app/privacy-policy/page.tsx` & `app/terms/page.tsx`: Update email addresses and remove Resend provider mention.
- `components/ContactForm.tsx`: Point form submit endpoint from `/api/contact` to `/contact.php`.
- `scripts/check-seo-migration.mjs`: Update domain check target to `https://simranshrirehab.com`.
- `.env.example`: Update example variables for the PHP/MySQL/SMTP environment.

---

## 13. Files That Should Remain Unchanged

- All UI visual styling, Tailwind CSS configs, layout grids, color schemes, typography choices.
- All page components in `app/` (except domain/email/contact endpoint references).
- Navigation, Footer, Hero, and Facility components.
- Image assets in `public/`.

---

## 14. Files That Can Be Removed

- `app/api/contact/route.ts` (replaced by PHP backend `/contact.php`).
- `lib/server/contactSubmissionLog.ts` (replaced by PHP MySQL logging).
- `supabase/contact_submissions.sql` (superseded by MySQL database script).

---

## 15. Files Needing Creation

- `public/contact.php`: Production PHP endpoint handling lead submission, validation, honeypot, IP rate limiting, PDO MySQL storage, and authenticated SMTP email delivery.
- `database/contact_submissions.sql`: MySQL schema script optimized for utf8mb4 and lead attribution.
- `deployment/SECURITY_AUDIT.md`: Phase 1 security report.
- `deployment/mysql-setup.md`: MySQL database creation & import guide.
- `deployment/smtp-setup.md`: Authenticated SMTP configuration guide.
- `deployment/dns-checklist.md`: SPF, DKIM, and DMARC verification checklist.
- `deployment/gbp-audit.md`: Google Business Profile audit document.
- `deployment/seo-audit.md`: Full SEO migration audit document.
- `deployment/testing-report.md`: Automated & manual test results.
- `deployment/deployment-checklist.md`: Final production readiness checklist.
- `deployment/environment-variables.md`: Complete environment variable inventory.
- `deployment/README.md`: System architecture overview.

---

## 16. Potential Risks

1. **PHP/cPanel Mail Restrictions:** GoDaddy cPanel may block unauthenticated `mail()` calls. Authenticated SMTP with TLS on port 585/465/587 must be used.
2. **CORS / Path Resolution:** `/contact.php` must reside in the static output root so relative POST `/contact.php` requests succeed from any page slug.
3. **Database Connectivity:** GoDaddy cPanel MySQL DB host is typically `localhost`, but must be configurable via environment / external config.

---

## 17. Unresolved External Dependencies

- Production MySQL Database creation, database user, and password setup (to be performed by site owner).
- SMTP mailbox credentials (`help@simranshrirehab.com` or `aurko@simranshrirehab.com` password, SMTP host, port, encryption).
- DNS SPF, DKIM, DMARC record updates on domain registrar / DNS provider.
