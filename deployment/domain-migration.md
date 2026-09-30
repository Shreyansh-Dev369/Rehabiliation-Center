# Domain Migration Record — SimranShri Rehabilitation Centre

**Date:** September 18, 2026  
**Old Domain Targets:** `simranshri.in`, `simranshri.com`  
**Final Production Domain Target:** `https://simranshrirehab.com`  

---

## 1. Domain Migration Summary

All active site configuration settings, metadata bases, canonical tags, OpenGraph objects, JSON-LD schemas, sitemap URLs, and internal links were migrated from `simranshri.in` to `https://simranshrirehab.com`.

---

## 2. Updated References Audit

| Location | Old Value | New Value | Status |
| --- | --- | --- | --- |
| `lib/site.ts` | `https://simranshri.in` | `https://simranshrirehab.com` | `COMPLETED` |
| `lib/site.ts` | `help@simranshri.in` | `help@simranshrirehab.com` | `COMPLETED` |
| `app/layout.tsx` | `https://simranshri.in` | `https://simranshrirehab.com` | `COMPLETED` |
| `app/page.tsx` | `https://simranshri.in` | `https://simranshrirehab.com` | `COMPLETED` |
| `app/sitemap.ts` | `https://www.simranshri.in` | `${SITE.url}` (`https://simranshrirehab.com`) | `COMPLETED` |
| `scripts/check-seo-migration.mjs` | `https://simranshri.in` | `https://simranshrirehab.com` | `COMPLETED` |
| `/out/` Generated Files | `simranshri.in` | `https://simranshrirehab.com` | `VERIFIED (0 old domain links in output)` |

---

## 3. Legacy Domain Redirect Strategy

Historical `.com` domain traffic redirect rules are preserved in `cpanel-simranshri-com-htaccess.txt` so the site owner can apply 301 Permanent Redirects on any legacy domain hosting accounts to pass SEO authority directly to `https://simranshrirehab.com`.
