// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Wird später durch die echte Adresse ersetzt (z. B. https://ferienwohnungen.pages.dev)
  site: 'https://example.pages.dev',
  trailingSlash: 'always',
});
