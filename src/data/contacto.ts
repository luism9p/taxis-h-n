export const contacto = {
  /** Número para wa.me: código de país y número, solo dígitos. */
  whatsapp: '51943382571',
  /** El mismo número, como se muestra en la página. */
  telefono: '+51 943 382 571',
  ubicacion: 'Tumbes, Perú',
  // TODO: confirmar con cliente (la maqueta mencionaba además
  // "Aeropuerto Cap. FAP Pedro Canga Rodríguez (TBP), Tumbes").
};

export const mensajesWhatsApp = {
  reservar: 'Hola Hermanos del Norte, quiero reservar un traslado.',
  chofer: (nombre: string) => `Hola ${nombre}, quiero reservar un traslado`,
  otroDestino: 'Hola Hermanos del Norte, mi destino no está en el tarifario y quiero cotizarlo.',
};
