# Fatjani GmbH – Website mit CMS/Builder

Moderne Homepage für [fatjani-mc.ch](https://fatjani-mc.ch/) – **Inhalte ohne Code** über den Website-Builder bearbeiten.

## Ordner & Dateien

```
homepage/
├── index.html          ← Seiten-Shell (lädt Inhalt dynamisch)
├── styles.css          ← Design
├── data/
│   └── content.json    ← Alle Texte, Bilder, Links (CMS-Daten)
├── js/
│   ├── render.js       ← Baut die Seite aus content.json
│   └── main.js         ← Menü, Jahr im Footer
├── admin/
│   ├── index.html      ← Website Builder (Editor)
│   ├── admin.css
│   └── admin.js
└── README.md
```

## Website Builder (CMS)

1. Lokalen Server starten (wichtig – sonst lädt der Editor keine JSON-Datei):

```powershell
cd C:\Users\brebl\Projects\homepage
python -m http.server 8080
```

2. Im Browser öffnen: **http://localhost:8080/admin/**

3. Texte und Bild-URLs in den Abschnitten bearbeiten → **«Vorschau aktualisieren»**

4. Zufrieden → **«content.json herunterladen»**

5. Auf GitHub im Repo `data/content.json` ersetzen (Upload) – nach 1–2 Minuten ist GitHub Pages live.

| Aktion | Was passiert |
|--------|----------------|
| Vorschau aktualisieren | Speichert temporär im Browser, zeigt Live-Vorschau |
| Neu laden | Verwirft Browser-Entwurf, lädt wieder `data/content.json` |
| Herunterladen | Datei für Upload auf GitHub |

## Öffentliche Seite ansehen

- Lokal: http://localhost:8080  
- GitHub Pages: `https://blasko1987.github.io/fatjani-homepag/` (nach Upload von `index.html`, `styles.css`, `js/`, `data/`, `admin/`)

## Live schalten (GitHub ohne Git)

Diese Ordner/Dateien hochladen:

- `index.html`, `styles.css`
- `js/` (render.js, main.js)
- `data/content.json`
- optional `admin/` (Builder online nutzbar unter `…/admin/`)

GitHub → Settings → Pages → Branch `main`, Ordner **`/`**.

## Hinweis

Ältere **Blacho-Tex**-HTML-Dateien im gleichen Ordner gehören nicht zur Fatjani-Seite und können ignoriert werden.
