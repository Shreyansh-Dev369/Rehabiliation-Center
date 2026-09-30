<?php
/**
 * SimranShri Rehabilitation Centre - Production Contact Backend
 *
 * Architecture: PHP 7.4+ / PHP 8.x, PDO MySQL, Native Mail / Socket SMTP
 * File Location: public/contact.php (Deploys to GoDaddy cPanel public_html/contact.php)
 */

declare(strict_types=1);

// Suppress inline error output in production
error_reporting(E_ALL & ~E_NOTICE & ~E_DEPRECATED);
ini_set('display_errors', '0');

// Safe Response Headers
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');

// -----------------------------------------------------------------------------
// 1. REQUEST METHOD & SIZE SECURITY
// -----------------------------------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Method Not Allowed'
    ]);
    exit;
}

// Restrict payload size (50 KB max)
$contentLength = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > 51200) {
    http_response_code(413);
    echo json_encode([
        'success' => false,
        'message' => 'Payload Too Large'
    ]);
    exit;
}

// -----------------------------------------------------------------------------
// 2. CONFIGURATION LOAD (Supports config.php or environment variables)
// -----------------------------------------------------------------------------
define('SIMRANSHRI_ACCESS', true);

$fileConfig = [];
$configPaths = [
    dirname(__DIR__) . '/config.php', // Outside public_html (Recommended for max security)
    __DIR__ . '/config.php',          // Inside public_html (Protected by .htaccess)
];

foreach ($configPaths as $cPath) {
    if (file_exists($cPath)) {
        $loaded = include $cPath;
        if (is_array($loaded)) {
            $fileConfig = array_merge($fileConfig, $loaded);
        }
        break;
    }
}

function getConfig(string $key, string $default = '') use ($fileConfig): string {
    if (isset($fileConfig[$key]) && (string)$fileConfig[$key] !== '') {
        return (string)$fileConfig[$key];
    }
    $val = getenv($key);
    if ($val !== false && $val !== '') {
        return (string)$val;
    }
    if (isset($_ENV[$key]) && (string)$_ENV[$key] !== '') {
        return (string)$_ENV[$key];
    }
    if (isset($_SERVER[$key]) && (string)$_SERVER[$key] !== '') {
        return (string)$_SERVER[$key];
    }
    return $default;
}

// Database Connection Credentials (Owner configured in config.php)
$dbHost = getConfig('DB_HOST', 'localhost');
$dbName = getConfig('DB_NAME', '');
$dbUser = getConfig('DB_USER', '');
$dbPass = getConfig('DB_PASSWORD', '');
$dbPort = (int)getConfig('DB_PORT', '3306');

// Application Hardcoded Non-Secret Defaults
$mailFrom = 'help@simranshrirehab.com';
$mailTo   = 'help@simranshrirehab.com,aurko@simranshrirehab.com';

// Optional SMTP Overrides (Only evaluated if owner specifies SMTP_HOST in config.php)
$smtpHost = getConfig('SMTP_HOST', '');
$smtpPort = (int)getConfig('SMTP_PORT', '587');
$smtpUser = getConfig('SMTP_USERNAME', '');
$smtpPass = getConfig('SMTP_PASSWORD', '');
$smtpEnc  = strtolower(getConfig('SMTP_ENCRYPTION', 'tls'));

// -----------------------------------------------------------------------------
// 3. RATE LIMITING (IP & File-based for Shared Hosting)
// -----------------------------------------------------------------------------
$clientIp = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
$clientIp = trim(explode(',', $clientIp)[0]);

