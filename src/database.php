<?php
namespace App;

use PDO;
use Dotenv\Dotenv;

class database
{
    private static ?PDO $pdo = null;

    public static function get(): PDO
    {
        if (self::$pdo) {
            return self::$pdo;
        }

        $dotenv = Dotenv::createImmutable(__DIR__ . '/..');
        $dotenv->load();

        $host = $_ENV['DB_HOST'];
        $db   = $_ENV['DB_NAME'];
        $user = $_ENV['DB_USER'];
        $pass = $_ENV['DB_PASS'];

        $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        ]);

        self::$pdo = $pdo;
        return self::$pdo;
    }
}