import { contacto } from '../data/contacto';
import { origenes, type OrigenId } from '../data/rutas';
import {
  equipajes,
  grupoGrande,
  pasajerosLimite,
  recomendarVehiculo,
  vehiculos,
  type Equipaje,
  type Vehiculo,
  type VehiculoId,
} from '../data/vehiculos';

export const SIN_TARIFA = 'A cotizar por WhatsApp';
export const OTRO_DESTINO = 'Otro destino';

export interface Viaje {
  origen: OrigenId;
  destino: string;
  /** Formato AAAA-MM-DD, o vacío. */
  fecha: string;
  pasajeros: number;
  equipaje: Equipaje;
  /** Vehículo que el usuario eligió en "Ver otras opciones". */
  preferido?: VehiculoId;
}

export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export function formatearPrecio(monto: number): string {
  return `S/ ${monto}`;
}

export function buscarMonto(origen: OrigenId, destino: string, vehiculo: VehiculoId): number | undefined {
  return origenes.find((o) => o.id === origen)?.tarifas.find((t) => t.destino === destino)?.[vehiculo];
}

/** Precio listo para mostrar, o null si no hay tarifa definida. */
export function buscarPrecio(origen: OrigenId, destino: string, vehiculo: VehiculoId): string | null {
  const monto = buscarMonto(origen, destino, vehiculo);
  return monto === undefined ? null : formatearPrecio(monto);
}

/** Destinos que ofrece el selector según el punto de partida. */
export function destinosDe(origen: OrigenId): string[] {
  const conTarifa = origenes.find((o) => o.id === origen);
  // Desde "Otro" se puede ir a cualquier destino conocido, incluidos los aeropuertos.
  const lista = conTarifa
    ? conTarifa.tarifas.map((t) => t.destino)
    : [
        ...new Set([
          ...origenes.map((o) => o.nombreCompleto),
          ...origenes.flatMap((o) => o.tarifas.map((t) => t.destino)),
        ]),
      ];
  return [...lista, OTRO_DESTINO];
}

/** Recomendación, vehículo final y precio de un viaje. */
export function cotizar(viaje: Viaje) {
  const recomendado = recomendarVehiculo(viaje.pasajeros, viaje.equipaje);
  const preferido = vehiculos.find((v) => v.id === viaje.preferido);
  // Solo vale la preferencia si el grupo cabe en ese vehículo.
  const cabe = preferido && viaje.pasajeros <= preferido.capacidad[viaje.equipaje];
  const elegido: Vehiculo | null = recomendado && (cabe ? preferido : recomendado);
  const precio = elegido && buscarPrecio(viaje.origen, viaje.destino, elegido.id);
  return { recomendado, elegido, precio };
}

export function capacidadTexto(vehiculo: Vehiculo, equipaje: Equipaje): string {
  const maximo = vehiculo.capacidad[equipaje];
  if (maximo === 0) return 'No sirve con mucho equipaje';
  return `hasta ${maximo} personas${equipaje === 'mucho' ? ' con mucho equipaje' : ''}`;
}

export function tituloRecomendacion(recomendado: Vehiculo | null, equipaje: Equipaje): string {
  return recomendado
    ? `Te recomendamos: ${recomendado.corto} · ${capacidadTexto(recomendado, equipaje)}`
    : `${grupoGrande.nombre} · ${grupoGrande.detalle}`;
}

const nombreOrigen = (id: OrigenId) =>
  origenes.find((o) => o.id === id)?.nombreCompleto ?? 'Otro punto (te indico cuál)';

