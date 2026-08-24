<?php
/**
 * Çiçəkxalı - Sifariş Prosessoru (Backend)
 */

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Məlumatları alırıq
    $name     = isset($_POST['name']) ? strip_tags($_POST['name']) : '';
    $tel      = isset($_POST['tel']) ? strip_tags($_POST['tel']) : '';
    $service  = isset($_POST['service_text']) ? strip_tags($_POST['service_text']) : '';
    $size     = isset($_POST['size']) ? strip_tags($_POST['size']) : 'Qeyd edilməyib';
    $district = isset($_POST['district_text']) ? strip_tags($_POST['district_text']) : '';
    $message  = isset($_POST['message']) ? strip_tags($_POST['message']) : 'Yoxdur';

    if (empty($name) || empty($tel)) {
        echo json_encode(['status' => 'error', 'message' => 'Lütfən ad və telefon nömrəsini daxil edin.']);
        exit;
    }

    // CallMeBot Ayarları
    $phone  = "994555825220";
    $apikey = "8647913";

    // Mesaj Şablonu
    $wa_msg = "🚨 *YENİ SİFARİŞ (cicekxali.az)* 🚨\n\n";
    $wa_msg .= "👤 *Müştəri:* " . $name . "\n";
    $wa_msg .= "📞 *Telefon:* " . $tel . "\n";
    $wa_msg .= "🏠 *Xidmət:* " . $service . "\n";
    $wa_msg .= "📍 *Ünvan:* " . $district . "\n";
    $wa_msg .= "📏 *Ölçü:* " . $size . "\n";
    $wa_msg .= "📝 *Qeyd:* " . $message . "\n\n";
    $wa_msg .= "---";

    // API-yə göndərmək üçün URL (URL Encode lazımdı)
    $url = "https://api.callmebot.com/whatsapp.php?phone=" . $phone . "&text=" . urlencode($wa_msg) . "&apikey=" . $apikey;

    // Mesajı göndəririk (Arxa fonda robot vasitəsilə)
    $response = file_get_contents($url);

    if ($response !== false) {
        echo json_encode(['status' => 'success', 'message' => 'Sifarişiniz uğurla qəbul edildi. Tezliklə sizinlə əlaqə saxlanılacaq!']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Sifariş göndərilərkən xəta baş verdi. Lütfən bir az sonra təkrar yoxlayın.']);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Yanlış giriş.']);
}
?>
