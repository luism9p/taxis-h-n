/**
 * Navega dentro de la página sin dejar "#seccion" en la dirección.
 * Sin JavaScript los enlaces siguen funcionando como siempre.
 * El espacio para el menú flotante sale de `scroll-margin-top` (global.css).
 */

/** Anclas que llevan arriba del todo: "Inicio", el logo y "Volver arriba". */
const ARRIBA = ['', 'top', 'inicio'];

const comportamiento = (): ScrollBehavior =>
  matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

function limpiarDireccion() {
  if (location.href.includes('#')) {
    history.replaceState(null, '', location.pathname + location.search);
  }
}

const buscarDestino = (id: string) =>
  document.getElementById(id) ?? (ARRIBA.includes(id) ? document.querySelector('main') : null);

/** Desplaza y mueve el foco. Devuelve false si el ancla no existe. */
function irA(id: string, behavior = comportamiento()): boolean {
  const destino = buscarDestino(id);
  if (!destino) return false;

  if (ARRIBA.includes(id)) window.scrollTo({ top: 0, behavior });
  else destino.scrollIntoView({ behavior, block: 'start' });

  // Así el teclado y los lectores de pantalla continúan desde la sección.
  if (!destino.hasAttribute('tabindex')) destino.setAttribute('tabindex', '-1');
  destino.focus({ preventScroll: true });
  return true;
}

document.addEventListener('click', (evento) => {
  // Clic con teclas o botón secundario: se respeta el comportamiento del navegador.
  if (evento.defaultPrevented || evento.button !== 0) return;
  if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;

  const enlace = (evento.target as Element).closest('a');
  if (!enlace) return;

  const menu = enlace.closest<HTMLDetailsElement>('details[data-menu-movil]');
  if (menu) menu.open = false;

  const href = enlace.getAttribute('href') ?? '';
  if (!href.startsWith('#')) return;

  const id = href.slice(1);
  if (!buscarDestino(id)) return;
  evento.preventDefault();
  limpiarDireccion();
  // Con el menú móvil, primero se cierra el panel y luego se desplaza.
  if (menu) requestAnimationFrame(() => irA(id));
  else irA(id);
});

/** Al llegar con un ancla (por ejemplo desde /taxi/*) se va a la sección y se limpia. */
function atenderAncla() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id || !buscarDestino(id)) return;
  limpiarDireccion();
  irA(id, 'instant');
}

// Se espera a que la página termine de cargar para que la posición sea exacta.
if (document.readyState === 'complete') atenderAncla();
else window.addEventListener('load', atenderAncla, { once: true });
window.addEventListener('hashchange', atenderAncla);
