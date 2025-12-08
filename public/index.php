<?php

require_once __DIR__ . '/../vendor/autoload.php';
require_once __DIR__ . '/../src/api_response_helper.php';

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Origin: http://localhost:8000");
header("Access-Control-Allow-Origin: http://127.0.0.1:5173");
header("Access-Control-Allow-Origin: http://127.0.0.1:8000");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Router
switch ($path) {
    case '/api/login':
        require __DIR__ . '/../src/login.php';
        break;
    case '/api/verify':
        require __DIR__ . '/../src/verify.php';
        break;
    case '/api/logout':
        require __DIR__ . '/../src/logout.php';
        break;
    case '/api/upload_avatar':
        require __DIR__ . '/../src/upload_avatar.php';
        break;
    case '/api/register':
        require __DIR__ . '/../src/register.php';
        break;
    case '/api/load_profile':
        require __DIR__ . '/../src/load_profile.php';
        break;
    case '/api/emailVerify':
        require __DIR__ . '/../src/emailVerify.php';
        break;
    default:
        send_error('not found endpoint',404);
        break;
}