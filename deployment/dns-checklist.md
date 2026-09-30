# DNS & Email Authentication Checklist — SimranShri Rehabilitation Centre

**Date:** September 18, 2026  
**Target Domain:** `simranshrirehab.com`  

---

## 1. Domain & DNS Configuration Requirements

To guarantee high inbox deliverability for lead notifications and prevent emails sent from `help@simranshrirehab.com` or `aurko@simranshrirehab.com` from landing in spam/junk folders, the DNS records below must be verified on the domain registrar / DNS provider.

---

## 2. DNS Records Checklist

### A. SPF Record (Sender Policy Framework)
- **Record Type:** `TXT`
- **Host / Name:** `@` (or `simranshrirehab.com`)
- **Status:** `OWNER / DNS ADMIN ACTION REQUIRED`
- **Standard Value (Microsoft 365):**
  `v=spf1 include:spf.protection.outlook.com -all`
- **Standard Value (GoDaddy Webmail / cPanel):**
  `v=spf1 include:secureserver.net -all`
- **Note:** Ensure only ONE SPF record exists for `simranshrirehab.com`. If combining providers, use `v=spf1 include:... include:... -all`.

### B. DKIM Record (DomainKeys Identified Mail)
- **Record Type:** `CNAME` or `TXT`
- **Host / Name:** Provided by mail host (e.g., `selector1._domainkey` or `s1._domainkey`)
- **Status:** `OWNER / DNS ADMIN ACTION REQUIRED`
- **Action Required:** Enable DKIM signing inside Microsoft 365 Admin Center / GoDaddy Email Control Panel and publish the corresponding public key records in DNS.

### C. DMARC Record (Domain-based Message Authentication)
- **Record Type:** `TXT`
- **Host / Name:** `_dmarc` (or `_dmarc.simranshrirehab.com`)
- **Status:** `OWNER / DNS ADMIN ACTION REQUIRED`
- **Recommended Value:**
  `v=DMARC1; p=quarantine; rua=mailto:dmarc-reports@simranshrirehab.com; pct=100; sp=quarantine`
- **Purpose:** Protects `simranshrirehab.com` from domain spoofing and phishing attempts.

---

## 3. Verification Protocol

After DNS records are added by the owner:
1. Perform a lookup using `nslookup -type=TXT simranshrirehab.com`.
2. Verify DMARC using `nslookup -type=TXT _dmarc.simranshrirehab.com`.
3. Send a test email from `help@simranshrirehab.com` to `mail-tester.com` or Google Admin Toolbox Header Analyzer to confirm SPF, DKIM, and DMARC pass.
