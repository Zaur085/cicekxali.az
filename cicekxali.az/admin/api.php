<?php
// Admin Fayl Redaktoru API
session_start();

if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $file = isset($_GET['file']) ? $_GET['file'] : '';
    $allowed_files = ['index.php', 'assets/css/style.css', 'assets/js/main.js'];

    if (in_array($file, $allowed_files)) {
        $path = '../' . $file;
        if (file_exists($path)) {
            echo file_get_contents($path);
        } else {
            http_response_code(404);
            echo "Fayl tapılmadı.";
        }
    } else {
        http_response_code(403);
        echo "İcazə verilməyən fayl.";
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $file = isset($data['file']) ? $data['file'] : '';
    $content = isset($data['content']) ? $data['content'] : '';
    $allowed_files = ['index.php', 'assets/css/style.css', 'assets/js/main.js'];

    if (in_array($file, $allowed_files)) {
        $path = '../' . $file;
        if (file_put_contents($path, $content) !== false) {
            echo json_encode(['success' => true]);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Faylı yazmaq mümkün olmadı. İcazələri yoxlayın.']);
        }
    } else {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'İcazə verilməyən fayl.']);
    }
}
?>
