# Deployment Package Inventory — SimranShri Rehabilitation Centre

**Date:** September 18, 2026  
**Target Domain:** `https://simranshrirehab.com`  

---

## 1. Package Components Summary

The final production deployment package consists of three main elements:

1. **Frontend Static Output (`/out`):**
   - 367 HTML pages prerendered by Next.js.
   - Optimized CSS, JS bundles, and static assets.
   - Static `sitemap.xml` and `robots.txt`.

2. **Contact Backend (`public/contact.php` & `config.sample.php`):**
   - Standalone PHP script requiring no external Composer dependencies.
   - PDO database handler and socket-level TLS SMTP mailer.
   - Configuration template for database and mailbox credentials.

3. **MySQL Database Schema (`database/contact_submissions.sql`):**
   - Standalone SQL script ready for phpMyAdmin import.
   - `contact_submissions` table with utf8mb4 encoding and lead indexes.

---

## 2. File Placement Mapping

| Local Repository Path | Production GoDaddy Destination | Description |
| --- | --- | --- |
| `/out/*` | `public_html/*` | Entire static site bundle |
| `public/contact.php` | `public_html/contact.php` | Form submission endpoint |
| `public/config.sample.php` | `/home/user/config.php` | Production credentials file |
| `public/.htaccess` | `public_html/.htaccess` | Apache security rules |
| `database/contact_submissions.sql` | Imported via phpMyAdmin | MySQL Database Schema |
