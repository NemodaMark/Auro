## Auro - Frontend part in React

Az Auro célja egy filmrajongók alkotta közösség formálása, ahol a felhasználók szabadon nyílváníthatnak véleményt az általuk értékelt darabokra.

## A weboldal az alábbi aloldalakat tartalmazza:
# - Filmek listája:
A felhasználó n film közül választhat ún. kártyakomponensek közül, majd az adott filmet kiválasztva hozzászólhat.
# - Regisztráció + Belépés:
A felhasználó létrehozhat saját fiókot, és amennyiben regisztrálta magát, be tud lépni abba.
# - Felhasználói fiók:
Sikeres regisztráció után a felhasználó láthatja a hozzászólásait és kedvenc filmjeit/sorozatait a saját fiókjában.
# - Megjegyzés:
Amennyiben a felhasználó még nem lépett be, a Regisztráció/Belépés navigációs szöveg jelenik meg. Ha már bejelentkezett és csinált fiókot, a profilképe 

## Funkciók
# - Globális (az egész oldalt átfedő) sötét/világos mód:
Világos mód: Világos: fehér (#FFFFFF), halványszürke (#EDEDED), arany szöveg (#FFD60A)

Sötét mód: mélyszürke (#1C1C1E), lila akcent (#BF5AF2), világosszürke szöveg (#E5E5E7)

Betűtípus: SF Pro / Inter / Helvetica Neue

# - Reszponzív design:
Mobilbarát megjelenítés, azaz nem csak széles képernyőn jelenik meg igényesen a weboldal.

# - Keresés
A felhasználó bejelentkezéstől függetlenül filmekre tud rákeresni, azonban hozzászólni és kedvencek közé/"dislike"-olni nem tudja.

# - Kedvelés / "dislike" gomb és hozzászólás:
- A regisztrált user kedvencei közé rakhatja a filmet, az automatikusan javítja az adott film értékelését, vagyis "like"-olja.
- Csak like: a felhasználó nem rakja kedvencei közé a filmet, de az adatlapon pozitív értékelést kap az adott film.
- Dislike: lehetőség van ún. "dislike"-olásra is, ami értelemszerűen rontja egy adott film értékelését.

## DevLog

# 2025-10-28
- Alap mappastruktúra létrehozása

# 2025-10-29
- Routing megírása az App.jsx fájlban
- Belépés + Regisztráció oldal kész

# 2025-10-30 - 2025-11-12
- NavBar komponens funkcionalitása és stílusbeállítása
- Világos/sötét mód állapotkezelés
- Home page elkezdése
- Filmkártya komponens UI elemek elkészítése és importálása a filmlista oldalon

# 2025-11-13
- Belépés + Regisztráció összecsatolva a backend-del (+felhasználónév adható)
- Filmlista szűrő beállítva genre alapján demo filmekkel tesztelve
- Ha be van jelentkezve a user, egy lenyíló ablakból tudja szerkeszteni a profilját és ki tud jelentkezni

# 2025-11-17
- /movies/:id oldal létrehozva, benne: rendező, kiadás éve, leírás

# 2025-11-18
- A film profilon belül reakció gombok és a kommentek frontend része megírva