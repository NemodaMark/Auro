<?php

use App\database;

require_once "database.php";

$pdo = Database::get();
$token = $_GET['token'];

$stmt = $pdo->prepare("SELECT user_id FROM account_validate WHERE verify_token = ?");
$stmt->execute([$token]);

if ($stmt->rowCount() === 0) {
    die("Érvénytelen vagy lejárt token!");
}

$user = $stmt->fetch(PDO::FETCH_ASSOC);

$stmt = $pdo->prepare("UPDATE account_validate SET is_verified = 1, verify_token = NULL WHERE user_id = ?");
$stmt->execute([$user['user_id']]);
send_success([
        'data' => [
            'success' => "Email megerősítve! Most már beléphetsz.",
        ]
    ]
);

