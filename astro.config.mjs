// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Respeta los espacios de HTML; el modo "jsx" por defecto pega palabras separadas por saltos de línea.
  compressHTML: true,
  // La barra negra de desarrollo flota sobre la página y tapa contenido en la vista previa.
  devToolbar: { enabled: false },
  // TODO: confirmar con cliente el dominio y activarlo; lo usa la imagen al compartir el enlace.
  // site: 'https://tu-dominio.pe',
  vite: {
    plugins: [tailwindcss()],
  },
});
