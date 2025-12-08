# Films PHP API

PHP alapú REST API JWT autentikációval, email verifikációval és profil kezeléssel.

## Követelmények

### Szoftverek
- **PHP**: >= 7.4 (ajánlott: 8.0+)
- **Composer**: PHP függőségkezelő
- **MySQL**: >= 5.7 vagy MariaDB >= 10.2
- **Webszerver**: Apache vagy Nginx
  - Apache esetén: `mod_rewrite` engedélyezve
  - `.htaccess` támogatás szükséges

### PHP Kiterjesztések
- `pdo_mysql` - adatbázis kapcsolathoz
- `mbstring` - string műveletek
- `json` - JSON feldolgozás
- `fileinfo` - fájl feltöltéshez
- `openssl` - JWT token kezeléshez

## Telepítés

### 1. Projekt klónozása
```bash
git clone <repository-url>
cd Films_PHP_API
```

### 2. Composer függőségek telepítése
```bash
composer install
```

Ez telepíti a következő csomagokat:
- `firebase/php-jwt` - JWT token kezelés
- `phpmailer/phpmailer` - Email küldés
- `vlucas/phpdotenv` - Környezeti változók kezelése

### 3. Adatbázis beállítása

Hozz létre egy MySQL adatbázist és a szükséges táblákat:

```sql
CREATE DATABASE films_api CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE films_api;

-- Felhasználók tábla (példa struktúra)
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    avatar VARCHAR(255) DEFAULT NULL,
    email_verified TINYINT(1) DEFAULT 0,
    verification_token VARCHAR(255) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Session/Token tábla (ha szükséges)
CREATE TABLE refresh_tokens (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    token VARCHAR(512) NOT NULL,
    expires_at DATETIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### 4. Környezeti változók beállítása

Hozz létre egy `.env` fájlt a projekt gyökerében (használd a `.env.example` sablont, ha van):

```env
# Adatbázis konfiguráció
DB_HOST=localhost
DB_NAME=films_api
DB_USER=root
DB_PASS=your_password

# JWT konfiguráció
JWT_SECRET=your_super_secret_key_here_change_this_in_production
ACCESS_TOKEN_EXPIRE=900         # 15 perc (másodpercben)
REFRESH_TOKEN_EXPIRE=604800     # 7 nap (másodpercben)

# Email konfiguráció (SMTP)
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=your_email@gmail.com
MAIL_FROM_NAME="Films API"
```

**Fontos**: 
- Változtasd meg a `JWT_SECRET` értékét egy erős, véletlenszerű stringre!
- Gmail használata esetén [App Password](https://support.google.com/accounts/answer/185833) szükséges
- Ne commitold a `.env` fájlt a verziókezelőbe!

### 5. Könyvtár jogosultságok

Az avatar képek feltöltéséhez írási jogosultság szükséges:

```bash
# Linux/Mac
chmod -R 755 public/static/avatars

# Windows - nincs teendő, de győződj meg róla, hogy a webszerver tud írni
```

### 6. Webszerver konfiguráció

#### Apache (.htaccess)

Hozz létre egy `.htaccess` fájlt a `public/` könyvtárban:

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.php [L]

# UTF-8 encoding
AddDefaultCharset UTF-8
```

A projekt gyökérkönyvtárban is szükséges egy `.htaccess`:

```apache
RewriteEngine On
RewriteRule ^(.*)$ public/$1 [L]
```

**Virtual Host konfiguráció példa:**

```apache
<VirtualHost *:80>
    ServerName films-api.local
    DocumentRoot "C:/Users/Bence/PhpstormProjects/Films_PHP_API/public"
    
    <Directory "C:/Users/Bence/PhpstormProjects/Films_PHP_API/public">
        Options Indexes FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>
    
    ErrorLog "logs/films-api-error.log"
    CustomLog "logs/films-api-access.log" common
</VirtualHost>
```

#### Nginx

```nginx
server {
    listen 80;
    server_name films-api.local;
    root /path/to/Films_PHP_API/public;
    
    index index.php;
    
    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }
    
    location ~ \.php$ {
        fastcgi_pass 127.0.0.1:9000;
        fastcgi_index index.php;
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
        include fastcgi_params;
    }
    
    location ~ /\.env {
        deny all;
    }
}
```

## Futtatás

### Fejlesztői környezet (PHP beépített szerver)

```bash
cd public
php -S localhost:8000
```

Az API elérhető lesz a `http://localhost:8000` címen.

### Produkciós környezet

Használj Apache vagy Nginx webszervert az előző konfigurációk szerint.

## API Végpontok

### Autentikáció

- `POST /api/register` - Új felhasználó regisztráció
- `POST /api/login` - Bejelentkezés (JWT token generálás)
- `POST /api/logout` - Kijelentkezés
- `GET /api/verify` - Token ellenőrzés
- `POST /api/emailVerify` - Email cím megerősítése

### Felhasználói profil

- `GET /api/load_profile` - Profil betöltése
- `POST /api/upload_avatar` - Profilkép feltöltése

### CORS beállítások

Az API alapértelmezetten az alábbi eredetekről fogad kéréseket:
- `http://localhost:5173` (Vite/React dev szerver)
- `http://localhost:8000` (PHP dev szerver)

Módosítsd az `public/index.php` fájlban a `Access-Control-Allow-Origin` fejlécet, ha más eredetű kliensről szeretnél csatlakozni.

## Biztonsági ajánlások

1. **JWT Secret**: Használj erős, legalább 32 karakter hosszú véletlenszerű kulcsot
2. **HTTPS**: Produkciós környezetben mindig használj HTTPS-t
3. **Környezeti változók**: Soha ne commitold a `.env` fájlt
4. **SQL Injection**: Az API PDO prepared statements-et használ
5. **Jelszavak**: Jelszavak `password_hash()` függvénnyel kerülnek tárolásra
6. **Fájl feltöltés**: Validáld a feltöltött fájlok típusát és méretét

## Fejlesztés

### Projekt struktúra

```
Films_PHP_API/
├── public/             # Publikus fájlok (webszerver gyökér)
│   ├── index.php      # API router
│   └── static/        # Statikus fájlok (képek, stb.)
├── src/               # API logika
│   ├── Config.php     # Konfiguráció
│   ├── database.php   # Adatbázis kapcsolat
│   ├── login.php      # Bejelentkezés
│   ├── register.php   # Regisztráció
│   └── ...
├── vendor/            # Composer függőségek
├── .env              # Környezeti változók (NEM verziókezelve!)
└── composer.json     # PHP függőségek
```

### Új végpont hozzáadása

1. Hozz létre egy új PHP fájlt az `src/` könyvtárban
2. Add hozzá a route-ot a `public/index.php` fájlhoz
3. Implementáld az üzleti logikát
4. Használd az `api_response_helper.php` függvényeket a válaszokhoz

## Hibaelhárítás

### Composer hibák
```bash
composer clear-cache
composer install --no-cache
```

### Adatbázis kapcsolódási hiba
- Ellenőrizd a `.env` fájlban az adatbázis hozzáférési adatokat
- Győződj meg róla, hogy a MySQL szerver fut
- Ellenőrizd, hogy létezik-e az adatbázis

### JWT hibák
- Ellenőrizd a `JWT_SECRET` beállítást
- Ellenőrizd, hogy az `openssl` kiterjesztés engedélyezve van-e

### Fájl feltöltési hibák
- Ellenőrizd a könyvtár jogosultságokat
- Nézd meg a `php.ini` `upload_max_filesize` és `post_max_size` beállításokat
