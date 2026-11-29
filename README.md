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

## Wohnungen

Jede Wohnung besteht aus zwei Teilen:

1. **Gemeinsame Daten** (gleich in allen Sprachen): `src/content/apartments/<wohnung>.json`
   – Größe, Personen, Zimmer, Adresse, Koordinaten, Fotos, Ausstattung, Smoobu-Codes.
   Der Dateiname (z. B. `germany`) wird Teil der Adresse der Wohnung.
2. **Texte pro Sprache:** `src/content/apartment-texts/<sprache>/<wohnung>.md`
   – Name, Ort, Kurztext (Kopfbereich zwischen `---`) und darunter die ausführliche Beschreibung.
   Fehlt eine Sprache, werden die Texte der Standardsprache angezeigt.

**Fotos** liegen in `src/assets/photos/<wohnung>/` und werden beim Bauen automatisch verkleinert
und in moderne Formate umgewandelt. Die aktuellen Fotos sind Platzhalter.

**Ausstattung:** Erlaubt sind die Merkmale, die in `src/content/ui/de.json` unter `amenities` stehen.
Neues Merkmal = dort eine Zeile ergänzen (und die Übersetzung in den anderen Sprachdateien).

**Prüfung:** Das Schema in `src/content.config.ts` prüft beim Bauen alle Angaben. Ist etwas falsch
(z. B. Text statt Zahl, unbekannte Ausstattung, Foto fehlt), bricht `npm run build` mit einer Meldung ab,
die genau sagt, welche Datei und welches Feld betroffen ist.
