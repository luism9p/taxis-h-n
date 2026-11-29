import type { ImageMetadata } from 'astro';
import belices from '../assets/fotos/belices.jpg';

/**
 * PON `mostrarConductores` EN `false` para ocultar la sección y su enlace en el menú.
 * Cada perfil tiene además su propia bandera `visible`.
 */
export const mostrarConductores = true;

export interface Conductor {
  /** `false` = el perfil no se muestra. */
  visible: boolean;
  nombre?: string;
  cargo?: string;
  vehiculo?: string;
  aniosDeRuta?: number;
  frase?: string;
  /** Foto real, importada desde src/assets/fotos/ (vertical 4:5). */
  foto?: ImageMetadata;
  fotoAlt?: string;
}

// Lo que no esté lleno se muestra como "pendiente" (los años solo aparecen si los llenas).
export const conductores: Conductor[] = [
  {
    visible: true,
    nombre: 'Belices Portocarrero',
    cargo: 'Chofer privado',
    vehiculo: 'Toyota Rush', // roja, con lunas polarizadas
    foto: belices,
    fotoAlt:
      'Belices Portocarrero, chofer privado, junto a su Toyota Rush roja en el aeropuerto de Tumbes',
    // TODO: confirmar con cliente (Belices) que aprueba esta frase, redactada para la web.
    frase: 'Tú disfruta el paisaje; del camino me encargo yo.',
    // TODO: confirmar con cliente los años de experiencia.
    // aniosDeRuta: 0,
  },
  {
    visible: false,
    // TODO: confirmar con cliente si habrá un segundo chofer.
    // nombre: '',
    // cargo: '',
    // vehiculo: '',
    // aniosDeRuta: 0,
    // frase: '',
    // foto y fotoAlt
  },
];

export const conductoresVisibles = mostrarConductores ? conductores.filter((c) => c.visible) : [];

/** Línea bajo la tarjeta cuando hay un solo chofer. */
export const notaGrupos =
  '¿Viajas en grupo? Belices coordina con su red de choferes de confianza para que tengas el vehículo que necesitas.';

/** Con una sola persona cambian el título, el menú y el diseño de la sección. */
export const unSoloChofer = conductoresVisibles.length === 1;

export const tituloConductores = unSoloChofer ? 'Tu chofer' : 'Conductores con historia';
