# Fatjani GmbH – Website

Moderne Homepage für [fatjani-mc.ch](https://fatjani-mc.ch/)

## Ordner & Dateien

```
C:\Users\brebl\Projects\homepage\
├── index.html      ← Struktur & Inhalt (HTML)
├── styles.css      ← Design & Layout (CSS)
├── js\
│   └── main.js     ← Menü mobil, Jahr im Footer (JavaScript)
└── README.md       ← Diese Anleitung
```

## Lokal ansehen

```powershell
cd C:\Users\brebl\Projects\homepage
python -m http.server 8080
```

Browser: http://localhost:8080

Oder `index.html` direkt öffnen (Internet für Bilder nötig).

## Live schalten

Diese 3 Dinge auf den Webserver hochladen:

1. `index.html`
2. `styles.css`
3. Ordner `js/` mit `main.js`

Alle Dateien im **gleichen Ordner** lassen – sonst findet die Seite CSS/JS nicht.

## Hinweis

Im Ordner können noch alte **Blacho-Tex**-Dateien liegen (`blachen.html`, `kategorie.html`, …). Die gehören **nicht** zur Fatjani-Seite und können ignoriert oder gelöscht werden.
