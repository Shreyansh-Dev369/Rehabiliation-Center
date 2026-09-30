# GoDaddy cPanel Deployment Guide — SimranShri Rehabilitation Centre

**Date:** September 18, 2026  
**Target Domain:** `https://simranshrirehab.com`  
**Host Type:** GoDaddy cPanel Starter (`public_html`)  

---

## 1. Directory Structure on GoDaddy cPanel

```
/home/cpanelusername/
│
├── config.php                      <-- RECOMMENDED: Credentials file placed 1 folder above public_html
│
└── public_html/                    <-- Web Root for simranshrirehab.com
    ├── _next/                      <-- Static JS/CSS assets
    ├── contact.php                 <-- Production PHP Contact Backend
    ├── config.sample.php           <-- Configuration Template
    ├── index.html                  <-- Static Homepage
    ├── about/                      <-- Static Route Pages
    │   └── index.html
    ├── contact/
    │   └── index.html
    ├── sitemap.xml                 <-- Dynamic Sitemap XML
    ├── robots.txt                  <-- Dynamic Robots Text
    └── .htaccess                   <-- Apache Security Rules
```

---

## 2. Step-by-Step Deployment Instructions

### Step 1: Export & Prepare Files
1. Run `npm run build` on your local environment to generate the static export in `/out`.
2. Ensure `public/contact.php`, `public/config.sample.php`, and `public/.htaccess` are included inside `/out`.

### Step 2: Upload Files to GoDaddy
1. Log in to **GoDaddy cPanel** and open **File Manager**.
2. Navigate to `public_html`.
3. Compress the contents of your local `/out` folder into a `.zip` file and upload it.
4. Extract the `.zip` file into `public_html/`.

### Step 3: Configure Database & SMTP
1. Copy `config.sample.php` to `config.php`.
2. Move `config.php` up one level to `/home/cpanelusername/config.php` (outside `public_html`), OR edit `public_html/config.php`.
3. Open `config.php` and enter your real MySQL database password and authenticated SMTP password for `help@simranshrirehab.com`.

### Step 4: Final Verification
1. Open `https://simranshrirehab.com/contact/` in your browser.
2. Submit a test enquiry.
3. Check inbox at `help@simranshrirehab.com` to confirm email receipt.
4. Check phpMyAdmin table `contact_submissions` to confirm database entry.
