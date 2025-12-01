<?php
require_once __DIR__ . '/../vendor/autoload.php';
$config = require __DIR__ . '/config.php';
require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/api_response_helper.php';

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

function validateAccessToken(): array {
    global $config;

    if (!isset($_COOKIE['access_token'])) {
        return ['success' => false, 'error' => 'nincs access token'];
    }

    $accessToken = $_COOKIE['access_token'];
    $refreshToken = $_COOKIE['refresh_token'] ?? null;

    try {
        $payload = JWT::decode($accessToken, new Key($config['SECRET_KEY'], 'HS256'));
        $payload = json_decode(json_encode($payload), true);
        $decoded = json_decode($refreshToken, true);
        $refreshTokenJti = $decoded['jti'] ?? null;
        return [
            'success' => true,
            'data' => [
                'access_token' => $accessToken,
                'refresh_token' => $refreshTokenJti,
                'user_id' => $payload['user_id'] ?? null
            ]
        ];
    } catch (Exception $e) {
        if (str_contains($e->getMessage(), 'Expired')) {
            $result = require __DIR__ . '/refresh.php';
            if (!$result['success']) {
                return ['success' => false, 'error' => $result['error']];
            }
            return ['success' => true, 'data' => $result['data']];
        }
        return ['success' => false, 'error' => 'invalid token'];
    }
}
