# Hermanos del Norte

Landing de taxi turístico en Tumbes y el norte del Perú. Hecha con Astro y Tailwind CSS.

Necesitas Node 22.23.4 o superior.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview
```

## Fotos

Las imágenes de paisajes y la de la sección del vehículo son **generadas con IA**: hay que cambiarlas por fotos reales cuando el cliente las tenga. Mientras tanto la página muestra "Imagen referencial" (se apaga en `src/data/fotos.ts`).

| Archivo | Dónde se ve |
|---|---|
| `src/assets/fotos/hero-carretera.jpg` | Portada |
| `src/assets/fotos/punta-sal.jpg` | Destino destacado del tarifario (vertical) |
| `src/assets/fotos/flota-rush.jpg` | Sección "Nuestro vehículo" |
| `src/assets/fotos/belices.jpg` | Retrato en "Tu chofer" (vertical 4:5) |
| `public/fotos/og-image.jpg` | Al compartir el enlace (1200 × 630) |
| `src/assets/fotos/carretera-atardecer.jpg` | Sin usar |
| `src/assets/fotos/costa-norte.jpg` | Sin usar |

Para cambiar una foto, reemplaza el archivo con el mismo nombre y revisa su texto `alt` en `src/data/fotos.ts`.

El texto `alt` del retrato y la foto que se usa se cambian en `src/data/conductores.ts`.

## Antes de publicar

- [ ] Confirmar con el cliente todo lo marcado con `TODO: confirmar con cliente` en `src/data/` (ubicación, conductores, promesas y fotos).
- [ ] Completar la frase y los años de Belices en `src/data/conductores.ts` (mientras falte, la página dice "Frase pendiente") o poner `mostrarConductores = false`.
- [ ] Activar en `src/data/sitio.ts` solo las promesas que el cliente confirme.
- [ ] Reemplazar las imágenes de IA por fotos reales.
- [ ] Poner el dominio en `site` dentro de `astro.config.mjs`, para la imagen al compartir.

## Dónde se edita cada cosa

| Archivo | Contenido |
|---|---|
| `src/data/contacto.ts` | WhatsApp, teléfono y ubicación |
| `src/data/rutas.ts` | Tarifas por origen y vehículo, vigencia, destacados y destinos del pie |
| `src/data/vehiculos.ts` | Capacidad de cada vehículo, equipaje y recomendación |
| `src/data/conductores.ts` | Conductores y banderas para ocultar la sección o un perfil |
| `src/data/sitio.ts` | Menú, beneficios y vehículo de Belices |
| `src/data/fotos.ts` | Fotos, textos `alt` e imagen para redes |
