import type { APIRoute } from 'astro';

// Todo es público y no hay rutas internas que bloquear. /_astro/ debe quedar abierto:
// ahí están los estilos y las fotos que los buscadores necesitan para ver la página.
export const GET: APIRoute = ({ site }) =>
  new Response(
    ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('sitemap-index.xml', site)}`, ''].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
