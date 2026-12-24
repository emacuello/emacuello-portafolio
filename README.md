# Portafolio de Emanuel Cuello

Código de [portafolio.emacuello.dev](https://portafolio.emacuello.dev). Astro 7 y Tailwind 4, sitio estático desplegado en Vercel.

## Desarrollo

Requiere Node 24 y pnpm (con `corepack enable`).

| Comando | Qué hace |
| :-- | :-- |
| `pnpm install` | Instala las dependencias |
| `pnpm dev` | Servidor local en `localhost:4321` |
| `pnpm build` | Revisa tipos y genera el sitio |

## Estructura

- `src/pages/`: el inicio y una página por proyecto, con su contenido.
- `src/components/`: secciones del inicio y piezas compartidas de los casos.
- `src/styles/global.css`: colores de los temas claro y oscuro, y utilidades.
- `src/assets/`: fuente e imágenes.
