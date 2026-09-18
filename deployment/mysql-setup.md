# MySQL Database Setup Guide — GoDaddy cPanel

**Date:** September 18, 2026  
**Project:** SimranShri Rehabilitation Centre  
**Database Name:** `simranshri_leads` (or user choice)  
**Schema File:** `database/contact_submissions.sql`  

---

## 1. Owner Actions — Step-by-Step cPanel MySQL Setup

> [!IMPORTANT]  
> The site owner must complete these steps inside GoDaddy cPanel. Never provide or commit actual database passwords to git.

### Step 1: Create MySQL Database
1. Log in to your **GoDaddy cPanel Account**.
2. Under the **Databases** section, click **MySQL® Databases**.
3. In the **Create New Database** field, enter `leads` (the full database name will become e.g. `cpaneluser_leads`).
4. Click **Create Database**.

### Step 2: Create MySQL User
1. Scroll down to **MySQL Users** -> **Add New User**.
2. Username: Enter `dbuser` (full username will become e.g. `cpaneluser_dbuser`).
3. Password: Click **Password Generator** to create a strong 16+ character password. Save this password securely.
4. Click **Create User**.

### Step 3: Grant User Permissions
1. Scroll down to **Add User To Database**.
2. Select your newly created user (`cpaneluser_dbuser`) and database (`cpaneluser_leads`).
3. Click **Add**.
4. Check **ALL PRIVILEGES** (specifically `SELECT`, `INSERT`, `UPDATE`, `CREATE`, `INDEX`).
5. Click **Make Changes**.

### Step 4: Import SQL Schema
1. Return to the main cPanel dashboard and open **phpMyAdmin** under **Databases**.
2. Select your database (`cpaneluser_leads`) from the left sidebar.
3. Click the **Import** tab in the top navigation.
4. Click **Choose File** and select `database/contact_submissions.sql` from this repository.
5. Ensure Character set is set to **utf8mb4**.
6. Click **Import** (or **Go**).
7. Confirm that table `contact_submissions` is successfully created.

---

## 2. Server Configuration

Configure the database credentials in `contact.php` or as environment variables on your cPanel server:

```ini
DB_HOST=localhost
DB_NAME=cpaneluser_leads
DB_USER=cpaneluser_dbuser
DB_PASSWORD=YOUR_GENERATED_STRONG_PASSWORD
DB_PORT=3306
```

---

## 3. Data Integrity & Maintenance

- **Lead Backup:** In phpMyAdmin, use **Export** -> **Quick** -> **SQL** to take regular backup dumps of `contact_submissions`.
- **Privacy:** `contact_submissions` stores lead names, phone numbers, and optional messages. Ensure database access is strictly restricted to the application database user.
