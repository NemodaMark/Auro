# FilmWebApp - FastAPI Backend

Ez egy FastAPI-alapú backend alkalmazás egy film közösségi platform számára. Az alkalmazás filmek menedzselését, kommentelést, kedvencek kezelését, üzenetküldést és baráti kapcsolatokat támogat.

## 🚀 Funkciók

- **Filmek kezelése**: Filmek létrehozása, megtekintése, listázása
- **Kommentek**: Felhasználói kommentek filmekhez
- **Kedvencek**: Kedvenc filmek kezelése
- **Üzenetek**: Valós idejű üzenetküldés WebSocket-tel
- **Barátok**: Barátkérések küldése és elfogadása
- **Fájlfeltöltés**: Film poszterek feltöltése és tárolása
- **Autentikáció**: PHP backend-del történő token alapú autentikáció

## 📋 Előfeltételek

- Python 3.9 vagy újabb
- MySQL adatbázis szerver
- PHP backend (autentikációhoz, port: 8081)

## 🔧 Telepítés

### 1. Klónozd a repository-t

```bash
git clone <repository-url>
cd FilmWebApp/FastAPI_backend
```

### 2. Hozz létre virtuális környezetet

```bash
python -m venv venv
```

### 3. Aktiváld a virtuális környezetet

**Windows (PowerShell):**
```powershell
.\venv\Scripts\Activate.ps1
```

**Windows (Command Prompt):**
```cmd
venv\Scripts\activate.bat
```

**Linux/Mac:**
```bash
source venv/bin/activate
```

### 4. Telepítsd a függőségeket

```bash
pip install -r requirements.txt
```

### 5. Adatbázis konfiguráció

Hozd létre a MySQL adatbázist:

```sql
CREATE DATABASE cinehub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Módosítsd az adatbázis kapcsolatot a `database/DatabaseCreate.py` fájlban, ha szükséges:

```python
engine = create_async_engine("mysql+asyncmy://root:@localhost:3306/cinehub", echo=True)
```

### 6. Futtasd az adatbázis migrációkat

```bash
alembic upgrade head
```

### 7. Hozd létre a static/posters mappát

```bash
mkdir -p static/posters
```

## 🏃‍♂️ Futtatás fejlesztői környezetben

### Alapértelmezett indítás

```bash
uvicorn main:app --reload
```

Az alkalmazás elérhető lesz a `http://localhost:8000` címen.

### Egyéni port megadása

```bash
uvicorn main:app --reload --port 8001
```

### Host és port megadása

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### API dokumentáció elérése

A FastAPI automatikusan generál dokumentációt:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 📁 Projekt struktúra

```
FastAPI_backend/
├── main.py                 # Főalkalmazás, routerek regisztrálása
├── auth.py                 # PHP token ellenőrzés
├── requirements.txt        # Python függőségek
├── alembic.ini            # Alembic migráció konfig
├── alembic/               # Adatbázis migrációk
│   └── versions/          # Migráció verziók
├── database/              # Adatbázis kapcsolat
│   └── DatabaseCreate.py  # Async SQLAlchemy engine
├── models/                # SQLAlchemy modellek
│   ├── User.py
│   ├── Movie.py
│   ├── Comment.py
│   ├── Favorite.py
│   ├── Friend.py
│   ├── Message.py
│   └── ...
├── routers/               # API endpoint routerek
│   ├── movies.py
│   ├── comments.py
│   ├── favorites.py
│   ├── messages.py
│   └── friends.py
├── schemas/               # Pydantic sémák (validáció)
│   ├── Movie.py
│   ├── Comment.py
│   └── ...
├── services/              # Üzleti logika
│   ├── movies_services.py
│   ├── comments_services.py
│   └── ...
└── static/                # Statikus fájlok
    └── posters/           # Film poszterek
```

## 🔌 API Végpontok

### Filmek
- `GET /movies/` - Összes film listázása
- `GET /movies/{movie_id}` - Egy film lekérése
- `POST /movies/` - Új film létrehozása (form-data, poster feltöltéssel)

### Kommentek
- `GET /comments/{movie_id}` - Film kommentjei
- `POST /comments/` - Új komment létrehozása

### Kedvencek
- `GET /favorites/` - Felhasználó kedvencei
- `POST /favorites/{movie_id}` - Film hozzáadása a kedvencekhez
- `DELETE /favorites/{movie_id}` - Film törlése a kedvencekből

### Üzenetek
- `WebSocket /messages/ws/{user_id}` - WebSocket kapcsolat üzenetekhez
- `GET /messages/{friend_id}` - Üzenetek betöltése egy baráttal
- `POST /messages/` - Üzenet küldése

### Barátok
- `GET /friends/` - Barátok listája
- `GET /friends/pending` - Függőben lévő barátkérések
- `POST /friends/request` - Barátkérés küldése
- `POST /friends/accept` - Barátkérés elfogadása

## ⚙️ Konfiguráció

### CORS beállítások

A `main.py` fájlban módosíthatod az engedélyezett originokat:

```python
origins = [
    "http://localhost:3000",   # React / Vue / Angular
    "http://localhost:5173",   # Vite
    "http://127.0.0.1:3000",
    "http://127.0.0.1:5173",
]
```

### PHP Backend kapcsolat

Az `auth.py` fájlban állítsd be a PHP backend URL-jét:

```python
PHP_VERIFY_URL = "http://localhost:8081/api/verify"
```

## 🛠️ Hasznos parancsok

### Új migráció létrehozása

```bash
alembic revision --autogenerate -m "leírás"
```

### Migráció futtatása

```bash
alembic upgrade head
```

### Migráció visszavonása

```bash
alembic downgrade -1
```

### Python környezet ellenőrzése

```bash
pip list
```

### Függőségek exportálása

```bash
pip freeze > requirements.txt
```

## 🐛 Hibakeresés

### Adatbázis kapcsolódási problémák

Ellenőrizd, hogy:
- MySQL szerver fut-e
- Az adatbázis létezik-e
- A kapcsolati adatok helyesek-e (user, password, host, port)

### Port foglalt hiba

Ha a 8000-es port foglalt, használj másik portot:

```bash
uvicorn main:app --reload --port 8001
```

### Import hibák

Győződj meg róla, hogy a virtuális környezet aktív és minden függőség telepítve van:

```bash
pip install -r requirements.txt
```

## 📝 Megjegyzések

- Az alkalmazás MySQL adatbázist használ async módon (asyncmy driver)
- A fájlfeltöltés a `static/posters/` mappába menti a képeket
- WebSocket támogatás valós idejű üzenetekhez
- PHP backend-del közös autentikáció token alapon