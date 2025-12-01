<?php
use App\database;
require_once __DIR__ . '/../vendor/autoload.php';
require_once __DIR__ . '/verify_logic.php';
require_once __DIR__ . '/api_response_helper.php';
header("Content-Type: application/json");

$pdo = database::get();

$response = validateAccessToken();

if (!$response['success']) {
    send_error('Sikertelen hitelesítés',401);
    require __DIR__ . '/logout.php';
    exit;
}
$data = $response['data'];
$user_id = $data['user_id'];

// Ellenőrzés: jött-e fájl?
if (!isset($_FILES["avatar"]))
{
    send_error('Nem töltöttél fel fájlt!');
    exit;
}

$file = $_FILES["avatar"];

// Validálás
if ($file["error"] !== UPLOAD_ERR_OK)
{
    send_error('Feltöltés sikertelen! Biztosan jó képet töltöttél fel?');
    exit;
}

$allowedTypes = ["image/jpeg", "image/png", "image/webp"];
if (!in_array($file["type"], $allowedTypes)) {
    send_error('Nem megfelelő a fájl típusa!');
    exit;
}

// 5 MB méretlimit
if ($file["size"] > 5 * 1024 * 1024) {
    send_error('A feltöltendő fájl mérete meghaladja az 5MB-t');
    exit;
}

// Fájlkiterjesztés meghatározása
$ext = pathinfo($file["name"], PATHINFO_EXTENSION);
$ext = strtolower($ext);

// Új fájlnév generálása a user_id alapján
$newFileName = "avatar_" . $user_id . "_" . time() . "." . $ext;

// Mentési útvonal
$uploadDir = "../public/static/avatars/";
$fullPath = $uploadDir . $newFileName;

// Régi avatar törlése
$stmt = $pdo->prepare("SELECT avatar_url FROM users WHERE user_id = ?");
$stmt->execute([$user_id]);
$oldPic = $stmt->fetchColumn();

if ($oldPic && file_exists($uploadDir . $oldPic)) {
    unlink($uploadDir . $oldPic);
}

// Új kép mentése
if (!move_uploaded_file($file["tmp_name"], $fullPath)) {
    send_error('Nem tudtuk feltölteni a fájlt kérlek próbáld újra',500);
    exit;
}

// DB frissítése
$stmt = $pdo->prepare("UPDATE users SET avatar_url = ? WHERE user_id = ?");
$stmt->execute([$newFileName, $user_id]);

$publicUrl = "http://localhost:8081/static/avatars/" . $newFileName;

send_success([
    'user' =>[
        'avatar' => $publicUrl,
        'message' => 'Sikeres profilkép feltöltés!'
    ]
]);
