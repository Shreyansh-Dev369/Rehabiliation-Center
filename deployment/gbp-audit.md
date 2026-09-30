# Google Business Profile Audit — SimranShri Rehabilitation Centre

**Date:** September 18, 2026  
**Project:** SimranShri Rehabilitation Centre  
**Target Domain:** `https://simranshrirehab.com`  

---

## 1. Current GBP Implementation & File Audit

| File Path | Role in GBP Integration | Implementation Details |
| --- | --- | --- |
| `lib/site.ts` | Central Metadata Config | Stores `gmbShareUrl`: `https://share.google/Gy8aHMyhJVaT2oxq5` and geo coordinates `28.520886, 77.394621`. |
| `app/contact/page.tsx` | UI Embed & Directions Link | Embeds standard Google Maps iframe pinned to `A-46, Sector 92, Noida`. |
| `components/SchemaOrg.tsx` | Structured Data | Generates `clinicalBusiness` schema with `hasMap` pointing to `SITE.gmbShareUrl`. |
| `lib/distance.ts` | Distance Calculator | Calculates travel distance from target cities to HQ coordinates (`28.520886, 77.394621`). |

---

## 2. Security & Credentials Assessment

- **Server API Keys:** No Google Maps JavaScript API keys or Google Cloud Service Account JSON credentials are used or exposed in code.
- **Privacy:** Public map embeds use standard iframe source URLs, which require no API key or secret token.

---

## 3. Owner Actions & External Verification

> [!IMPORTANT]  
> The site owner must verify the Google Business Profile primary URL in Google Business Profile Dashboard.

1. Log in to **Google Business Profile Manager**.
2. Select **SimranShri Rehabilitation Centre** listing (`A-46, Sector 92, Noida`).
3. Under **Website**, update the primary website URL to:  
   `https://simranshrirehab.com`
4. Confirm primary phone number matches `+91 99580 24680`.

---

## 4. Status

- **Code-side Integration:** `PASS`
- **Live GBP Account Ownership Verification:** `BLOCKED — REQUIRES OWNER GOOGLE ACCESS/CREDENTIALS`
