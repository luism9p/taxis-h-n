/** Datos de las páginas /taxi/[slug]: una por cada ruta de rutas.ts. */
import { origenes, type Tarifa } from '../data/rutas';
import { textosRutas } from '../data/textos-rutas';
import { vehiculos } from '../data/vehiculos';
import { formatearPrecio } from './cotizacion';

export type Origen = (typeof origenes)[number];

export function slugDe(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const slugRuta = (origen: Origen['id'], destino: string) =>
  `aeropuerto-${origen}-a-${slugDe(destino)}`;

export const enlaceRuta = (origen: Origen['id'], destino: string) =>
  `/taxi/${slugRuta(origen, destino)}`;

/** "a Máncora", pero "al Centro de Tumbes". */
export const haciaDestino = (destino: string) =>
  `${/^(Centro|Balneario|Hotel)\b/.test(destino) ? 'al' : 'a'} ${destino}`;

/** Llena las marcas del párrafo. Detiene la compilación si falta el texto o un dato. */
export function parrafoRuta(origen: Origen, tarifa: Tarifa): string {
  const clave = `${origen.id}|${tarifa.destino}`;
  const texto = textosRutas[clave];
  if (!texto) throw new Error(`Falta el párrafo de "${clave}" en textos-rutas.ts`);

  const [, camioneta, van] = vehiculos;
  const valores: Record<string, string | number | undefined> = {
    auto: tarifa.auto,
    camioneta: tarifa.camioneta,
    van: tarifa.van,
    difCamioneta: tarifa.camioneta - tarifa.auto,
    auto3: Math.ceil(tarifa.auto / vehiculos[0].capacidad.normal),
    camioneta6: Math.ceil(tarifa.camioneta / camioneta.capacidad.normal),
    tumbesAuto: origenes[0].tarifas.find((t) => t.destino === tarifa.destino)?.auto,
    camionetaMucho: `hasta ${camioneta.capacidad.mucho}`,
    vanRango: `${camioneta.capacidad.normal + 1} a ${van.capacidad.normal} personas`,
  };

  return texto.replace(/\{(\w+)\}/g, (_, marca: string) => {
    const valor = valores[marca];
    if (valor === undefined) throw new Error(`Marca {${marca}} sin dato en "${clave}"`);
    return String(valor);
  });
}

/** Largos que los buscadores suelen mostrar sin cortar. */
const MAXIMO_TITULO = 60;
const MAXIMO_DESCRIPCION = 160;

/** Sin el nombre de la marca, para que se vea el precio. Si no entra, se omite "Aeropuerto". */
export function tituloRuta(origen: Origen, { destino, auto }: Tarifa): string {
  const resto = `${origen.ciudad} ${haciaDestino(destino)} desde ${formatearPrecio(auto)}`;
  const completo = `Taxi Aeropuerto ${resto}`;
  return completo.length <= MAXIMO_TITULO ? completo : `Taxi ${resto}`;
}

export function descripcionRuta(origen: Origen, { destino, auto, camioneta, van }: Tarifa): string {
  const resto = van
    ? `camioneta ${formatearPrecio(camioneta)} y van ${formatearPrecio(van)}`
    : `camioneta ${formatearPrecio(camioneta)}`;
  const precios = `Taxi del aeropuerto de ${origen.ciudad} ${haciaDestino(destino)}: auto (1–3 personas) ${formatearPrecio(auto)}, ${resto}.`;
  const completa = `${precios} Precio fijo por vehículo; reserva por WhatsApp.`;
  return completa.length <= MAXIMO_DESCRIPCION
    ? completa
    : `${precios} Precio fijo; reserva por WhatsApp.`;
}

export function todasLasRutas() {
  return origenes.flatMap((origen) =>
    origen.tarifas.map((tarifa, indice) => ({
      slug: slugRuta(origen.id, tarifa.destino),
      origen,
      tarifa: tarifa as Tarifa,
      /** Las 4 rutas siguientes del mismo origen: así todas reciben enlaces. */
      relacionadas: [1, 2, 3, 4].map(
        (salto) => origen.tarifas[(indice + salto) % origen.tarifas.length] as Tarifa,
      ),
    })),
  );
}
