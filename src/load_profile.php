<?php
use App\database;
require_once __DIR__ . '/../vendor/autoload.php';
require_once __DIR__ . '/verify_logic.php';
require_once __DIR__ . '/api_response_helper.php';
header("Content-Type: application/json");

$pdo = database::get();

$response = validateAccessToken();

$data = $response['data'];
$user_id = $data['user_id'];

$stmt = $pdo->prepare("SELECT avatar_url,usernam,email,bio,created_at FROM users WHERE user_id = :user_id");
$stmt->execute(['user_id' => $user_id]);
$user_profiled_data = $stmt->fetch(PDO::FETCH_ASSOC);

if (empty($user_profiled_data))
{
    send_error('A betöltés sikertelen',501);
}

$uploadDir = "../public/static/avatars/";
$fullPath = $uploadDir . $user_profiled_data['avatar_url'];
$username = $user_profiled_data['username'];
$email = $user_profiled_data['email'];
$bio = $user_profiled_data['bio'];
$created_at = $user_profiled_data['created_at'];

send_success([
    'user' => [
        'avatar' => $fullPath,
        'username' => $username,
        'email' => $email,
        'bio' => $bio,
        'created_at' => $created_at
    ]
]);