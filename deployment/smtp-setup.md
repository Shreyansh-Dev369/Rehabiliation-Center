# Authenticated SMTP Email Setup Guide — SimranShri Rehabilitation Centre

**Date:** September 18, 2026  
**Project:** SimranShri Rehabilitation Centre  
**Target Mailboxes:** `help@simranshrirehab.com`, `aurko@simranshrirehab.com`  

---

## 1. Overview

The production contact form (`public/contact.php`) sends real-time lead notification emails directly to the admissions team via authenticated SMTP using socket-level TLS encryption.

---

## 2. Required Configuration Values

The site owner must retrieve the exact SMTP configuration from their business mailbox provider (e.g. Microsoft 365, Google Workspace, GoDaddy Professional Email, or cPanel Webmail):

| Environment Variable | Description | Example Values |
| --- | --- | --- |
| `SMTP_HOST` | Hostname of SMTP server | `smtp.office365.com` / `mail.simranshrirehab.com` / `smtp.gmail.com` |
| `SMTP_PORT` | Port for SMTP connection | `587` (TLS) or `465` (SSL) |
| `SMTP_ENCRYPTION` | Encryption type | `tls` or `ssl` |
| `SMTP_USERNAME` | Authenticated email username | `help@simranshrirehab.com` or `aurko@simranshrirehab.com` |
| `SMTP_PASSWORD` | App Password or Mailbox Password | *Owner must provide securely* |
| `MAIL_FROM` | Sender address | `help@simranshrirehab.com` |
| `MAIL_TO` | Notification recipient address(es) | `help@simranshrirehab.com,aurko@simranshrirehab.com` |

---

## 3. Common Mail Provider Settings

### Microsoft 365 / Outlook Business Mailbox
- **Host:** `smtp.office365.com`
- **Port:** `587`
- **Encryption:** `tls`
- **Username:** `help@simranshrirehab.com`
- **Note:** Ensure SMTP AUTH is enabled for the mailbox in Microsoft 365 Admin Center.

### GoDaddy Professional Email / cPanel Webmail
- **Host:** `mail.simranshrirehab.com` or `smtpout.secureserver.net`
- **Port:** `587` (TLS) or `465` (SSL)
- **Encryption:** `tls` / `ssl`
- **Username:** `help@simranshrirehab.com`

---

## 4. Deliverability & Testing Procedure

1. **Test Form Submission:** Submit a test lead through the live contact form.
2. **Check Inbox:** Verify receipt of HTML and plaintext email at `help@simranshrirehab.com`.
3. **Verify Database Status:** In phpMyAdmin, check `contact_submissions` table to confirm `email_status = 'sent'`.
4. **Failure Recovery:** If `email_status = 'failed'`, view `email_error` column to see the exact SMTP handshake error.