function checkRateLimit(string $ip, int $maxHits = 5, int $windowSeconds = 600): bool {
    $tmpDir = sys_get_temp_dir();
    $hash = md5('simranshri_ratelimit_' . $ip);
    $file = $tmpDir . DIRECTORY_SEPARATOR . $hash . '.json';

    $now = time();
    $timestamps = [];

    if (file_exists($file)) {
        $content = @file_get_contents($file);
        if ($content) {
            $data = json_decode($content, true);
            if (is_array($data)) {
                foreach ($data as $ts) {
                    if (($now - (int)$ts) < $windowSeconds) {
                        $timestamps[] = (int)$ts;
                    }
                }
            }
        }
    }

    if (count($timestamps) >= $maxHits) {
        return false;
    }

    $timestamps[] = $now;
    @file_put_contents($file, json_encode($timestamps), LOCK_EX);
    return true;
}

if (!checkRateLimit($clientIp, 5, 600)) {
    http_response_code(429);
    echo json_encode([
        'success' => false,
        'message' => 'Too many requests. Please try again in a few minutes or call us directly.'
    ]);
    exit;
}

// -----------------------------------------------------------------------------
// 4. PARSE & SANITIZE INPUT
// -----------------------------------------------------------------------------
$rawInput = file_get_contents('php://input');
$inputData = [];

if ($rawInput) {
    $parsed = json_decode($rawInput, true);
    if (is_array($parsed)) {
        $inputData = $parsed;
    }
}
if (empty($inputData) && !empty($_POST)) {
    $inputData = $_POST;
}

function sanitizeString(mixed $val, int $maxLen = 500, bool $allowLineBreaks = false): string {
    if (!is_string($val) && !is_numeric($val)) {
        return '';
    }
    $str = trim((string)$val);
    if ($allowLineBreaks) {
        $str = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $str);
    } else {
        $str = preg_replace('/[\r\n\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $str);
    }
    if (mb_strlen($str) > $maxLen) {
        $str = mb_substr($str, 0, $maxLen);
    }
    return $str;
}

// Honeypot anti-spam check
$honeypot = sanitizeString($inputData['honeypot'] ?? $inputData['company'] ?? '', 100);
if ($honeypot !== '') {
    echo json_encode([
        'success' => true,
        'message' => 'Enquiry received successfully.'
    ]);
    exit;
}

$name = sanitizeString($inputData['name'] ?? '', 120);
$phone = sanitizeString($inputData['phone'] ?? '', 40);
$relationship = sanitizeString($inputData['relationship'] ?? '', 80);
$substance = sanitizeString($inputData['substance'] ?? '', 100);
$urgency = sanitizeString($inputData['urgency'] ?? '', 80);
$message = sanitizeString($inputData['message'] ?? '', 2000, true);
$source = sanitizeString($inputData['source'] ?? 'website', 100);

$attr = is_array($inputData['attribution'] ?? null) ? $inputData['attribution'] : [];
$pagePath = sanitizeString($attr['pagePath'] ?? $inputData['page_path'] ?? '', 500);
$referrer = sanitizeString($attr['referrer'] ?? $inputData['referrer'] ?? '', 1000);
$utmSource = sanitizeString($attr['utmSource'] ?? $inputData['utm_source'] ?? '', 200);
$utmMedium = sanitizeString($attr['utmMedium'] ?? $inputData['utm_medium'] ?? '', 200);
$utmCampaign = sanitizeString($attr['utmCampaign'] ?? $inputData['utm_campaign'] ?? '', 200);
$utmTerm = sanitizeString($attr['utmTerm'] ?? $inputData['utm_term'] ?? '', 200);
$utmContent = sanitizeString($attr['utmContent'] ?? $inputData['utm_content'] ?? '', 200);
$gclid = sanitizeString($attr['gclid'] ?? $inputData['gclid'] ?? '', 300);
$gbraid = sanitizeString($attr['gbraid'] ?? $inputData['gbraid'] ?? '', 300);
$wbraid = sanitizeString($attr['wbraid'] ?? $inputData['wbraid'] ?? '', 300);

// Required fields validation
if ($name === '' || $phone === '') {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Name and phone number are required.'
    ]);
    exit;
}

$digitsOnly = preg_replace('/\D/', '', $phone);
if (strlen($digitsOnly) < 8) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Please enter a valid phone number.'
    ]);
    exit;
}

