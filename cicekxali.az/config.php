<?php
/**
 * Çiçəkxalı - Konfiqurasiya faylı
 */

// Saytın bazası (Ehtiyac olarsa verilənlər bazası üçün)
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'cicekxali');

// Saytın URL tənzimləmələri
// Localhost-da və ya serverdə avtomatik URL aşkarlanması
$protocol = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on') ? "https" : "http";
$host = $_SERVER['HTTP_HOST'];

// Əgər sayt alt qovluqdadırsa (məsələn: /htdocs/), buranı tənzimləyin
// Əgər birbaşa root-dadırsa "/" saxlayın
$script_name = $_SERVER['SCRIPT_NAME'];
$current_dir = dirname($script_name);
// Services qovluğunda olanda bir pillə yuxarı çıxırıq
if (basename($current_dir) == 'services') {
    $base_path = dirname($current_dir);
} else {
    $base_path = $current_dir;
}

// Sondakı slash-i tənzimləyirik
$base_path = rtrim($base_path, '/\\') . '/';

define('BASE_URL', $protocol . "://" . $host . $base_path);

// Əlavə parametrlər
define('SITE_NAME', 'Çiçəkxalı');
define('CONTACT_PHONE', '+994 55 409 20 01');
define('WHATSAPP_LINK', 'https://wa.me/994554092001');
?>
