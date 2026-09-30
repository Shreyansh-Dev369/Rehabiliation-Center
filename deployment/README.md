# Deployment Architecture Overview — SimranShri Rehabilitation Centre

**Date:** September 18, 2026  
**Target Domain:** `https://simranshrirehab.com`  
**Hosting Target:** GoDaddy cPanel Starter (`public_html`)  

---

## 1. System Architecture

```
[ Next.js Static Export ]
         │
         ▼
     ( /out ) ──( Static HTML / CSS / JS Assets )──► [ GoDaddy cPanel public_html ]
         │                                                      │
         └───────( POST /contact.php JSON Payload )─────────────┤
                                                                ▼
                                                       [ public/contact.php ]
                                                                │
                                            ┌───────────────────┴───────────────────┐
                                            ▼                                       ▼
                                    [ MySQL Database ]                    [ Authenticated SMTP ]
                               (contact_submissions table)            (help@simranshrirehab.com)
```

### Key Highlights
- **Zero Node Runtime Required:** The entire website compiles to static HTML/CSS/JS via `output: 'export'`.
- **PHP Backend:** Form submissions hit `contact.php` directly on GoDaddy cPanel PHP 7.4/8.x runtime.
- **Database Storage:** Leads are stored securely using PDO prepared statements in MySQL `contact_submissions` table.
- **Email Notifications:** Instant lead alerts are dispatched over TLS-encrypted authenticated SMTP directly to `help@simranshrirehab.com` and `aurko@simranshrirehab.com`.

---

## 2. Blog Publishing Workflow

### Current Workflow (Developer Self-Service)
1. Blog posts are stored as structured TypeScript objects inside `lib/blog/articles/`.
2. Every article is registered in `lib/blog/registry.ts` and `lib/blog/posts.ts`.
3. When `npm run build` is executed, Next.js generates static HTML pages for `/blog/[slug]` and updates the dynamic sitemap (`app/sitemap.ts`).
4. Re-deploying updated blog content simply requires re-running `npm run build` and uploading the `/out` folder to cPanel.

### Future Architecture Consideration
- If frequent staff self-service publishing without developer intervention is desired in the future, a headless CMS (e.g. Strapi or Decap CMS) with static build webhooks could be evaluated as a future enhancement outside the scope of this static export setup.

---

## 3. Directory Structure

```
deployment/
├── INITIAL_AUDIT.md
├── SECURITY_AUDIT.md
├── environment-variables.md
├── mysql-setup.md
├── smtp-setup.md
├── dns-checklist.md
├── gbp-audit.md
├── seo-audit.md
├── testing-report.md
├── deployment-checklist.md
└── README.md
database/
└── contact_submissions.sql
public/
└── contact.php
```
