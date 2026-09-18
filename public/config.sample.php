<?php
/**
 * SimranShri Rehabilitation Centre - Production Configuration Template
 * 
 * INSTRUCTIONS:
 * 1. Copy this file to `config.php` on your GoDaddy cPanel server.
 * 2. Place `config.php` EITHER in `public_html/` OR one folder ABOVE `public_html/` (Recommended for max security).
 * 3. Enter your GoDaddy cPanel MySQL Database credentials below.
 */

if (!defined('SIMRANSHRI_ACCESS')) {
    http_response_code(403);
    exit('Direct access not permitted.');
}

return [
    // -------------------------------------------------------------------------
    // REQUIRED: MySQL Database Credentials (GoDaddy cPanel)
    // -------------------------------------------------------------------------
    'DB_HOST'     => 'localhost',                   // Usually 'localhost' on GoDaddy cPanel
    'DB_NAME'     => 'YOUR_CPANEL_DB_NAME_HERE',    // e.g. cpaneluser_leads
    'DB_USER'     => 'YOUR_CPANEL_DB_USER_HERE',    // e.g. cpaneluser_dbuser
    'DB_PASSWORD' => 'YOUR_GENERATED_DB_PASSWORD',  // MySQL Password created in cPanel

    // -------------------------------------------------------------------------
    // OPTIONAL: SMTP Overrides (Only fill if you prefer external SMTP over native mail)
    // -------------------------------------------------------------------------
    // 'SMTP_HOST'     => 'smtp.office365.com',
    // 'SMTP_PORT'     => '587',
    // 'SMTP_USERNAME' => 'help@simranshrirehab.com',
    // 'SMTP_PASSWORD' => 'YOUR_SMTP_PASSWORD_HERE',
    // 'SMTP_ENCRYPTION' => 'tls',
];