// -----------------------------------------------------------------------------
// 5. DATABASE STORAGE (PDO MySQL)
// -----------------------------------------------------------------------------
$leadId = null;
$pdo = null;

if ($dbName === '' || $dbUser === '') {
    error_log("[SimranShri DB Error] Database configuration missing (DB_NAME or DB_USER empty)");
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Unable to save your request at this time. Please call us directly.'
    ]);
    exit;
}

try {
    $dsn = "mysql:host={$dbHost};port={$dbPort};dbname={$dbName};charset=utf8mb4";
    $pdo = new PDO($dsn, $dbUser, $dbPass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    $sql = "INSERT INTO contact_submissions (
        name, phone, relationship, substance, urgency, message, source,
        ip_address, page_path, referrer, utm_source, utm_medium, utm_campaign,
        utm_term, utm_content, gclid, gbraid, wbraid, email_status, created_at
    ) VALUES (
        :name, :phone, :relationship, :substance, :urgency, :message, :source,
        :ip_address, :page_path, :referrer, :utm_source, :utm_medium, :utm_campaign,
        :utm_term, :utm_content, :gclid, :gbraid, :wbraid, 'pending', NOW()
    )";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':name' => $name,
        ':phone' => $phone,
        ':relationship' => $relationship !== '' ? $relationship : null,
        ':substance' => $substance !== '' ? $substance : null,
        ':urgency' => $urgency !== '' ? $urgency : null,
        ':message' => $message !== '' ? $message : null,
        ':source' => $source !== '' ? $source : null,
        ':ip_address' => $clientIp,
        ':page_path' => $pagePath !== '' ? $pagePath : null,
        ':referrer' => $referrer !== '' ? $referrer : null,
        ':utm_source' => $utmSource !== '' ? $utmSource : null,
        ':utm_medium' => $utmMedium !== '' ? $utmMedium : null,
        ':utm_campaign' => $utmCampaign !== '' ? $utmCampaign : null,
        ':utm_term' => $utmTerm !== '' ? $utmTerm : null,
        ':utm_content' => $utmContent !== '' ? $utmContent : null,
        ':gclid' => $gclid !== '' ? $gclid : null,
        ':gbraid' => $gbraid !== '' ? $gbraid : null,
        ':wbraid' => $wbraid !== '' ? $wbraid : null,
    ]);

    $leadId = (int)$pdo->lastInsertId();
} catch (Throwable $e) {
    error_log("[SimranShri DB Error] " . $e->getMessage());
}

if (!$pdo || !$leadId) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Unable to save your request at this time. Please call us directly.'
    ]);
    exit;
}

// -----------------------------------------------------------------------------
// 6. EMAIL DELIVERY HANDLERS (Native mail() + Optional SMTP)
// -----------------------------------------------------------------------------
function sendNativeMail(string $from, string $toAddresses, string $subject, string $htmlContent, string $textContent): array {
    $boundary = 'b1_' . md5((string)time());
    $recipients = array_map('trim', explode(',', $toAddresses));
    $to = implode(', ', array_filter($recipients));

    $headers  = "From: SimranShri Enquiries <{$from}>\r\n";
    $headers .= "Reply-To: SimranShri Admissions <{$from}>\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: multipart/alternative; boundary=\"{$boundary}\"\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

    $body  = "--{$boundary}\r\n";
    $body .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $body .= $textContent . "\r\n\r\n";
    $body .= "--{$boundary}\r\n";
    $body .= "Content-Type: text/html; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $body .= $htmlContent . "\r\n\r\n";
    $body .= "--{$boundary}--\r\n";

    $extraParams = "-f " . escapeshellarg($from);
    $sent = @mail($to, $subject, $body, $headers, $extraParams);

    if (!$sent) {
        $sent = @mail($to, $subject, $body, $headers);
    }

    return $sent 
        ? ['success' => true, 'error' => null]
        : ['success' => false, 'error' => 'Native PHP mail() transport returned false'];
}

