<?php
use App\database;
require_once "database.php";
require_once __DIR__ . '/api_response_helper.php';

$pdo = Database::get();
$body = json_decode(file_get_contents("php://input"), true);

$email = $body['email'];
$password = $body['password'];
$username = $body['username'];

$stmt = $pdo->prepare("SELECT user_id FROM users WHERE email = ?");
$stmt->execute([$email]);
$user_id = $stmt->fetch(PDO::FETCH_ASSOC);
if ($stmt->rowCount() > 0) {
    send_error('Ezzel az emailel már létezik felhasználó',401);
}

$hashedPassword = password_hash($password, PASSWORD_BCRYPT);

$token = bin2hex(random_bytes(32));

$verifyLink = "http://localhost:8081/api/emailVerify.php?token=" . $token;

$subject = "Email megerősítés";
$message = "Kérlek erősítsd meg az email címed: " . $verifyLink;
$headers = "From: noreply@localhost";

try {
    mail($email, $subject, $message, $headers);
}
catch (Exception $e)
{
    send_error($e->getMessage(), 500);
}
$stmt = $pdo->prepare("INSERT INTO users (email, password_hash, username, role_id, created_at, avatar_url) VALUES (?, ?, ?, ?, ?,?)");
$stmt->execute([$email, $hashedPassword, $username,1,date("Y-m-d H:i:s", time()),"base.jpg"]);

$stmt = $pdo->prepare("SELECT user_id FROM users WHERE email = ?");
$stmt->execute([$email]);
$user_id = $stmt->fetch(PDO::FETCH_ASSOC);

$stmt = $pdo->prepare("INSERT INTO account_validate (user_id, verify_token) VALUES (?,?)");
$stmt->execute([$user_id['user_id'], $token]);

send_success([
    'data' => [
        'success' => "Regisztráció sikeres! Kérlek ellenőrizd az emailed.",
    ]
]
);

