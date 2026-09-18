-- ==============================================================================
-- SimranShri Rehabilitation Centre - Production MySQL Database Schema
-- File: database/contact_submissions.sql
-- Target Database: MySQL 5.7+ / MySQL 8.x / MariaDB 10.x (GoDaddy cPanel)
-- Character Set: utf8mb4 / Collation: utf8mb4_unicode_ci
-- ==============================================================================

CREATE TABLE IF NOT EXISTS `contact_submissions` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `name` VARCHAR(120) NOT NULL,
  `phone` VARCHAR(40) NOT NULL,
  `relationship` VARCHAR(80) DEFAULT NULL,
  `substance` VARCHAR(100) DEFAULT NULL,
  `urgency` VARCHAR(80) DEFAULT NULL,
  `message` TEXT DEFAULT NULL,
  `source` VARCHAR(100) DEFAULT NULL,
  `ip_address` VARCHAR(45) DEFAULT NULL,
  `page_path` VARCHAR(500) DEFAULT NULL,
  `referrer` VARCHAR(1000) DEFAULT NULL,
  `utm_source` VARCHAR(200) DEFAULT NULL,
  `utm_medium` VARCHAR(200) DEFAULT NULL,
  `utm_campaign` VARCHAR(200) DEFAULT NULL,
  `utm_term` VARCHAR(200) DEFAULT NULL,
  `utm_content` VARCHAR(200) DEFAULT NULL,
  `gclid` VARCHAR(300) DEFAULT NULL,
  `gbraid` VARCHAR(300) DEFAULT NULL,
  `wbraid` VARCHAR(300) DEFAULT NULL,
  `email_status` ENUM('pending', 'sent', 'failed', 'not_configured') NOT NULL DEFAULT 'pending',
  `email_error` TEXT DEFAULT NULL,
  -- Note: resend_message_id is retained as a NULLable column for historical compatibility
  -- if old lead records from Supabase are imported into MySQL.
  `resend_message_id` VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_contact_created_at` (`created_at` DESC),
  INDEX `idx_contact_phone` (`phone`),
  INDEX `idx_contact_email_status` (`email_status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
