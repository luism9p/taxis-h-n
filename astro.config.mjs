// @ts-check
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { sitio } from './src/data/sitio.ts';

export default defineConfig({
  // Dominio final: se edita en src/data/sitio.ts.
  site: sitio.url,
  // Las direcciones van sin barra final (canonical, sitemap y enlaces internos).
  trailingSlash: 'never',
  // Respeta los espacios de HTML; el modo "jsx" por defecto pega palabras separadas por saltos de línea.
  compressHTML: true,
  // La barra negra de desarrollo flota sobre la página y tapa contenido en la vista previa.
  devToolbar: { enabled: false },
  integrations: [
    // Fuera del sitemap: la página 404 y cualquier página de prueba.
    sitemap({ filter: (pagina) => !/\/(404|prueba|test)(\/|$)/.test(new URL(pagina).pathname) }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
