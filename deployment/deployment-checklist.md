# Final Deployment Checklist — SimranShri Rehabilitation Centre

**Date:** September 18, 2026  
**Target Domain:** `https://simranshrirehab.com`  
**Target Host:** GoDaddy cPanel Starter (`public_html`)  

---

## A. SECURITY
- [x] `AUTOMATED / CODE WORK`: Scan codebase for hardcoded private keys (`BEGIN PRIVATE KEY`), GCP service account JSONs, and secret tokens. *(Status: PASS)*
- [x] `AUTOMATED / CODE WORK`: Verify `.gitignore` excludes local env files (`.env*.local`), `node_modules`, and `/out`. *(Status: PASS)*
- [ ] `OWNER ACTION`: Create strong, unique password for MySQL database user.
- [ ] `OWNER ACTION`: Store SMTP password securely in cPanel environment or server config file.

---

## B. DOMAIN
- [x] `AUTOMATED / CODE WORK`: Update `SITE.url` in `lib/site.ts` to `https://simranshrirehab.com`. *(Status: PASS)*
- [x] `AUTOMATED / CODE WORK`: Update `metadataBase`, canonicals, OpenGraph, and JSON-LD structured data. *(Status: PASS)*
- [ ] `MANUAL PRODUCTION ACTION`: Point `simranshrirehab.com` A-record to GoDaddy cPanel IP address.

---

## C. NEXT.JS BUILD
- [x] `AUTOMATED / CODE WORK`: Execute `npm run typecheck` to verify zero TypeScript compilation errors. *(Status: PASS)*
- [x] `AUTOMATED / CODE WORK`: Execute `npm run lint` to verify zero ESLint errors. *(Status: PASS)*
- [x] `AUTOMATED / CODE WORK`: Execute `npm run build` with `output: 'export'` to generate `/out` directory. *(Status: PASS)*

---

## D. CONTACT FORM
- [x] `AUTOMATED / CODE WORK`: Update `components/ContactForm.tsx` submission target to `POST /contact.php`. *(Status: PASS)*
- [x] `AUTOMATED / CODE WORK`: Preserve validation UX, honeypot, attribution fields, loading spinner, success screen, and error state. *(Status: PASS)*

---

## E. PHP
- [x] `AUTOMATED / CODE WORK`: Create `public/contact.php` with POST method enforcement, 50KB size cap, JSON handling, and file-based rate limiting. *(Status: PASS)*
- [ ] `MANUAL PRODUCTION ACTION`: Upload `contact.php` to GoDaddy cPanel `public_html/contact.php`.

---

## F. MYSQL
- [x] `AUTOMATED / CODE WORK`: Create `database/contact_submissions.sql` schema file with utf8mb4 and optimized indexes. *(Status: PASS)*
- [ ] `OWNER ACTION`: Create MySQL database `simranshri_leads` and user in GoDaddy cPanel.
- [ ] `OWNER ACTION`: Import `database/contact_submissions.sql` into database via phpMyAdmin.

---

## G. SMTP
- [x] `AUTOMATED / CODE WORK`: Implement socket-level TLS authenticated SMTP client in `contact.php`. *(Status: PASS)*
- [ ] `OWNER ACTION`: Retrieve SMTP host, port (587), and password for `help@simranshrirehab.com` or `aurko@simranshrirehab.com`.
- [ ] `MANUAL PRODUCTION ACTION`: Configure SMTP settings in cPanel server environment.

---

## H. SPF / DKIM / DMARC
- [ ] `OWNER / DNS ADMIN ACTION`: Publish SPF record (`v=spf1 include:spf.protection.outlook.com -all` or provider equivalent).
- [ ] `OWNER / DNS ADMIN ACTION`: Enable DKIM signing in mailbox admin panel and publish CNAME/TXT records.
- [ ] `OWNER / DNS ADMIN ACTION`: Publish DMARC TXT record at `_dmarc.simranshrirehab.com`.

---

## I. GOOGLE BUSINESS PROFILE
- [x] `AUTOMATED / CODE WORK`: Audit map iframe embeds and schema `hasMap` references. *(Status: PASS)*
- [ ] `OWNER ACTION`: Update primary website link in Google Business Profile Dashboard to `https://simranshrirehab.com`.

---

## J. ANALYTICS
- [x] `AUTOMATED / CODE WORK`: Maintain GTM container `GTM-TZHV77MV` and GA4 integration in `app/layout.tsx`. *(Status: PASS)*
- [x] `AUTOMATED / CODE WORK`: Preserve `lead_form_success`, `phone_click`, `whatsapp_click` dataLayer events in `lib/analytics.ts`. *(Status: PASS)*

---

## K. SEO
- [x] `AUTOMATED / CODE WORK`: Verify sitemap (`app/sitemap.ts`) and robots (`app/robots.ts`) output `https://simranshrirehab.com`. *(Status: PASS)*
- [x] `AUTOMATED / CODE WORK`: Run `npm run seo:migration` to ensure mapping correctness. *(Status: PASS)*

---

## L. RESPONSIVE TESTING
- [x] `AUTOMATED / CODE WORK`: Verify Tailwind CSS responsive breakpoints on Desktop, Tablet, and Mobile viewports. *(Status: PASS)*

---

## M. PRODUCTION TESTING
- [ ] `BLOCKED`: Perform live contact submission on production domain after cPanel deployment.
- [ ] `BLOCKED`: Confirm real email notification received at `help@simranshrirehab.com`.
- [ ] `BLOCKED`: Confirm lead row inserted into MySQL table `contact_submissions`.

---

## N. GO-DADDY DEPLOYMENT
- [ ] `MANUAL PRODUCTION ACTION`: Upload all contents of `/out` folder to `public_html/`.
- [ ] `MANUAL PRODUCTION ACTION`: Ensure `contact.php` is located at `public_html/contact.php`.

---

## O. BACKUP
- [ ] `MANUAL PRODUCTION ACTION`: Export local project snapshot zip before making hosting changes.

---

## P. ROLLBACK
- [ ] `MANUAL PRODUCTION ACTION`: Keep backup zip available on local machine to restore `public_html` if needed.
