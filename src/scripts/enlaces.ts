/**
 * Enlace a una sección de la portada: "#rutas" en la portada y "/#rutas" en las
 * demás páginas. "Inicio" fuera de la portada es simplemente "/".
 */
export function enlaceSeccion(ancla: string, ruta: string): string {
  if (ruta === '/') return ancla;
  return ancla === '#inicio' ? '/' : `/${ancla}`;
}
