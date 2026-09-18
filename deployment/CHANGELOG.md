# Production Migration Changelog — SimranShri Rehabilitation Centre

**Date:** September 18, 2026  
**Target Domain:** `https://simranshrirehab.com`  

---

## [1.0.0] - Production Architecture Migration

### Added
- Created `public/contact.php` with POST enforcement, JSON handling, honeypot, rate-limiting, PDO MySQL storage, and socket TLS SMTP client.
- Created `public/config.sample.php` configuration template for database and SMTP mailbox credentials.
- Created `public/.htaccess` to restrict direct access to configuration files.
- Created `database/contact_submissions.sql` with utf8mb4 encoding and optimized lead indexes.
- Created comprehensive deployment documentation suite inside `deployment/`.

### Changed
- Migrated primary site domain from `https://simranshri.in` to `https://simranshrirehab.com` across metadata, canonicals, OpenGraph, dynamic sitemap (`app/sitemap.ts`), and JSON-LD schemas (`components/SchemaOrg.tsx`).
- Updated `components/ContactForm.tsx` submission target from `/api/contact` to `/contact.php`.
- Updated Privacy Policy and Terms pages to remove Resend and Vercel mentions, updating admissions email links to `help@simranshrirehab.com`.
- Fixed ESLint configuration and rule annotations for clean lint builds.

### Removed
- Removed Next.js Server API Route `app/api/contact/route.ts`.
- Removed Supabase helper file `lib/server/contactSubmissionLog.ts` and `@supabase/supabase-js` package dependency.
- Removed `resend` package dependency.