function sendSmtpEmail(
    string $host,
    int $port,
    string $user,
    string $pass,
    string $encryption,
    string $from,
    string $toAddresses,
    string $subject,
    string $htmlContent,
    string $textContent
): array {
    if ($host === '' || $user === '' || $pass === '') {
        return ['success' => false, 'error' => 'SMTP settings not configured'];
    }

    $socketHost = $encryption === 'ssl' ? 'ssl://' . $host : ($encryption === 'tls' ? 'tcp://' . $host : $host);
    $timeout = 15;
    $socket = @fsockopen($socketHost, $port, $errno, $errstr, $timeout);

    if (!$socket) {
        return ['success' => false, 'error' => "Could not connect to SMTP server {$host}:{$port} ({$errstr})"];
    }

    stream_set_timeout($socket, $timeout);

    $read = function() use ($socket): string {
        $response = '';
        while ($line = fgets($socket, 512)) {
            $response .= $line;
            if (isset($line[3]) && $line[3] === ' ') break;
        }
        return $response;
    };

    $write = function(string $cmd) use ($socket): void {
        fputs($socket, $cmd . "\r\n");
    };

    $initialResponse = $read();
    if (substr($initialResponse, 0, 3) !== '220') {
        fclose($socket);
        return ['success' => false, 'error' => 'SMTP initial response error: ' . $initialResponse];
    }

    $write("EHLO " . gethostname());
    $read();

    if ($encryption === 'tls') {
        $write("STARTTLS");
        $tlsResp = $read();
        if (substr($tlsResp, 0, 3) !== '220') {
            fclose($socket);
            return ['success' => false, 'error' => 'STARTTLS failed: ' . $tlsResp];
        }

        $cryptoMethod = STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT;
        if (defined('STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT')) {
            $cryptoMethod |= STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT;
        }

        if (!@stream_socket_enable_crypto($socket, true, $cryptoMethod)) {
            fclose($socket);
            return ['success' => false, 'error' => 'TLS encryption handshake failed'];
        }

        $write("EHLO " . gethostname());
        $read();
    }

    $write("AUTH LOGIN");
    $authResp = $read();
    if (substr($authResp, 0, 3) !== '334') {
        fclose($socket);
        return ['success' => false, 'error' => 'AUTH LOGIN command rejected: ' . $authResp];
    }

    $write(base64_encode($user));
    $read();
    $write(base64_encode($pass));
    $passResp = $read();
    if (substr($passResp, 0, 3) !== '235') {
        fclose($socket);
        return ['success' => false, 'error' => 'SMTP authentication failed'];
    }

    $write("MAIL FROM:<{$user}>");
    $read();

    $recipients = array_map('trim', explode(',', $toAddresses));
    foreach ($recipients as $rcpt) {
        if ($rcpt !== '') {
            $write("RCPT TO:<{$rcpt}>");
            $read();
        }
    }

    $write("DATA");
    $read();

    $boundary = 'b1_' . md5((string)time());
    $headers  = "From: SimranShri Enquiries <{$user}>\r\n";
    $headers .= "Reply-To: {$name} <{$user}>\r\n";
    $headers .= "To: " . implode(', ', array_filter($recipients)) . "\r\n";
    $headers .= "Subject: {$subject}\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: multipart/alternative; boundary=\"{$boundary}\"\r\n";

    $body  = "--{$boundary}\r\n";
    $body .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $body .= $textContent . "\r\n\r\n";
    $body .= "--{$boundary}\r\n";
    $body .= "Content-Type: text/html; charset=UTF-8\r\n";
    $body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $body .= $htmlContent . "\r\n\r\n";
    $body .= "--{$boundary}--\r\n.";

    $write($headers . "\r\n" . $body);
    $sendResp = $read();

    $write("QUIT");
    fclose($socket);

    return (substr($sendResp, 0, 3) === '250')
        ? ['success' => true, 'error' => null]
        : ['success' => false, 'error' => 'SMTP message sending failed: ' . $sendResp];
}

