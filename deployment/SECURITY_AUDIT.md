# Security Audit Report — SimranShri Rehabilitation Centre

**Date:** September 18, 2026  
**Auditor:** Antigravity Senior Security Engineer  
**Status:** Completed  

---

## 1. Executive Summary

A comprehensive repository-wide security scan was executed across all source files, configurations, scripts, documentation, and metadata. No active private keys (`BEGIN PRIVATE KEY`), Google service-account JSON files, database passwords, or third-party secret tokens were found hardcoded in the codebase.

The repository is configured to exclude sensitive local files (`.env*.local`, `node_modules`, `.next`, `out`) via `.gitignore`.

---

## 2. Detailed Findings

### Finding 1: Next.js Server API Route in Static Export Architecture
- **Severity:** Medium (Architectural / Functionality Loss in Static Host)
- **Affected File:** `app/api/contact/route.ts`
- **Description:** Next.js Server API routes require a Node.js runtime environment. When running `next build` with `output: 'export'`, Next.js does not serve runtime API routes. Keeping `/api/contact` in a static deployment to GoDaddy cPanel results in 404/405 errors.
- **Action Taken:** Removed `app/api/contact/route.ts` and replaced the contact submission target with static-host compatible `POST /contact.php`.
- **Status:** Resolved in code.

### Finding 2: Unused Supabase Service Role Key Logic
- **Severity:** Low (Code Hygiene / Unused Secret Pattern)
- **Affected File:** `lib/server/contactSubmissionLog.ts`
- **Description:** Code referenced `process.env.SUPABASE_SERVICE_ROLE_KEY` to initialize `@supabase/supabase-js` admin client.
- **Action Taken:** Removed `lib/server/contactSubmissionLog.ts` and `@supabase/supabase-js` dependency as the production database is MySQL.
- **Status:** Resolved in code.

### Finding 3: Resend API Key Dependency in Contact Handler
- **Severity:** Low (Obsolete Dependency)
- **Affected File:** `app/api/contact/route.ts`
- **Description:** Form submission attempted to send emails via Resend API (`RESEND_API_KEY`).
- **Action Taken:** Removed `resend` package and migrated email delivery to authenticated SMTP inside `public/contact.php`.
- **Status:** Resolved in code.

### Finding 4: Privacy Policy Reference to Resend
- **Severity:** Low (Compliance / Documentation Alignment)
- **Affected File:** `app/privacy-policy/page.tsx`
- **Description:** Text explicitly mentioned "Our contact form uses Resend for email delivery".
- **Action Taken:** Updated Privacy Policy content to reflect internal secure encrypted email transmission to admissions.
- **Status:** Resolved in code.

---

## 3. Environment Variable Security Matrix

| Variable Name | Client Exposure (`NEXT_PUBLIC_`) | Risk Level | Mitigation |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_GA_ID` | Yes (Public Tracking ID) | Low | Safe for frontend |
| `NEXT_PUBLIC_GSC_VERIFICATION_CODE` | Yes (Public Meta Tag) | Low | Safe for frontend |
| `DB_HOST` / `DB_USER` / `DB_PASSWORD` | No (Server PHP Only) | Critical | Configure in cPanel environment or server-side PHP config file OUTSIDE public web access. |
| `SMTP_USERNAME` / `SMTP_PASSWORD` | No (Server PHP Only) | Critical | Configure in cPanel environment or server-side PHP config file OUTSIDE public web access. |

---

## 4. Required Actions from Project Owner

1. **MySQL Database Credentials:** Create a dedicated MySQL database user with strong random password on cPanel. Never commit DB credentials.
2. **SMTP Password:** Retrieve the authenticated password for `help@simranshrirehab.com` or `aurko@simranshrirehab.com`.
3. **cPanel PHP Environment:** Place database & SMTP configuration in server-level environment variables or a non-web-accessible PHP include file on GoDaddy cPanel.
