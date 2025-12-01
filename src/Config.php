<?php

use Dotenv\Dotenv;

require_once __DIR__ . '/../vendor/autoload.php';

$dotenv = Dotenv::createImmutable(__DIR__ . '/../');
$dotenv->load();

return [
    'SECRET_KEY' => $_ENV['JWT_SECRET'],
    'ACCESS_TOKEN_EXPIRE' => (int)$_ENV['ACCESS_TOKEN_EXPIRE'],  // 15 perc
    'REFRESH_TOKEN_EXPIRE' => (int)$_ENV['REFRESH_TOKEN_EXPIRE'], // 7 nap
];