// -----------------------------------------------------------------------------
// 7. BUILD EMAIL CONTENT & DISPATCH
// -----------------------------------------------------------------------------
$submittedAt = date('d M Y, h:i A') . ' IST';
$emailSubject = "[SimranShri] New Enquiry - " . $name . ($urgency !== '' ? " ({$urgency})" : "");

function esc(string $str): string {
    return htmlspecialchars($str, ENT_QUOTES, 'UTF-8');
}

$htmlBody = '<!DOCTYPE html>
<html>
<body style="font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',sans-serif;background:#fafafa;padding:24px;margin:0;">
 <table role="presentation" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
  <tr>
   <td style="background:#4a1c33;color:#ffffff;padding:20px 24px;">
    <div style="font-size:12px;text-transform:uppercase;letter-spacing:1.5px;color:#fe8fba;margin-bottom:4px;">New Enquiry</div>
    <div style="font-size:20px;font-weight:600;">' . esc($name) . '</div>
    <div style="font-size:13px;color:rgba(255,255,255,0.75);margin-top:6px;">' . esc($submittedAt) . ' via ' . esc($source) . '</div>
   </td>
  </tr>
  <tr>
   <td style="padding:24px;">
    <table role="presentation" style="width:100%;border-collapse:collapse;">
     <tr><td style="padding:8px 0;border-bottom:1px solid #f2f2f2;color:#6b7280;font-size:12px;text-transform:uppercase;width:150px;">Phone</td><td style="padding:8px 0;border-bottom:1px solid #f2f2f2;font-size:15px;color:#111;font-weight:600;">' . esc($phone) . '</td></tr>
     <tr><td style="padding:8px 0;border-bottom:1px solid #f2f2f2;color:#6b7280;font-size:12px;text-transform:uppercase;">Relationship</td><td style="padding:8px 0;border-bottom:1px solid #f2f2f2;font-size:15px;color:#111;">' . esc($relationship !== '' ? $relationship : '-') . '</td></tr>
     <tr><td style="padding:8px 0;border-bottom:1px solid #f2f2f2;color:#6b7280;font-size:12px;text-transform:uppercase;">Substance</td><td style="padding:8px 0;border-bottom:1px solid #f2f2f2;font-size:15px;color:#111;">' . esc($substance !== '' ? $substance : '-') . '</td></tr>
     <tr><td style="padding:8px 0;border-bottom:1px solid #f2f2f2;color:#6b7280;font-size:12px;text-transform:uppercase;">Urgency</td><td style="padding:8px 0;border-bottom:1px solid #f2f2f2;font-size:15px;color:#111;">' . esc($urgency !== '' ? $urgency : '-') . '</td></tr>
     <tr><td style="padding:8px 0;border-bottom:1px solid #f2f2f2;color:#6b7280;font-size:12px;text-transform:uppercase;">Source Page</td><td style="padding:8px 0;border-bottom:1px solid #f2f2f2;font-size:15px;color:#111;">' . esc($source) . '</td></tr>
     <tr><td style="padding:8px 0;border-bottom:1px solid #f2f2f2;color:#6b7280;font-size:12px;text-transform:uppercase;">IP Address</td><td style="padding:8px 0;border-bottom:1px solid #f2f2f2;font-size:15px;color:#111;">' . esc($clientIp) . '</td></tr>
    </table>
    <div style="margin-top:20px;">
     <div style="color:#6b7280;font-size:12px;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:8px;">Message</div>
     <div style="font-size:15px;color:#2c2c2c;line-height:1.65;white-space:pre-wrap;">' . esc($message !== '' ? $message : '(none)') . '</div>
    </div>
    <div style="margin-top:20px;padding-top:16px;border-top:1px dashed #e5e7eb;">
     <div style="color:#6b7280;font-size:12px;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:8px;">Attribution Details</div>
     <table role="presentation" style="width:100%;border-collapse:collapse;font-size:13px;color:#4b5563;">
      <tr><td style="padding:4px 0;width:150px;">Page Path:</td><td>' . esc($pagePath !== '' ? $pagePath : '-') . '</td></tr>
      <tr><td style="padding:4px 0;">Referrer:</td><td>' . esc($referrer !== '' ? $referrer : '-') . '</td></tr>
      <tr><td style="padding:4px 0;">UTM Source:</td><td>' . esc($utmSource !== '' ? $utmSource : '-') . '</td></tr>
      <tr><td style="padding:4px 0;">UTM Medium:</td><td>' . esc($utmMedium !== '' ? $utmMedium : '-') . '</td></tr>
      <tr><td style="padding:4px 0;">UTM Campaign:</td><td>' . esc($utmCampaign !== '' ? $utmCampaign : '-') . '</td></tr>
      <tr><td style="padding:4px 0;">GCLID:</td><td>' . esc($gclid !== '' ? $gclid : '-') . '</td></tr>
      <tr><td style="padding:4px 0;">GBRAID:</td><td>' . esc($gbraid !== '' ? $gbraid : '-') . '</td></tr>
      <tr><td style="padding:4px 0;">WBRAID:</td><td>' . esc($wbraid !== '' ? $wbraid : '-') . '</td></tr>
     </table>
    </div>
   </td>
  </tr>
 </table>
