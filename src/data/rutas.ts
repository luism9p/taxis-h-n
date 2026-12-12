/**
 * Tarifas del cliente: única fuente de precios (tabla, destacados, cotizador y boleto).
 * Son precios fijos en soles, POR VEHÍCULO completo y POR TRAMO.
 * Si un vehículo no tiene precio, la página dice "A cotizar".
 * Las capacidades de cada vehículo están en vehiculos.ts.
 */

/** Fecha desde la que rigen estas tarifas (AAAA-MM-DD). */
export const vigencia = '2026-11-29';

export interface Tarifa {
  destino: string;
  auto: number;
  camioneta: number;
  van?: number;
}

const desdeAeropuertoTumbes: Tarifa[] = [
  { destino: 'Centro de Tumbes', auto: 35, camioneta: 50, van: 70 },
  { destino: 'Corrales', auto: 50, camioneta: 70, van: 90 },
  { destino: 'Zarumilla', auto: 50, camioneta: 70, van: 90 },
  { destino: 'Aguas Verdes', auto: 60, camioneta: 80, van: 100 },
  { destino: 'Migraciones CEBAF Perú', auto: 70, camioneta: 90, van: 120 },
  { destino: 'Migraciones CEBAF Ecuador', auto: 80, camioneta: 100, van: 130 },
  { destino: 'La Cruz', auto: 70, camioneta: 90, van: 130 },
  { destino: 'Zorritos', auto: 90, camioneta: 120, van: 150 },
  { destino: 'Casa Andina – Bocapán', auto: 100, camioneta: 150, van: 180 },
  { destino: 'Acapulco', auto: 120, camioneta: 170, van: 200 },
  { destino: 'Punta Mero', auto: 140, camioneta: 190, van: 240 },
  { destino: 'Canoas de Punta Sal', auto: 160, camioneta: 220, van: 280 },
  { destino: 'Hotel Decameron', auto: 180, camioneta: 250, van: 300 },
  { destino: 'Balneario de Punta Sal', auto: 190, camioneta: 270, van: 320 },
  { destino: 'Máncora', auto: 230, camioneta: 280, van: 350 },
  { destino: 'Vichayito – Los Órganos', auto: 270, camioneta: 330, van: 400 },
  { destino: 'Los Órganos', auto: 300, camioneta: 350, van: 420 },
  { destino: 'Punta Veleros – Los Órganos', auto: 320, camioneta: 370, van: 450 },
  { destino: 'Talara', auto: 450, camioneta: 520, van: 600 },
  { destino: 'Piura', auto: 550, camioneta: 650, van: 730 },
];

// Desde Talara la van no tiene tarifa: se cotiza.
const desdeAeropuertoTalara: Tarifa[] = [
  { destino: 'Centro de Talara', auto: 20, camioneta: 25 },
  { destino: 'Punta Arenas', auto: 25, camioneta: 30 },
  { destino: 'Negritos', auto: 35, camioneta: 50 },
  { destino: 'Malacas', auto: 35, camioneta: 50 },
  { destino: 'Enace', auto: 35, camioneta: 50 },
  { destino: 'Lobitos', auto: 70, camioneta: 100 },
  { destino: 'El Alto', auto: 110, camioneta: 140 },
  { destino: 'Cabo Blanco', auto: 140, camioneta: 170 },
  { destino: 'Los Órganos', auto: 150, camioneta: 180 },
  { destino: 'Máncora – Pocitas – Vichayito', auto: 170, camioneta: 200 },
  { destino: 'Sullana', auto: 170, camioneta: 220 },
  { destino: 'Punta Sal – Decameron', auto: 200, camioneta: 250 },
  { destino: 'Cancas – Canoas', auto: 220, camioneta: 280 },
  { destino: 'Piura', auto: 250, camioneta: 300 },
  { destino: 'Paita', auto: 250, camioneta: 300 },
  { destino: 'Zorritos', auto: 300, camioneta: 380 },
  { destino: 'Tumbes', auto: 380, camioneta: 450 },
  { destino: 'Aguas Verdes', auto: 450, camioneta: 500 },
];

// Desde Piura, la van sin precio se cotiza por WhatsApp.
const desdeAeropuertoPiura: Tarifa[] = [
  { destino: 'Vichayito', auto: 270, camioneta: 380, van: 600 },
  { destino: 'Máncora', auto: 250, camioneta: 350 },
  // TODO: confirmar la camioneta de Decameron (380) y Punta Sal (430), porque podrían estar cruzados.
  { destino: 'Hotel Decameron', auto: 320, camioneta: 380 },
  { destino: 'Punta Sal', auto: 300, camioneta: 430, van: 500 },
  { destino: 'Bocapán', auto: 350, camioneta: 430 },
  { destino: 'Zorritos', auto: 380, camioneta: 450, van: 500 },
  { destino: 'Tumbes', auto: 450, camioneta: 550 },
];

export const origenes = [
  {
    id: 'tumbes',
    ciudad: 'Tumbes',
    nombre: 'Aeropuerto de Tumbes',
    nombreCompleto: 'Aeropuerto de Tumbes (TBP)',
    iata: 'TBP',
    pestana: 'Desde aeropuerto de Tumbes',
    tarifas: desdeAeropuertoTumbes,
  },
  {
    id: 'talara',
    ciudad: 'Talara',
    nombre: 'Aeropuerto de Talara',
    nombreCompleto: 'Aeropuerto de Talara (TYL)',
    iata: 'TYL',
    pestana: 'Desde aeropuerto de Talara',
    tarifas: desdeAeropuertoTalara,
  },
  {
    id: 'piura',
    ciudad: 'Piura',
    nombre: 'Aeropuerto de Piura',
    nombreCompleto: 'Aeropuerto de Piura (PIU)',
    iata: 'PIU',
    pestana: 'Desde aeropuerto de Piura',
    tarifas: desdeAeropuertoPiura,
  },
] as const;

/** "otro" = cualquier punto de partida sin tarifa publicada. */
export type OrigenId = (typeof origenes)[number]['id'] | 'otro';

/** Viaje preseleccionado en el cotizador y el boleto. */
export const viajeInicial = {
  origen: 'tumbes',
  destino: 'Balneario de Punta Sal',
} as const;

/**
 * Los más pedidos. Cada tarjeta muestra el menor precio en auto entre estos tramos.
 * Los nombres de destino deben ser iguales a los de las tablas.
 */
export const destacados: {
  nombre: string;
  tramos: { origen: Exclude<OrigenId, 'otro'>; destino: string }[];
}[] = [
  {
    nombre: 'Punta Sal',
    tramos: [
      { origen: 'tumbes', destino: 'Balneario de Punta Sal' },
      { origen: 'talara', destino: 'Punta Sal – Decameron' },
    ],
  },
  {
    nombre: 'Máncora',
    tramos: [
      { origen: 'tumbes', destino: 'Máncora' },
      { origen: 'talara', destino: 'Máncora – Pocitas – Vichayito' },
    ],
  },
  {
    nombre: 'Zorritos',
    tramos: [
      { origen: 'tumbes', destino: 'Zorritos' },
      { origen: 'talara', destino: 'Zorritos' },
    ],
  },
  {
    nombre: 'Los Órganos / Vichayito',
    tramos: [
      { origen: 'tumbes', destino: 'Vichayito – Los Órganos' },
      { origen: 'talara', destino: 'Los Órganos' },
    ],
  },
];

/** "Destinos principales" del pie de página. */
export const destinosPrincipales = ['Punta Sal', 'Máncora', 'Zorritos', 'Los Órganos', 'Piura'];
