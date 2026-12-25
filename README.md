# nauka.harkonnen.eu

Statyczna strona z quizami i fiszkami na studia. Bez serwera i bazy danych.
Można ją otworzyć lokalnie (dwuklik w index.html) albo wrzucić na dowolny hosting / GitHub Pages.

## Dodanie przedmiotu
1. Skopiuj `data/bhp.js` jako `data/nowy.js`, zmień id, nazwę, działy i pytania.
2. Dopisz wpis w `data/przedmioty.js`.
3. Dopisz `<script src="data/nowy.js"></script>` w `index.html`.

Format pytania: `[nr działu, "pytanie", ["odp1","odp2",...], indeks poprawnej od 0, "wyjaśnienie"]`.
Pytania prawda/fałsz: odpowiedzi dokładnie `["PRAWDA","FAŁSZ"]` (nie są wtedy tasowane).

## GitHub Pages
Repo → Settings → Pages → Branch `main`, folder `/ (root)` → Save.
Plik `CNAME` ustawia domenę `nauka.harkonnen.eu`. W EuroDNS: rekord CNAME `nauka` → `harkonnen30mm.github.io`.

## Przedmioty z hasłem
Plik `data/<id>.js` może zawierać zaszyfrowane pytania (`window.NAUKA_LOCKED`) zamiast jawnych.
Strona prosi o hasło i odszyfrowuje je w przeglądarce (AES-GCM + PBKDF2). Bez hasła treść jest nieczytelna, nawet w publicznym repo.
Odszyfrowanie działa tylko przez https (albo lokalnie z pliku).

## Matematyka
Zakładka działa inaczej niż quizy: każdy temat ma ściągę i zadania rozwiązane krok po kroku.
- `matematyka.js`: wyświetlanie. `data/matematyka/spis.js`: lista tematów. `data/matematyka/z1.js` … `z7.js`: treść, wczytywana dopiero po wejściu w temat.
- We wszystkich tekstach `$…$` to wzór w linijce, a `$$…$$` wzór w osobnej linii (LaTeX).
- Wzory rysuje KaTeX (licencja MIT), leży lokalnie w `vendor/katex`, więc strona działa też bez internetu.
