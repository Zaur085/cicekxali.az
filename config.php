<?php
/**
 * Çiçəkxalı - Konfiqurasiya faylı
 * Həm lokal (XAMPP), həm də cPanel (cicekxali.az) üçün işləyir
 */

// Protokol (HTTP/HTTPS)
$protocol = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off' || (isset($_SERVER['SERVER_PORT']) && $_SERVER['SERVER_PORT'] == 443)) ? "https" : "http";

// Domen tanınması: lokal vs production
$host = $_SERVER['HTTP_HOST'];

if (strpos($host, 'cicekxali.az') !== false) {
    // ===== PRODUCTION (cPanel) =====
    define('BASE_URL', 'https://cicekxali.az/');
} elseif (strpos($host, 'localhost') !== false) {
    // ===== LOCAL (XAMPP) =====
    define('BASE_URL', $protocol . '://' . $host . '/cicekxali.az/');
} else {
    // ===== FALLBACK =====
    $config_dir = str_replace('\\', '/', __DIR__);
    $doc_root   = str_replace('\\', '/', $_SERVER['DOCUMENT_ROOT']);
    $base_path  = str_replace($doc_root, '', $config_dir);
    $base_path  = '/' . ltrim($base_path, '/');
    $base_path  = rtrim($base_path, '/') . '/';
    define('BASE_URL', $protocol . '://' . $host . $base_path);
}

// Sabit dəyərlər
define('SITE_NAME', 'Çiçəkxalı');
define('CONTACT_PHONE', '+994 55 409 20 01');
define('WHATSAPP_LINK', 'https://wa.me/994554092001');

// Verilənlər bazası (lazım olarsa)
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'cicekxali');
?>
