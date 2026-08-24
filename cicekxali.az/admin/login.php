<?php
session_start();

$error = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = $_POST['username'] ?? '';
    $password = $_POST['password'] ?? '';

    if ($username === 'cicekxali.az' && $password === 'zaur2007') {
        $_SESSION['admin_logged_in'] = true;
        header('Location: index.php');
        exit;
    } else {
        $error = true;
    }
}

// Əgər artıq giriş edibsə
if (isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true) {
    header('Location: index.php');
    exit;
}
?>
<!DOCTYPE html>
<html lang="az">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Giriş | Çiçəkxalı</title>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
    <style>
        <?php if ($error): ?>
        .login-card {
            animation: shake 0.5s;
        }
        <?php endif; ?>
        @keyframes shake {
            0%, 100% {transform: translateX(0);}
            25% {transform: translateX(-10px);}
            75% {transform: translateX(10px);}
        }
    </style>
</head>
<body>
    <div class="login-container">
        <div class="login-card">
            <div class="logo">
                <img src="../assets/images/image2.png" alt="Çiçəkxalı" class="logo-img">
            </div>
            <h2>Admin Girişi</h2>
            <form id="loginForm" method="POST" action="login.php">
                <div class="form-group">
                    <label>İstifadəçi Adı</label>
                    <input type="text" name="username" placeholder="cicekxali.az" required>
                </div>
                <div class="form-group">
                    <label>Şifrə</label>
                    <input type="password" name="password" placeholder="••••••••" required>
                </div>
                <?php if ($error): ?>
                <div id="errorMessage" style="color: #e31f26; font-size: 0.85rem; margin-bottom: 15px; font-weight: 600;">
                    İstifadəçi adı və ya şifrə yanlışdır!
                </div>
                <?php endif; ?>
                <button type="submit" class="login-btn">Giriş Et</button>
            </form>
        </div>
    </div>
</body>
</html>
