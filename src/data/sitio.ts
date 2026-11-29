/** Este archivo no importa nada: astro.config.mjs lee el dominio desde aquí. */
export const sitio = {
  nombre: 'Hermanos del Norte',
  /** Dirección del sitio. Es el único lugar donde se escribe. */
  // Provisional mientras se conecta el dominio final: https://www.hermanosdelnorte.com
  url: 'https://taxis-h-n.vercel.app',
  /** Título y descripción de la portada. */
  titulo: 'Taxi en Tumbes y Talara | Traslados al aeropuerto y playas | Hermanos del Norte',
  descripcion:
    'Taxi turístico en el aeropuerto de Tumbes y Talara a Máncora, Punta Sal y Zorritos. Autos, camionetas y vans con chofer y precio fijo.',
};

/** Datos del negocio para buscadores (JSON-LD). */
export const negocio = {
  ciudad: 'Tumbes',
  region: 'Tumbes',
  pais: 'PE',
  zonas: ['Tumbes', 'Talara', 'Máncora', 'Punta Sal', 'Zorritos', 'Piura'],
  logo: '/apple-touch-icon.png',
  // TODO: confirmar con cliente si atiende las 24 horas, todos los días. Solo entonces activa:
  // horario: 'Mo-Su 00:00-23:59',
};

export const menu = [
  { texto: 'Inicio', href: '#inicio' },
  { texto: 'Tarifas', href: '#rutas' },
  { texto: 'Boleto digital', corto: 'Boleto', href: '#cotizador' },
  { texto: 'Conductores', href: '#conductores' },
];

export const beneficios = [
  'Precio fijo',
  'Aire acondicionado',
  'Choferes de Tumbes',
  'Autos, camionetas y vans',
  // TODO: confirmar con cliente antes de publicar cualquiera de estas promesas.
  // 'Monitoreo de vuelo 24/7',
  // 'Atención los 7 días de la semana',
  // 'Peajes y combustible incluidos',
  // 'Espera en vuelo incluida',
  // 'Sin costos adicionales',
  // 'Recepción con nombre en la puerta de llegadas (TBP)',
  // 'Recepción de vuelos las 24 horas con reserva previa',
  // 'Confirmamos tu conductor en minutos',
];

/** La Toyota Rush es el vehículo de Belices; los viajes pueden ser en otros. */
export const vehiculoBelices = {
  sobretitulo: 'El vehículo de Belices',
  titulo: 'Toyota Rush con aire y lunas polarizadas',
};
