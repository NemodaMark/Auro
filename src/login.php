<?php
require_once __DIR__ . '/../vendor/autoload.php';
$config = require __DIR__ . '/config.php';
require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/api_response_helper.php';

use Firebase\JWT\JWT;

use App\database;

$pdo = database::get();

$body = json_decode(file_get_contents('php://input'), true);
$email = $body['email'] ?? '';
$password = $body['password'] ?? '';

$stmt = $pdo->prepare("SELECT user_id, password_hash,avatar_url FROM users WHERE email = :email");
$stmt->execute(['email' => $email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user || !password_verify($password, $user['password_hash'])) {
    send_error('Hibás felhasználónév vagy jelszó',401);
    exit;
}

$user_id = $user['user_id'];
$stmt = $pdo->prepare("SELECT is_verified FROM account_validate WHERE user_id = ?");
$stmt->execute([$user_id]);
$validUser = $stmt->fetch(PDO::FETCH_ASSOC);
if ((int)$validUser['is_verified'] === 0) {
    send_error('Kérlek erősítsd meg e-mail címed ,hogy betudj jelentkezni',401);
    exit;
}

$user_avatar = $user['avatar_url'];

// ACCESS TOKEN
$accessPayload = [
    'user_id' => $user_id,
    'avatar' => $user_avatar,
    'iat' => time(),
    'exp' => time() + $config['ACCESS_TOKEN_EXPIRE'],
    'jti' => bin2hex(random_bytes(16))
];
$accessToken = JWT::encode($accessPayload, $config['SECRET_KEY'], 'HS256');

set_access_token($accessToken);

// REFRESH TOKEN ROTATION
$expiresAt = date("Y-m-d H:i:s", time() + $config['REFRESH_TOKEN_EXPIRE']);
$refresh_id = bin2hex(random_bytes(32));

$stmt = $pdo->prepare("
    INSERT INTO refresh_token (user_id, refresh_ID, revoked, expires_at)
    VALUES (:uid, :refresh, :revoked, :exp)
");

$stmt->execute([
    'uid' => $user_id,
    'refresh' => $refresh_id,
    'revoked' => 0,
    'exp' => $expiresAt
]);

$refreshPayload = [
    'iat' => time(),
    'exp' => time() + $config['REFRESH_TOKEN_EXPIRE'],
    'jti' => $refresh_id,
    'user_id' => $user_id,
];
set_refresh_cookie($refreshPayload, time() + $config['REFRESH_TOKEN_EXPIRE']);

send_success(['message' => "Sikeresen bejelentkezes!"]);
exit;