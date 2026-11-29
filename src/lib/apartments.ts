/**
 * Verbindet die gemeinsamen Wohnungsdaten mit den Texten einer Sprache.
 * Fehlen Texte in einer Sprache, werden die der Standardsprache verwendet.
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { defaultLang } from '../i18n';

export type Apartment = CollectionEntry<'apartments'>['data'] & {
  slug: string;
  text: CollectionEntry<'apartmentTexts'>;
};

async function textFor(slug: string, lang: string) {
  const text =
    (await getEntry('apartmentTexts', `${lang}/${slug}`)) ??
    (await getEntry('apartmentTexts', `${defaultLang}/${slug}`));
  if (!text) {
    throw new Error(
      `Für die Wohnung "${slug}" fehlt der Text: src/content/apartment-texts/${defaultLang}/${slug}.md`,
    );
  }
  return text;
}

/** Alle Wohnungen in einer Sprache, sortiert nach "order". */
export async function getApartments(lang: string): Promise<Apartment[]> {
  const entries = await getCollection('apartments');
  const list = await Promise.all(
    entries.map(async (entry) => ({ ...entry.data, slug: entry.id, text: await textFor(entry.id, lang) })),
  );
  return list.sort((a, b) => a.order - b.order);
}

/** Eine einzelne Wohnung in einer Sprache. */
export async function getApartment(slug: string, lang: string): Promise<Apartment | undefined> {
  const entry = await getEntry('apartments', slug);
  if (!entry) return undefined;
  return { ...entry.data, slug: entry.id, text: await textFor(entry.id, lang) };
}

/** Ersetzt Platzhalter wie {n} in Übersetzungstexten. */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? `{${key}}`));
}
