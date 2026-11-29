# Hermanos del Norte — landing page

Landing de un servicio de taxi turístico con base en Tumbes que cubre todo el norte del Perú.

## Comandos

- `npm run dev` — servidor de desarrollo
- `npm run build` — compila a `dist/`
- `npm run preview` — sirve el build

## Stack

- Astro + Tailwind CSS. Sin frameworks de JS extra salvo que haga falta.
- Tailwind v4: los tokens viven en `@theme` dentro de `src/styles/global.css` (no hay `tailwind.config.js`).

## Estructura

- `referencia/` — maqueta aprobada: `stitch-desktop.html` y `stitch-desktop.png` (diseño «Estilo Editorial Depurado» de Stitch). Solo lectura; no borrar. Es guía de diseño: si sus colores o textos chocan con este archivo, manda este archivo.
- `public/logo/`, `public/fotos/` — logos y archivos que necesitan dirección fija (`og-image.jpg`). No borrar.
- `src/assets/fotos/` — fotos de la página; se muestran con `<Picture>` o `<Image>` de `astro:assets`, siempre con `alt` descriptivo.
- `src/data/` — datos editables: `contacto.ts`, `rutas.ts` (única fuente de precios), `vehiculos.ts` (capacidades y recomendación), `conductores.ts`, `sitio.ts` (incluye el dominio, en un solo lugar), `fotos.ts`, `textos-rutas.ts`.
- `src/pages/taxi/[slug].astro` — una página por ruta. Un solo `<h1>` por página; enlaces internos sin barra final.
- `src/components/`, `src/layouts/Base.astro` — una sección o pieza por componente.
- `src/scripts/cotizacion.ts` — precios y mensajes de WhatsApp; lo usan los componentes y el navegador.
- Datos sin confirmar llevan `// TODO: confirmar con cliente`. La lista de fotos pendientes está en `README.md`.
- `index.html`, `css/`, `js/`, `images/` en la raíz — sitio estático anterior. Astro no los compila; no son la maqueta. No borrarlos sin confirmación.

## Paleta

| Token | Hex | Uso |
|---|---|---|
| `asfalto` | `#141414` | Texto principal y fondos oscuros |
| `crema` | `#FBF8F2` | Fondo general |
| `arena` | `#EFE4CF` | Fondo de secciones alternas |
| `amarillo` | `#F5B700` | Amarillo línea: **solo** botón principal y precios |
| `pacifico` | `#0B5C8C` | Azul Pacífico: enlaces, acentos y foco |
| `gris` | `#5B564D` | Texto secundario |
| `linea` | `#DDD5C6` | Bordes y separadores |
| `blanco` | `#FFFFFF` | Tarjetas y texto sobre foto, azul o asfalto |

- No usar otros colores (la paleta por defecto de Tailwind está desactivada).
- El texto sobre amarillo es siempre negro (`text-asfalto`). El amarillo va como fondo, nunca como color de texto sobre fondos claros.

## Tipografía

Las de la maqueta aprobada:

- Sans (`font-sans`): Plus Jakarta Sans (variable)
- Serif cursiva (`font-serif italic`): Instrument Serif, solo para la palabra destacada de un título
- Se cargan con `@fontsource`, no desde CDN.

## Contenido

- Todo en español peruano, tuteando (tú, nunca usted ni voseo).
- Rutas, precios, choferes y WhatsApp viven en `src/data/`. Nunca hardcodeados en componentes.
- No inventar precios, choferes, teléfonos ni testimonios: si falta un dato, preguntar.

## Diseño y accesibilidad

- Mobile-first: estilos base para móvil, ampliar con `sm:`, `md:`, `lg:`.
- Campos de formulario: usar `.campo` o `.campo-boleto` (altura fija y 16px, para iOS); la fecha va dentro de `.campo-fecha`.
- Contraste AA. `gris` y `pacifico` solo sobre `crema`, `arena` o `blanco`; sobre `asfalto` usar `crema`.
- En zonas oscuras, agregar la clase `sobre-oscuro` para que el foco se vea.
- `linea` es decorativa (contraste 1.4:1): el borde que identifica un campo o control necesita 3:1, por ejemplo `gris`.
- `alt` descriptivo en imágenes informativas, `alt=""` en decorativas.
- Foco visible siempre (estilo base en `global.css`); no quitar el `outline` sin reemplazo.
- Respetar `prefers-reduced-motion` en animaciones de movimiento.
- Enlaces internos: `#seccion` en la portada (`enlaceSeccion` los adapta en otras páginas); la sección destino lleva `id` y `tabindex="-1"`. `scroll-suave.ts` mantiene la dirección sin `#`.
