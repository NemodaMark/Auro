<?php

require_once __DIR__ . '/../vendor/autoload.php';
$config = require __DIR__ . '/config.php';
require_once __DIR__ . '/helpers.php';

use App\database;
use Firebase\JWT\JWT;

$pdo = database::get();

$response = [
    'success' => false,
    'error'   => null,
    'data'    => null
];

if (!isset($_COOKIE['refresh_token']))
{
    $response['error'] = "refresh token cookie NULL";
    return $response;
}
$inputRefreshToken = $_COOKIE['refresh_token'];

$payload = json_decode($inputRefreshToken,true);
$stmt = $pdo->prepare("SELECT * FROM refresh_token WHERE refresh_ID = ?");
$stmt->execute([$payload['jti']]);
$tokenData = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$tokenData) {
    $response['error'] = "Invalid refresh token";
    return $response;
}

if ($tokenData['revoked'] == 1) {
    $response['error'] = "Refresh token revoked";
    return $response;
}

// Ha lejárt
if (strtotime($tokenData['expires_at']) < time()) {
    $response['error'] = "Refresh token expired";
    return $response;
}
$user_id = $tokenData['user_id'];

$stmt = $pdo->prepare("SELECT avatar_url FROM users WHERE user_id = ?");
$stmt->execute([$user_id]);
$user_avatar = $stmt->fetch(PDO::FETCH_ASSOC);

$newAccessPayload = [
    'user_id' => $user_id,
    'avatar' => $user_avatar,
    'iat' => time(),
    'exp' => time() + $config['ACCESS_TOKEN_EXPIRE'],
    'jti' => bin2hex(random_bytes(16))
];

$newAccessToken = JWT::encode($newAccessPayload, $config['SECRET_KEY'], 'HS256');
set_access_token($newAccessToken);

$newRefreshToken = bin2hex(random_bytes(32));
$refreshExpiresAt = date("Y-m-d H:i:s", time() + $config['REFRESH_TOKEN_EXPIRE']);
$newRefreshPayload = [
    'iat' => time(),
    'exp' => time() + $config['ACCESS_TOKEN_EXPIRE'],
    'jti' => $newRefreshToken,
    'user_id' => $user_id,
];

$pdo->prepare("DELETE FROM refresh_token WHERE refresh_ID = ?")
    ->execute([$payload['jti']]);

set_refresh_cookie($newRefreshPayload, time() + $config['REFRESH_TOKEN_EXPIRE']);
$stmt = $pdo->prepare("
    INSERT INTO refresh_token (refresh_ID, user_id, expires_at, revoked)
    VALUES (?, ?, ?, 0)
");
$stmt->execute([$newRefreshToken, $user_id, $refreshExpiresAt]);

$response['success'] = true;
$response['data'] = [
    'access_token' => $newAccessToken,
    'refresh_token' => $newRefreshToken,
    'user_id' => $user_id
];

return $response;