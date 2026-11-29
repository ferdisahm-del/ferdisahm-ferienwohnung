/**
 * Inhalts-Schema
 * --------------
 * Hier steht, welche Angaben eine Wohnung haben muss und in welchem Format.
 * Wenn beim Bearbeiten etwas nicht passt (z. B. Text statt Zahl), bricht der Build
 * mit einer verständlichen Meldung ab – so geht nie eine kaputte Seite online.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import settings from './content/settings.json';

// Erlaubte Ausstattungs-Merkmale = alle Einträge unter "amenities" in der Sprachdatei der Standardsprache.
// Neues Merkmal hinzufügen: dort (und in den anderen Sprachdateien) eine Zeile ergänzen.
const uiFiles = import.meta.glob<{ amenities: Record<string, string> }>('./content/ui/*.json', {
  eager: true,
  import: 'default',
});
const defaultUi = uiFiles[`./content/ui/${settings.defaultLanguage}.json`];
const amenityKeys = Object.keys(defaultUi.amenities) as [string, ...string[]];

/** Gemeinsame Daten einer Wohnung (gleich in allen Sprachen) */
const apartments = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/apartments' }),
  schema: ({ image }) =>
    z.object({
      order: z.number().int().describe('Reihenfolge auf der Website (1 = zuerst)'),
      country: z.string().length(2).describe('Ländercode, z. B. DE oder PL'),
      sizeSqm: z.number().positive(),
      maxGuests: z.number().int().positive(),
      bedrooms: z.number().int().min(0),
      bathrooms: z.number().int().min(0),
      address: z.string(),
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
      coverImage: image(),
      coverAlt: z.string(),
      gallery: z.array(z.object({ image: image(), alt: z.string() })).default([]),
      amenities: z.array(z.enum(amenityKeys)).default([]),
      smoobu: z
        .object({
          bookingCode: z.string().default(''),
          calendarCode: z.string().default(''),
        })
        .default({ bookingCode: '', calendarCode: '' }),
    }),
});

/** Texte einer Wohnung pro Sprache: src/content/apartment-texts/<sprache>/<wohnung>.md */
const apartmentTexts = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/apartment-texts' }),
  schema: z.object({
    name: z.string(),
    location: z.string(),
    teaser: z.string(),
  }),
});

export const collections = { apartments, apartmentTexts };
