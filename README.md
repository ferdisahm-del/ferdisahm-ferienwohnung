# Ferienwohnungen – Website

Gemeinsame Website für zwei Ferienwohnungen (Deutschland & Polen), gebaut mit [Astro](https://astro.build).

## Lokal starten

Einmalig die Abhängigkeiten installieren:

```bash
npm install
```

Entwicklungs-Server starten (die Seite aktualisiert sich bei jeder Änderung automatisch):

```bash
npm run dev
```

Dann im Browser <http://localhost:4321> öffnen. Beenden mit `Strg + C`.

## Weitere Befehle

| Befehl            | Was er macht                                         |
| ----------------- | ---------------------------------------------------- |
| `npm run build`   | Baut die fertige Website in den Ordner `dist/`       |
| `npm run preview` | Zeigt die gebaute Version aus `dist/` lokal an       |

## Aufbau (wird schrittweise ergänzt)

- `src/pages/` – Seiten der Website
- `public/` – Dateien, die unverändert ausgeliefert werden (z. B. Favicon)
- `src/content/` – alle Inhalte (getrennt vom Code)
  - `settings.json` – allgemeine Einstellungen, z. B. die Standardsprache
  - `ui/<sprache>.json` – Oberflächentexte pro Sprache (Menü, Buttons …)
- `src/i18n/` – Logik für die Mehrsprachigkeit
- `src/layouts/` – Grundlayout aller Seiten
- `src/components/` – wiederverwendbare Bausteine (Kopfzeile, Fußzeile, Sprachumschalter …)
- `src/styles/global.css` – Grundgestaltung; Farben, Schriften und Abstände stehen ganz oben als Variablen

## Sprachen

Jede Datei in `src/content/ui/` ist eine Sprache. Die Seite erscheint automatisch unter `/<code>/`
(z. B. `/de/`, `/pl/`, `/en/`).

**Neue Sprache hinzufügen (z. B. Französisch):** `src/content/ui/en.json` kopieren, als `fr.json`
speichern, `languageName` auf `"Français"` und `order` auf `4` setzen und die Texte übersetzen.
Fehlende Texte werden automatisch aus der Standardsprache übernommen. Am Code muss nichts geändert werden.

Die Adresse `/` leitet auf die Standardsprache weiter (`public/_redirects` für Cloudflare).