export function mensajeCotizacion(viaje: Viaje): string {
  const { recomendado, elegido, precio } = cotizar(viaje);
  const equipaje = equipajes.find((e) => e.id === viaje.equipaje)!;
  const fecha = viaje.fecha ? viaje.fecha.split('-').reverse().join('/') : 'por coordinar';

  return [
    'Hola Hermanos del Norte, quiero reservar un traslado:',
    '',
    `Origen: ${nombreOrigen(viaje.origen)}`,
    `Destino: ${viaje.destino === OTRO_DESTINO ? 'Otro destino (te indico cuál)' : viaje.destino}`,
    `Fecha: ${fecha}`,
    `Pasajeros: ${viaje.pasajeros}`,
    `Equipaje: ${equipaje.nombre} (${equipaje.detalle.toLowerCase()})`,
    `Vehículo recomendado: ${recomendado?.nombre ?? `${grupoGrande.nombre} (${grupoGrande.detalle.toLowerCase()})`}`,
    ...(elegido && elegido !== recomendado ? [`Vehículo que prefiero: ${elegido.nombre}`] : []),
    `Precio estimado: ${precio ? `${precio} (por vehículo y por tramo)` : 'a cotizar'}`,
  ].join('\n');
}

/** Mensaje de las tarjetas de destinos: ruta y vehículo ya definidos. */
export function mensajeReserva(origen: OrigenId, destino: string, vehiculo: VehiculoId): string {
  return [
    'Hola Hermanos del Norte, quiero reservar un traslado:',
    '',
    `Origen: ${nombreOrigen(origen)}`,
    `Destino: ${destino}`,
    `Vehículo: ${vehiculos.find((v) => v.id === vehiculo)!.nombre}`,
    `Precio: ${buscarPrecio(origen, destino, vehiculo) ?? 'a cotizar'} (por vehículo y por tramo)`,
  ].join('\n');
}

/** Mensaje de las páginas de ruta: el vehículo se acuerda según el grupo. */
export function mensajeRuta(origen: OrigenId, destino: string): string {
  return [
    'Hola Hermanos del Norte, quiero reservar un taxi:',
    '',
    `Origen: ${nombreOrigen(origen)}`,
    `Destino: ${destino}`,
    `Precio en auto: ${buscarPrecio(origen, destino, 'auto') ?? 'a cotizar'} (por vehículo y por tramo)`,
    'Fecha y hora: ',
    'Pasajeros: ',
  ].join('\n');
}

