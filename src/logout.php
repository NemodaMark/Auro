<?php

require_once __DIR__ . '/../vendor/autoload.php';
$config = require __DIR__ . '/config.php';
require_once __DIR__ . '/helpers.php';

use App\database;

$pdo = database::get();
// 1. Ha létezik refresh_token cookie
if (isset($_COOKIE['refresh_token'])) {

    $raw = $_COOKIE['refresh_token'];

    // Ha JSON-ben van (ahogy a rendszered használja)
    if (str_contains($raw, ':')) {

        $refreshPayload = json_decode($raw, true);

        if (is_array($refreshPayload) && isset($refreshPayload['jti'])) {

            $refresh_ID = $refreshPayload['jti'];
            $user_id = $refreshPayload['user_id'];

            // Töröljük az adatbázisból
            $stmt = $pdo->prepare("DELETE FROM refresh_token WHERE refresh_ID = :id");
            $stmt->execute(['id' => $refresh_ID]);
        }
    }
}
else
{
    $stmt = $pdo->prepare("DELETE FROM refresh_token WHERE expires_at < :time");
    $stmt->execute(['time' => time()]);
}

// 2. Cookie-k törlése
clear_refresh_cookie();
clear_access_token();

return true;
