<?php
session_start();

header('Content-Type: application/json');

if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    echo json_encode(['error' => 'Unauthorized']);
    exit;
}

$logFile = '../tracker/logs.json';

if (!file_exists($logFile)) {
    echo json_encode([]);
    exit;
}

$logs = json_decode(file_get_contents($logFile), true) ?: [];

// Son girənlərə görə sıralayaq (Canlı axın üçün)
usort($logs, function($a, $b) {
    return $b['lastSeen'] - $a['lastSeen'];
});

echo json_encode(array_values($logs));
?>
