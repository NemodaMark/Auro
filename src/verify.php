<?php
require_once __DIR__ . '/verify_logic.php';
require_once __DIR__ . '/api_response_helper.php';
$response = validateAccessToken();
header("Content-Type: application/json");

if (!$response['success']) {
    send_error('Sikertelen hitelesítés',401);
    require __DIR__ . '/logout.php';
    exit;
}

send_success([
    'data' => [
        'access_token' => $response['data']['access_token'],
        'refresh_token' => $response['data']['refresh_token'],
        'user_id' => $response['data']['user_id']
    ]
]);