/** Conecta un formulario que usa <CamposViaje /> y <Recomendacion />. */
export function iniciarCotizador(form: HTMLFormElement): void {
  const uno = <T extends HTMLElement>(selector: string) => form.querySelector<T>(selector)!;
  const todos = <T extends HTMLElement>(selector: string) => [...form.querySelectorAll<T>(selector)];

  const origen = uno<HTMLSelectElement>('[data-campo="origen"]');
  const destino = uno<HTMLSelectElement>('[data-campo="destino"]');
  const fecha = uno<HTMLInputElement>('[data-campo="fecha"]');
  const pasajeros = uno<HTMLInputElement>('[data-campo="pasajeros"]');
  const equipaje = todos<HTMLInputElement>('[data-campo="equipaje"]');
  const preferidos = todos<HTMLInputElement>('[data-preferido]');
  const pasos = todos<HTMLButtonElement>('[data-paso]');

  // "en-CA" da AAAA-MM-DD en la hora local.
  fecha.min = new Date().toLocaleDateString('en-CA');

  // Mientras no haya fecha se muestra "Elige la fecha".
  const cajaFecha = uno('[data-campo-fecha]');
  const marcarFecha = () => cajaFecha.toggleAttribute('data-vacio', !fecha.value);
  fecha.addEventListener('input', marcarFecha);
  fecha.addEventListener('change', marcarFecha);
  window.addEventListener('pageshow', marcarFecha);
  // Tocar cualquier parte del campo abre el calendario.
  fecha.addEventListener('click', () => {
    try {
      fecha.showPicker?.();
    } catch {
      // El navegador ya lo abre por su cuenta o no lo permite.
    }
  });
  marcarFecha();

  const { minimo, maximo } = pasajerosLimite;
  const ajustar = (valor: number) =>
    Number.isFinite(valor) ? Math.min(maximo, Math.max(minimo, Math.round(valor))) : minimo;

  const leer = (): Viaje => ({
    origen: origen.value as OrigenId,
    destino: destino.value,
    fecha: fecha.value,
    pasajeros: ajustar(pasajeros.valueAsNumber),
    equipaje: equipaje.find((r) => r.checked)!.value as Equipaje,
    preferido: preferidos.find((r) => r.checked)?.value as VehiculoId | undefined,
  });

  const mostrar = () => {
    const viaje = leer();
    const { recomendado, elegido, precio } = cotizar(viaje);

    uno('[data-titulo]').textContent = tituloRecomendacion(recomendado, viaje.equipaje);
    const eleccion = uno('[data-eleccion]');
    eleccion.hidden = !elegido || elegido === recomendado;
    eleccion.textContent = elegido ? `Elegiste: ${elegido.corto}` : '';
    todos('[data-icono]').forEach((i) => (i.hidden = i.dataset.icono !== (elegido?.id ?? 'grupo')));

    const conPrecio = uno('[data-precio]');
    conPrecio.textContent = precio;
    conPrecio.hidden = !precio;
    uno('[data-sin-precio]').hidden = Boolean(precio);

    uno('[data-opciones]').hidden = !recomendado;
    preferidos.forEach((radio) => {
      const vehiculo = vehiculos.find((v) => v.id === radio.value)!;
      radio.checked = vehiculo === elegido;
      radio.disabled = viaje.pasajeros > vehiculo.capacidad[viaje.equipaje];
      const opcion = radio.closest('label')!;
      opcion.querySelector('[data-capacidad]')!.textContent = radio.disabled
        ? 'No alcanza para tu grupo'
        : capacidadTexto(vehiculo, viaje.equipaje);
      opcion.querySelector('[data-precio-opcion]')!.textContent =
        buscarPrecio(viaje.origen, viaje.destino, vehiculo.id) ?? 'A cotizar';
    });

    // aria-disabled en vez de disabled: así el botón no pierde el foco al llegar al límite.
    pasos.forEach((boton) => {
      const siguiente = viaje.pasajeros + Number(boton.dataset.paso);
      boton.setAttribute('aria-disabled', String(siguiente < minimo || siguiente > maximo));
    });
  };

  /** Al cambiar el grupo se vuelve a la recomendación. */
  const cambiarGrupo = () => {
    preferidos.forEach((r) => (r.checked = false));
    mostrar();
    uno('[data-aviso-pasajeros]').textContent =
      leer().pasajeros === 1 ? '1 pasajero' : `${leer().pasajeros} pasajeros`;
  };

  const filtrarDestinos = () => {
    const anterior = destino.value;
    const lista = destinosDe(origen.value as OrigenId);
    destino.replaceChildren(...lista.map((nombre) => new Option(nombre, nombre)));
    // Conserva el destino elegido si también existe desde el nuevo origen.
    destino.value = lista.includes(anterior) ? anterior : lista[0];
  };

  pasos.forEach((boton) =>
    boton.addEventListener('click', () => {
      if (boton.getAttribute('aria-disabled') === 'true') return;
      pasajeros.value = String(ajustar(leer().pasajeros + Number(boton.dataset.paso)));
      cambiarGrupo();
    }),
  );
  // Si se escribe un número fuera de rango o se deja vacío, se corrige.
  pasajeros.addEventListener('change', () => {
    pasajeros.value = String(ajustar(pasajeros.valueAsNumber));
    cambiarGrupo();
  });
  equipaje.forEach((r) => r.addEventListener('change', cambiarGrupo));
  preferidos.forEach((r) => r.addEventListener('change', mostrar));
  origen.addEventListener('change', () => {
    filtrarDestinos();
    mostrar();
  });
  destino.addEventListener('change', mostrar);

  form.addEventListener('submit', (evento) => {
    evento.preventDefault();
    window.open(enlaceWhatsApp(mensajeCotizacion(leer())), '_blank', 'noopener');
  });

  // El navegador puede restaurar valores al volver atrás.
  const elegidoAntes = destino.value;
  filtrarDestinos();
  if (destinosDe(origen.value as OrigenId).includes(elegidoAntes)) destino.value = elegidoAntes;
  pasajeros.value = String(ajustar(pasajeros.valueAsNumber));
  mostrar();
}
