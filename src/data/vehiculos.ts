/**
 * Vehículos y su capacidad: edita aquí.
 * `capacidad` es el máximo de personas según el equipaje (0 = no sirve con ese equipaje).
 * El orden importa: se recomienda el primero en el que el grupo cabe.
 */

export const equipajes = [
  { id: 'ligero', nombre: 'Ligero', detalle: 'Mochilas' },
  { id: 'normal', nombre: 'Normal', detalle: '1 maleta por persona' },
  { id: 'mucho', nombre: 'Mucho', detalle: 'Tablas de surf, cajas o maletas extra' },
] as const;

export type Equipaje = (typeof equipajes)[number]['id'];

export const vehiculos = [
  {
    id: 'auto',
    nombre: 'Auto',
    corto: 'Auto',
    capacidad: { ligero: 3, normal: 3, mucho: 0 },
  },
  {
    id: 'camioneta',
    nombre: 'Camioneta 3 filas',
    corto: 'Camioneta',
    capacidad: { ligero: 6, normal: 6, mucho: 3 },
  },
  {
    id: 'van',
    nombre: 'Van',
    corto: 'Van',
    // Confirmado: de 7 a 12 personas con mucho equipaje se cotizan por WhatsApp (grupo grande).
    capacidad: { ligero: 12, normal: 12, mucho: 6 },
  },
] as const;

export type Vehiculo = (typeof vehiculos)[number];
export type VehiculoId = Vehiculo['id'];

/** Límites del contador de pasajeros y valores con los que abre el cotizador. */
export const pasajerosLimite = { minimo: 1, maximo: 15 };
export const grupoInicial: { pasajeros: number; equipaje: Equipaje } = {
  pasajeros: 2,
  equipaje: 'normal',
};

/** Cuando nadie alcanza: se necesitan varios vehículos y se cotiza por WhatsApp. */
export const grupoGrande = {
  nombre: 'Grupo grande',
  detalle: 'Varios vehículos',
};

/** Vehículo más pequeño en el que cabe el grupo, o null si es un grupo grande. */
export function recomendarVehiculo(pasajeros: number, equipaje: Equipaje): Vehiculo | null {
  return vehiculos.find((v) => pasajeros <= v.capacidad[equipaje]) ?? null;
}

/** "1–3 personas": rango habitual de cada vehículo, para los encabezados del tarifario. */
export function rangoPersonas(id: VehiculoId): string {
  const i = vehiculos.findIndex((v) => v.id === id);
  const desde = i === 0 ? 1 : vehiculos[i - 1].capacidad.normal + 1;
  return `${desde}–${vehiculos[i].capacidad.normal} personas`;
}
