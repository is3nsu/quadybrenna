# Wypożyczalnia Quadów Brenna

Statyczna strona wizytówka: HTML + Tailwind CSS + moduły JS (bez frameworka).

## Struktura

- `index.html` – cała strona
- `src/input.css` – źródło stylów Tailwind (wynik: `styles.css`, commitowany)
- `src/js/` – moduły JS (`main.js` jest punktem wejścia)
- `data/fleet.json`, `data/reviews.json` – dane floty i opinii ładowane przez `fetch`
- `img/` – zdjęcia w formacie WebP

## Praca lokalnie

```bash
npm ci
npm run build:css   # po każdej zmianie klas w HTML/JS
npx serve .         # lub: python3 -m http.server
```

Stronę trzeba otwierać przez serwer HTTP – przy `file://` przeglądarka blokuje `fetch` plików JSON, więc flota i opinie się nie załadują.
