/**
 * Mehrsprachigkeit
 * ----------------
 * Die verfügbaren Sprachen werden NICHT im Code festgelegt, sondern aus den
 * Dateien in `src/content/ui/` gelesen. Jede Datei `xx.json` (z. B. `fr.json`)
 * ergibt automatisch eine neue Sprache unter `/xx/`.
 *
 * Fehlt in einer Sprachdatei ein Text, wird der Text der Standardsprache
 * verwendet – so bricht die Seite nie, auch wenn eine Übersetzung unvollständig ist.
 */
import settings from '../content/settings.json';

type UiTexts = Record<string, any> & { languageName: string; order?: number };

const files = import.meta.glob<UiTexts>('../content/ui/*.json', {
  eager: true,
  import: 'default',
});

const uiByLang: Record<string, UiTexts> = {};
for (const [path, data] of Object.entries(files)) {
  const code = path.split('/').pop()!.replace('.json', '');
  uiByLang[code] = data;
}

export const defaultLang: string = settings.defaultLanguage;

if (!uiByLang[defaultLang]) {
  throw new Error(
    `Standardsprache "${defaultLang}" aus settings.json hat keine Datei src/content/ui/${defaultLang}.json`,
  );
}

/** Alle Sprachcodes, sortiert nach dem Feld "order" in den Sprachdateien. */
export const languages: string[] = Object.keys(uiByLang).sort(
  (a, b) => (uiByLang[a].order ?? 99) - (uiByLang[b].order ?? 99) || a.localeCompare(b),
);

/** Anzeigename einer Sprache, z. B. "Deutsch". */
export function languageName(lang: string): string {
  return uiByLang[lang]?.languageName ?? lang;
}

function isObject(v: unknown): v is Record<string, any> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function merge(base: Record<string, any>, override: Record<string, any>): Record<string, any> {
  const out: Record<string, any> = { ...base };
  for (const [key, value] of Object.entries(override)) {
    out[key] = isObject(value) && isObject(base[key]) ? merge(base[key], value) : value;
  }
  return out;
}

/** Alle Oberflächentexte einer Sprache (fehlende Texte kommen aus der Standardsprache). */
export function useTranslations(lang: string): UiTexts {
  return merge(uiByLang[defaultLang], uiByLang[lang] ?? {}) as UiTexts;
}

/** Für getStaticPaths: erzeugt eine Seite pro Sprache. */
export function langPaths() {
  return languages.map((lang) => ({ params: { lang } }));
}

/** Liefert denselben Pfad in einer anderen Sprache: /de/contact/ → /pl/contact/ */
export function localizePath(pathname: string, targetLang: string): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length > 0 && languages.includes(parts[0])) parts.shift();
  return `/${[targetLang, ...parts].join('/')}/`;
}
