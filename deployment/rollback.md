# Rollback Procedure — SimranShri Rehabilitation Centre

**Date:** September 18, 2026  
**Project:** SimranShri Rehabilitation Centre  

---

## 1. Pre-Deployment Backup Protocol

Before performing any deployment updates on GoDaddy cPanel:
1. Log in to **GoDaddy cPanel File Manager**.
2. Select all existing files inside `public_html/`.
3. Click **Compress** and download the resulting `backup_PRE_DEPLOYMENT_[DATE].zip` archive to a secure local folder.
4. Export a full MySQL database dump from **phpMyAdmin** -> **Export** tab.

---

## 2. Emergency Rollback Steps

If an unforeseen issue occurs after deployment:
1. Delete all non-working files inside `public_html/`.
2. Upload and extract `backup_PRE_DEPLOYMENT_[DATE].zip` back into `public_html/`.
3. If database table was modified, import previous SQL dump via phpMyAdmin.
4. Verify site operation at `https://simranshrirehab.com`.
