/**
 * Párrafo de cada página /taxi/*, uno distinto por ruta. La clave es "origen|destino".
 * No escribas precios: usa las marcas y se llenan desde rutas.ts y vehiculos.ts.
 *   {auto} {camioneta} {van}      precios          {difCamioneta}  camioneta menos auto
 *   {auto3} {camioneta6}          por persona      {tumbesAuto}    auto desde Tumbes
 *   {camionetaMucho}              personas con mucho equipaje
 *   {vanRango}                    personas en van
 * Solo datos confirmados: nada de peajes, esperas, distancias ni tiempos.
 */
export const textosRutas: Record<string, string> = {
  'tumbes|Centro de Tumbes':
    'Para ir del aeropuerto a tu hotel en la ciudad pagas S/ {auto} por el auto entero, con chofer y aire acondicionado, no por asiento. Resérvalo para la hora en que aterrice tu vuelo, de día o de madrugada.',
  'tumbes|Corrales':
    'La tarifa a Corrales cubre un tramo en vehículo privado: S/ {auto} en auto, viajes con una persona más o con dos. Indícanos la hora que te acomode; se agenda para cualquier momento.',
  'tumbes|Zarumilla':
    'A Zarumilla viajas con el precio cerrado antes de subir: S/ {auto} el auto o S/ {camioneta} la camioneta de tres filas. Es el valor del vehículo completo para el trayecto de ida, a la hora que tú elijas.',
  'tumbes|Aguas Verdes':
    'Si vas a la zona de frontera, el auto hasta Aguas Verdes cuesta S/ {auto} por tramo, chofer incluido. Entre tres pasajeros son unos S/ {auto3} cada uno. Puedes pedirlo para cualquier hora.',
  'tumbes|Migraciones CEBAF Perú':
    'Útil si aterrizas en Tumbes y sigues a Ecuador por tierra: S/ {auto} en auto hasta el control peruano. Ese monto paga el vehículo con chofer en un solo sentido, y la salida es a la hora que necesites.',
  'tumbes|Migraciones CEBAF Ecuador':
    'Este traslado llega al CEBAF del lado ecuatoriano por S/ {auto} en auto o S/ {van} en van. Cada precio es por vehículo y por tramo, así que el regreso se coordina aparte. Programa la salida cuando quieras.',
  'tumbes|La Cruz':
    'En auto, La Cruz sale S/ {auto} para un máximo de tres personas; si son hasta seis, la camioneta cuesta S/ {camioneta}. Pagas la unidad con aire acondicionado y eliges tú el horario de recojo.',
  'tumbes|Zorritos':
    'Para llegar a las playas de Zorritos, la camioneta de S/ {camioneta} lleva hasta seis pasajeros: unos S/ {camioneta6} por cabeza si va llena. El precio cubre vehículo y chofer en un sentido, con reserva para la hora que prefieras.',
  'tumbes|Casa Andina – Bocapán':
    'Vas directo del aeropuerto al hotel Casa Andina, en Bocapán, por S/ {auto} en auto. Es una tarifa por vehículo y trayecto, sin cobro por persona. Reserva con la hora de tu llegada, cualquiera que sea.',
  'tumbes|Acapulco':
    'El auto completo hasta Acapulco, en la costa de Tumbes, cuesta S/ {auto}. Con tablas, cajas o maletas extra conviene la camioneta (S/ {camioneta}), que admite {camionetaMucho} personas con mucho equipaje. Salimos a la hora que reserves.',
  'tumbes|Punta Mero':
    'Hasta Punta Mero pagas S/ {auto} por auto, S/ {camioneta} por camioneta o S/ {van} por van, siempre por el vehículo completo en una sola dirección. Elige cualquier hora al reservar y confírmala por WhatsApp.',
  'tumbes|Canoas de Punta Sal':
    'Canoas tiene precio propio, distinto al del balneario: S/ {auto} en auto. Incluye el vehículo con chofer para la ida y no sube por acompañante mientras quepan en la unidad. Agenda el recojo cuando te convenga, incluso muy temprano.',
  'tumbes|Hotel Decameron':
    '¿Te hospedas en el Decameron? El auto cuesta S/ {auto} y la van, pensada para {vanRango}, S/ {van}. Cada tarifa es por unidad y por trayecto. Programa tu traslado según tu vuelo o tu horario de ingreso, sea cual sea.',
  'tumbes|Balneario de Punta Sal':
    'El balneario de Punta Sal cuesta S/ {auto} en auto desde el aeropuerto: entre tres, cerca de S/ {auto3} cada uno. Recibes un vehículo privado con aire acondicionado para ese tramo, y tú decides la hora de salida.',
  'tumbes|Máncora':
    'A Máncora son S/ {auto} en auto y S/ {camioneta} en camioneta, por vehículo y solo ida. Si viajas con tablas de surf, marca «Mucho» en el cotizador para ver qué unidad te corresponde. Se puede reservar en cualquier horario.',
  'tumbes|Vichayito – Los Órganos':
    'Con S/ {auto} en auto, tu grupo llega a la franja entre Vichayito y Los Órganos usando el vehículo completo con chofer, en un sentido. Al escribirnos, indica tu alojamiento exacto y la hora en que quieres salir.',
  'tumbes|Los Órganos':
    'Para Los Órganos puedes ir en auto por S/ {auto} o pasar a tres filas por S/ {difCamioneta} más. Ambos montos pagan la unidad entera por un trayecto y se reservan para la hora que necesites.',
  'tumbes|Punta Veleros – Los Órganos':
    'Punta Veleros tiene su propia tarifa: S/ {auto} en auto y S/ {van} en van. No pagas por pasajero sino por vehículo, con aire acondicionado durante la ida. Reserva el día y la hora que mejor calcen con tu vuelo.',
  'tumbes|Talara':
    '¿Aterrizas en Tumbes y tu destino es Talara? El auto con chofer cuesta S/ {auto} por el viaje de ida. Compartirlo ayuda: tres pasajeros pagan alrededor de S/ {auto3} cada uno. La salida se programa a cualquier hora.',
  'tumbes|Piura':
    'Con S/ {auto} en auto o S/ {van} en van vas del aeropuerto de Tumbes a la ciudad de Piura sin compartir la unidad con desconocidos. Es el precio fijo de un tramo; dinos a qué hora sales y en qué punto de Piura te dejamos.',
  'talara|Centro de Talara':
    'El recorrido al centro de Talara cuesta S/ {auto} en auto y S/ {camioneta} en camioneta, cobrado por vehículo. Resérvalo para la hora de tu vuelo, la que sea.',
  'talara|Punta Arenas':
    'Punta Arenas sale S/ {auto} en auto; por S/ {difCamioneta} adicionales tienes camioneta para hasta seis. El valor corresponde a una ida con chofer y el horario lo eliges tú.',
  'talara|Negritos':
    'A Negritos pagas S/ {auto} por el auto completo, tanto si viaja una persona como si viajan tres. Es por trayecto, con aire acondicionado, y admite reservas en cualquier horario.',
  'talara|Malacas':
    'Para llegar a Malacas, el precio fijo es S/ {auto} en auto o S/ {camioneta} en camioneta de tres filas. Se cobra la unidad y no los asientos. Escríbenos la hora de recojo que necesites.',
  'talara|Enace':
    'El traslado a Enace vale S/ {auto} en auto y cubre un solo sentido en vehículo privado. Si luego regresas al aeropuerto, ese segundo tramo se cotiza aparte. Agéndalo a cualquier hora.',
  'talara|Lobitos':
    'Si vas a correr olas a Lobitos, cuenta las tablas: con mucho equipaje corresponde camioneta (S/ {camioneta}, {camionetaMucho} personas); con mochilas o maletas normales alcanza el auto de S/ {auto}. Los precios son por unidad. Reserva la hora que quieras, también antes del amanecer.',
  'talara|El Alto':
    'Hasta El Alto el auto sale S/ {auto}, un importe único por la unidad con chofer. Tres viajeros lo dividen en unos S/ {auto3} cada uno. Puedes fijar el viaje para cualquier momento del día.',
  'talara|Cabo Blanco':
    'Cabo Blanco cuesta S/ {auto} en auto o S/ {camioneta} en camioneta, pagando el vehículo completo. Si llevas cañas, tablas u otros bultos, elige «Mucho» equipaje para que el cotizador sugiera la unidad adecuada. El horario de salida lo pones tú.',
  'talara|Los Órganos':
    'Desde Talara, llegar a Los Órganos cuesta S/ {auto} en auto, frente a S/ {tumbesAuto} si sales del aeropuerto de Tumbes. La tarifa es por vehículo y por tramo; dinos a qué hora aterrizas y coordinamos el recojo.',
  'talara|Máncora – Pocitas – Vichayito':
    'Una misma tarifa sirve para Máncora, Las Pocitas y Vichayito: S/ {auto} en auto, S/ {camioneta} en camioneta. Dinos el hotel exacto, cuántos son y la hora que quieras; el precio cubre el vehículo, no a cada persona.',
  'talara|Sullana':
    'El viaje a Sullana está fijado en S/ {auto} para auto y S/ {camioneta} para camioneta, solo de ida. Entre seis, la camioneta resulta en cerca de S/ {camioneta6} por persona. Cada precio cubre la unidad completa y se reserva para cualquier hora.',
  'talara|Punta Sal – Decameron':
    'Si tu vuelo llega a Talara y te alojas en Punta Sal o en el Decameron, el auto cuesta S/ {auto}. Incluye la unidad completa con aire acondicionado para ese trayecto. Programa el recojo a la hora de tu arribo.',
  'talara|Cancas – Canoas':
    'A Cancas y Canoas se llega con tarifa cerrada: S/ {auto} en auto, S/ {camioneta} en camioneta. Son precios por vehículo en un sentido. Para grupos mayores cotizamos van u otra unidad por WhatsApp, y la hora la decides tú.',
  'talara|Piura':
    'De Talara a la ciudad de Piura pagas S/ {auto} por auto, menos que desde el aeropuerto de Tumbes (S/ {tumbesAuto}). El monto cubre vehículo y chofer en una dirección; puedes agendarlo de madrugada, de día o de noche.',
  'talara|Paita':
    'El puerto de Paita tiene una tarifa de S/ {auto} en auto y S/ {camioneta} en camioneta. La unidad va solo para tu grupo y no hay cobro por cada pasajero. Cuéntanos tu horario y reservamos para esa hora.',
  'talara|Zorritos':
    'Quien aterriza en Talara y va a Zorritos paga S/ {auto} por el auto entero en el trayecto de ida. Si todavía puedes elegir aeropuerto, desde Tumbes el mismo destino cuesta S/ {tumbesAuto}. Admite reserva a cualquier hora.',
  'talara|Tumbes':
    'El traslado del aeropuerto de Talara a Tumbes cuesta S/ {auto} en auto o S/ {camioneta} en camioneta, por vehículo y tramo. Con tres personas en auto, cada una pone unos S/ {auto3}. Tú eliges cuándo salir.',
  'talara|Aguas Verdes':
    'Para ir hasta la frontera desde Talara, el auto vale S/ {auto} y la camioneta S/ {camioneta}. Es un viaje privado, con aire acondicionado y cobrado por unidad. Agenda la partida en el horario que te convenga.',
  'piura|Vichayito':
    'Si aterrizas en Piura y te alojas en Vichayito, el auto cuesta S/ {auto}, la camioneta S/ {camioneta} y la van S/ {van}. Pagas el vehículo entero para ese tramo, no cada asiento, y eliges la hora de recojo según tu vuelo.',
  'piura|Máncora':
    'Del aeropuerto de Piura a Máncora pagas S/ {auto} en auto, para un máximo de tres personas: unos S/ {auto3} cada uno si van tres. Con tablas de surf o mucho equipaje, la camioneta de S/ {camioneta} lleva {camionetaMucho} personas. Reserva para la hora en que aterrice tu vuelo.',
  'piura|Hotel Decameron':
    '¿Vuelas a Piura y te hospedas en el Decameron? El auto hasta el hotel cuesta S/ {auto} y la camioneta S/ {camioneta}; si tu grupo necesita van, te la cotizamos por WhatsApp. Cada precio cubre la unidad completa en un sentido.',
  'piura|Punta Sal':
    'Para llegar a Punta Sal desde el aeropuerto de Piura tienes tres precios fijos: S/ {auto} en auto, S/ {camioneta} en camioneta y S/ {van} en van, pensada para {vanRango}. Todos son por vehículo y por tramo, con salida a la hora que elijas.',
  'piura|Bocapán':
    'El traslado a Bocapán sale S/ {auto} en auto o S/ {camioneta} en camioneta de tres filas, con chofer y aire acondicionado. Entre seis, la camioneta queda en cerca de S/ {camioneta6} por persona. La van se cotiza por WhatsApp.',
  'piura|Zorritos':
    'A Zorritos, en la costa de Tumbes, vas desde el aeropuerto de Piura por S/ {auto} en auto, S/ {camioneta} en camioneta o S/ {van} en van. No cobramos por pasajero sino por la unidad, y puedes agendar el viaje de día, de noche o de madrugada.',
  'piura|Tumbes':
    'Si llegas a Piura y tu destino final es la ciudad de Tumbes, el auto con chofer cuesta S/ {auto} y la camioneta S/ {camioneta}, solo ida. Dinos en qué punto de Tumbes te dejamos y a qué hora sales; la van se cotiza aparte por WhatsApp.',
};