</body>
</html>';

$textBody = "New Lead Enquiry - {$submittedAt}\n"
    . "Name: {$name}\n"
    . "Phone: {$phone}\n"
    . "Relationship: " . ($relationship !== '' ? $relationship : '-') . "\n"
    . "Substance: " . ($substance !== '' ? $substance : '-') . "\n"
    . "Urgency: " . ($urgency !== '' ? $urgency : '-') . "\n"
    . "Source: {$source}\n"
    . "IP: {$clientIp}\n\n"
    . "Message:\n" . ($message !== '' ? $message : '(none)') . "\n\n"
    . "Attribution:\n"
    . "Page Path: " . ($pagePath !== '' ? $pagePath : '-') . "\n"
    . "Referrer: " . ($referrer !== '' ? $referrer : '-') . "\n"
    . "UTM Source: " . ($utmSource !== '' ? $utmSource : '-') . "\n"
    . "GCLID: " . ($gclid !== '' ? $gclid : '-') . "\n";

// Use SMTP if SMTP_HOST is configured, otherwise default to native PHP mail() transport
if ($smtpHost !== '') {
    $emailResult = sendSmtpEmail(
        $smtpHost,
        $smtpPort,
        $smtpUser,
        $smtpPass,
        $smtpEnc,
        $mailFrom,
        $mailTo,
        $emailSubject,
        $htmlBody,
        $textBody
    );
} else {
    $emailResult = sendNativeMail(
        $mailFrom,
        $mailTo,
        $emailSubject,
        $htmlBody,
        $textBody
    );
}

// Log server-side error if notification email fails
if (!$emailResult['success']) {
    error_log("[SimranShri Email Error] Lead #" . $leadId . " notification failed: " . ($emailResult['error'] ?? 'Unknown error'));
}

// Update database lead email status
if ($pdo && $leadId) {
    try {
        $updateSql = "UPDATE contact_submissions SET email_status = :status, email_error = :error WHERE id = :id";
        $upStmt = $pdo->prepare($updateSql);
        $upStmt->execute([
            ':status' => $emailResult['success'] ? 'sent' : 'failed',
            ':error' => $emailResult['error'],
            ':id' => $leadId
        ]);
    } catch (Throwable $e) {
        error_log("[SimranShri DB Update Error] " . $e->getMessage());
    }
}

// Return controlled JSON success response to user
echo json_encode([
    'success' => true,
    'message' => 'Thank you. We\'ll call back within 15 minutes.'
]);
