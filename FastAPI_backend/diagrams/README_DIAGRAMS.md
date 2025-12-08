# FilmWebApp Class Diagramok

Ez a mappa PlantUML class diagramokat tartalmaz a FilmWebApp adatbázis modelljeihez.

## 📋 Fájlok

### 1. `class_diagram_full.puml`
**Teljes, részletes class diagram** - Minden attribútummal, kapcsolattal és megjegyzésekkel
- Színkódolt entitások (kék, zöld, sárga, rózsaszín)
- Összes mező és típus
- Minden kapcsolat részletesen
- Megjegyzések a fontos elemekhez

### 2. `class_diagram_simplified.puml`
**Egyszerűsített verzió** - Tisztább, átláthatóbb diagram
- Csak a fő attribútumok
- Egyszerűsített kapcsolatok
- Jobb áttekinthetőség

### 3. `class_diagram_by_module.puml`
**Moduláris diagram** - Funkcionális csoportosítás
- User Management (felhasználókezelés)
- Content Management (tartalom)
- Social Features (közösségi funkciók)
- Activity Tracking (aktivitás követés)

## 🎨 Hogyan generálj képet a diagramokból?

### Online eszközök (legegyszerűbb):

1. **PlantUML Online Server**
   - Menj a https://www.plantuml.com/plantuml/uml/ oldalra
   - Másold be a `.puml` fájl tartalmát
   - Kattints "Submit" gombra
   - Mentsd el PNG/SVG formátumban

2. **PlantText**
   - Látogass el: https://www.planttext.com/
   - Illeszd be a kódot
   - Exportáld a diagramot

### VS Code (ajánlott fejlesztőknek):

1. Telepítsd a "PlantUML" extension-t
2. Nyisd meg a `.puml` fájlt
3. Nyomj `Alt+D` vagy `Ctrl+Shift+P` → "PlantUML: Preview Current Diagram"
4. Exportálás: `Ctrl+Shift+P` → "PlantUML: Export Current Diagram"

### Command Line (Java szükséges):

```bash
# Telepítés
java -jar plantuml.jar diagram.puml

# PNG generálás
java -jar plantuml.jar -tpng class_diagram_full.puml

# SVG generálás (vektoros, jobb minőség)
java -jar plantuml.jar -tsvg class_diagram_full.puml
```

## 📦 PlantUML telepítése lokálisan

### Windows:
```powershell
# Chocolatey-vel
choco install plantuml

# Vagy töltsd le: http://plantuml.com/download
```

### Python package (alternatíva):
```bash
pip install plantuml
```

## 💡 Tippek Word dokumentumhoz

1. **Generálj SVG formátumot** - Jobb minőség, skálázható
2. **Nagy diagramoknál**: Használd a simplified verziót vagy moduláris diagramot
3. **Színek**: A teljes diagram színkódolt a jobb olvashatóságért
4. **Oldaltájolás**: Állítsd Word-ben fekvő (landscape) tájolásra a nagy diagramokhoz

## 🎯 Melyik diagramot használd?

| Diagram | Mikor használd |
|---------|----------------|
| **Full** | Teljes dokumentációhoz, műszaki specifikációhoz |
| **Simplified** | Prezentációkhoz, gyors áttekintéshez |
| **By Module** | Rendszerarchitektúra bemutatásához |

## 🔧 Diagram szerkesztése

A `.puml` fájlok egyszerű szöveges fájlok. Szerkesztheted:
- VS Code-ban
- Notepad++-ban
- Bármilyen szövegszerkesztőben

Módosítás után újra generáld a képet!

## 📊 Adatmodell összefoglalás

### Főbb entitások:
- **User**: Felhasználók (autentikáció, profil)
- **Role**: Szerepkörök (admin, user, stb.)
- **Movie**: Filmek
- **Comment**: Kommentek (nested támogatással)
- **Favorite**: Kedvenc filmek (many-to-many)
- **Message**: Üzenetek (user-to-user)
- **Friend**: Baráti kapcsolatok (self-referencing many-to-many)
- **Activity**: Aktivitás napló

### Kapcsolatok:
- User → Movie (1:N) - felhasználó által létrehozott filmek
- User → Comment (1:N) - felhasználói kommentek
- Movie → Comment (1:N) - film kommentjei
- User ↔ Movie (N:M) - kedvencek (Favorite táblán keresztül)
- User ↔ User (N:M) - barátok (Friend táblán keresztül)
- User → Message (1:N) - elküldött/fogadott üzenetek
- Comment → Comment (1:N) - nested replies