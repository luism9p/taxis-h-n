/**
 * Fotos de la página. Para cambiar una, reemplaza el archivo en src/assets/fotos/
 * y actualiza su `alt`. Astro genera solo los tamaños y formatos livianos.
 * No importar este archivo desde scripts del navegador.
 */
// TODO: confirmar con cliente. Las imágenes actuales son generadas con IA.
import flotaRush from '../assets/fotos/flota-rush.jpg';
import heroCarretera from '../assets/fotos/hero-carretera.jpg';
import puntaSal from '../assets/fotos/punta-sal.jpg';

export const fotos = {
  hero: {
    src: heroCarretera,
    alt: 'Camioneta roja en una carretera que serpentea entre cerros áridos y el mar, al atardecer',
  },
  destacado: {
    src: puntaSal,
    alt: 'Playa de arena dorada con olas suaves, mar turquesa y sombrillas de paja a lo lejos',
    etiqueta: 'Destino destacado: Punta Sal',
    sobretitulo: 'Costa norte del Perú',
    texto: 'Aguas cálidas y calma frente al Pacífico.',
  },
  vehiculo: {
    src: flotaRush,
    alt: 'Toyota Rush roja con lunas polarizadas, estacionada en un mirador frente al mar al atardecer',
  },
};

/** Aviso sobre las imágenes que no son del servicio real. Déjalo vacío cuando haya fotos propias. */
export const avisoImagen = 'Imagen referencial';

/** Imagen al compartir el enlace. Está en public/ porque necesita una dirección fija. */
export const imagenRedes = {
  src: '/fotos/og-image.jpg',
  ancho: 1200,
  alto: 630,
  alt: 'Toyota Rush roja por una carretera junto al mar al atardecer',
};
