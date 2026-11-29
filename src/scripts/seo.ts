/** Utilidades de SEO. Solo se usan al compilar. */
import { sitio } from '../data/sitio';

/** Dirección completa y sin barra final (salvo la portada). */
export function urlAbsoluta(ruta: string): string {
  const url = new URL(ruta, sitio.url);
  if (url.pathname !== '/') url.pathname = url.pathname.replace(/\/+$/, '');
  return url.href;
}

/** JSON-LD listo para insertar; escapa "<" para no cerrar la etiqueta <script>. */
export function jsonLd(datos: object): string {
  return JSON.stringify(datos).replace(/</g, String.fromCharCode(92) + 'u003c');
}
