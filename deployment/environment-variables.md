# Environment Variables Inventory — SimranShri Rehabilitation Centre

**Date:** September 18, 2026  
**Project:** SimranShri Rehabilitation Centre  

---

## 1. Classification & Inventory

| Variable Name | Type | Scope | safe for frontend? | Description | Required Action |
| --- | --- | --- | --- | --- | --- |
| `NEXT_PUBLIC_GA_ID` | String | Next.js Frontend | YES | Google Analytics 4 Measurement ID | Owner to verify GA4 ID |
| `NEXT_PUBLIC_GSC_VERIFICATION_CODE` | String | Next.js Frontend | YES | Google Search Console site verification code | Owner to provide if needed |
| `DB_HOST` | String | PHP Server | NO | MySQL Database host (default: `localhost`) | Owner to set in cPanel |
| `DB_NAME` | String | PHP Server | NO | MySQL Database name | Owner to create DB in cPanel |
| `DB_USER` | String | PHP Server | NO | MySQL Database username | Owner to create DB user in cPanel |
| `DB_PASSWORD` | Secret | PHP Server | NO | MySQL Database user password | Owner to generate strong pass |
| `DB_PORT` | Integer | PHP Server | NO | MySQL Database port (default: 3306) | Set to 3306 |
| `SMTP_HOST` | String | PHP Server | NO | Authenticated SMTP host | Owner to retrieve from mail host |
| `SMTP_PORT` | Integer | PHP Server | NO | Authenticated SMTP port (587/465) | Set according to mail provider |
| `SMTP_ENCRYPTION` | Enum | PHP Server | NO | SMTP encryption protocol (`tls` or `ssl`) | Set according to mail provider |
| `SMTP_USERNAME` | String | PHP Server | NO | Authenticated mailbox email | `help@simranshrirehab.com` or `aurko@simranshrirehab.com` |
| `SMTP_PASSWORD` | Secret | PHP Server | NO | Business mailbox password | Owner to provide in cPanel |
| `MAIL_FROM` | String | PHP Server | NO | Email From header address | Business mailbox address |
| `MAIL_TO` | String | PHP Server | NO | Recipient email(s) for lead notifications | Admissions team mailbox(es) |

---

## 2. Security Rules

1. **Client-Side Boundaries:** Only variables prefixed with `NEXT_PUBLIC_` are baked into the static HTML/JS export (`/out`). Never add database credentials or SMTP passwords to `NEXT_PUBLIC_` variables.
2. **Server-Side Isolation:** PHP server variables (`DB_*`, `SMTP_*`, `MAIL_*`) are evaluated dynamically at request time by `contact.php` on the GoDaddy server and are never included in the Next.js build bundle.
