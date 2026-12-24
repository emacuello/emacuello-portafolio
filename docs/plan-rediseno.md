# Plan de rediseño del portafolio

Fuente de diseño: [canvas "Rediseño del portafolio emacuello"](https://claude.ai/artifact/8d7RVU4BZL3cjDELDNovy2),
versión `1798077103-8fe6`. Si el canvas cambia, manda el canvas: releerlo antes de empezar cada fase.

## 1. Objetivo

Reemplazar toda la interfaz actual (violeta, solo oscura, carruseles y tarjetas) por el diseño del canvas:

- Inicio, en claro y oscuro, de 390 px a escritorio.
- Los cuatro casos (página "Proyectos" del canvas), en claro y oscuro.
- La navegación interactiva: botón de tema, "Ver el caso" desde el inicio y "Siguiente proyecto" al pie de cada caso.
- Marca nueva: logo "ec", Mona Sans, una paleta por proyecto, favicon e imagen al compartir.

Se mantiene Astro estático, Tailwind 4, Vercel con analíticas, y las rutas actuales
(`/`, `/adoptree`, `/emaxpeluqueria`, `/youdrive`, `/emacommerce`). No se agregan dependencias.

## 2. Decisiones tomadas

| Tema | Decisión |
|---|---|
| Casos Emax, YouDrive y Emacommerce | Se implementan con el diseño del canvas |
| Tema inicial | El del sistema. Si la persona usa el botón, se recuerda su elección |
| WhatsApp | Se quita |
| Textos | No se reescribe nada. Se copian los del canvas tal cual, porque cada sección está diseñada alrededor de ellos; los textos largos actuales no entran en ese diseño y salen con los componentes viejos |
| Emacommerce | Desplegado en Vercel. El canvas ya lo dice así |

## 3. Diagnóstico del código actual

- **Nada visual se reutiliza.** Los colores están fijos en cada componente (`#7456FF`, `#131313`) y no hay tokens.
- **Contenido rígido.** `Microservice.astro` repite cuatro veces el mismo bloque (`microsercie1..4`) y `Carrousel.astro` exige exactamente tres imágenes.
- **`Card.astro` no se usa.**
- **Errores que el rediseño corrige:**
  - `<html lang="en">` con el sitio en español, y `description` con el texto "Astro description".
  - Mail distinto en `Section.astro:153` (`emacuello1010@`) y en Contacto (`ema.cuello1010@`). El canvas usa el segundo.
  - El menú móvil escucha `DOMContentLoaded`, que no vuelve a dispararse al navegar con `ClientRouter`: deja de abrir.
  - Alt "Sebastián Ríos" en tu avatar de Contacto.
  - Logos de tecnologías cargados desde sitios de terceros.
- **Dato incorrecto:** la tarjeta de Emacommerce dice Railway; está en Vercel.

## 4. Arquitectura propuesta

### Tema

- Los colores usan `light-dark()` y siguen a `<meta name="color-scheme">`, en lugar de `class="dark"`. Sin JavaScript, el sitio sigue al sistema.
- Script inline en `<head>`, antes de pintar: aplica `localStorage['color-scheme']` si existe. Evita el destello.
- El botón guarda la elección solo si difiere del sistema; si coincide, la borra y vuelve a seguirlo.
- La variante `dark:` de Tailwind queda para lo que no es color: íconos, avatares y degradados de la luz.
- Se quita `ClientRouter`. Lo reemplaza `@view-transition { navigation: auto }` en CSS: mismo efecto, sin JS, y sin tener que reaplicar el tema en cada navegación. Donde no hay soporte, la navegación es normal.

### Tokens en `src/styles/global.css`

Las variables del canvas pasan a `@theme` como `--color-*` (`bg-fondo`, `text-suave`). Los cortes del diseño son `xs` (460 px) y `md` (900 px).

| Token | Claro (Día) | Oscuro (Noche) |
|---|---|---|
| `--fondo` | `#EDF5FD` | `#05070F` |
| `--texto` | `#0A1630` | `#F2F4FA` |
| `--suave` | `#44526E` | `#A9B1C6` |
| `--linea` | `#BDD3EA` | `#2A3146` |
| `--raya` | `#0A1630` | `#4A546F` |
| `--acento` | `#1A4DFF` | `#86A2FF` |
| `--panel` | `#D3E5F8` | `#141A2A` |
| `--enlace` | `#1238C9` | `#9DB3FF` |
| `--menu` | `#0A1630` | `#1A4DFF` |
| `--cta` / `--ctat` | `#1A4DFF` / `#FFFFFF` | igual |
| `--sobre` / `--nombre` | `#0A1630` / `#1A4DFF` | `#FFFFFF` / `#FFFFFF` |
| `--hilo` | `rgba(10,22,48,.32)` | `rgba(255,255,255,.45)` |
| `--lima` / `--limat` / `--limac` | `#C6F432` / `#05070F` / `#05070F` | `#1B1E15` / `#F2F4FA` / `#C6F432` |
| `--menta` / `--banda` | `#D3E8E8` / `#02272D` | `#0F2A2D` / `#0B1B20` |
| `--luz`, `--luz2` | degradado lineal celeste | degradado radial azul, con variante bajo 900 px |

Se suman `--ydb` / `--ydt` para YouDrive: `#05070F` / `#FFFFFF` en claro, `#C6F432` / `#05070F` en oscuro.

Colores por proyecto:

| Proyecto | Portada | Acento | ¿Cambia con el tema? |
|---|---|---|---|
| Adoptree | degradado `#02272D`, `#10484C`, `#2F7070` | `#FF8A1F` | La portada no |
| Emax | luz violeta `#9A4FC4` a `#1C0A24` | `#E3B4F5` | La portada no |
| YouDrive | `--lima` | `--ydb` | Sí: lima en claro, casi negra con título lima en oscuro |
| Emacommerce | `#1A4DFF` | `#FFFFFF` | La portada no |

Contraste ya calculado sobre 26 pares: el texto normal pasa 4.5:1. El único ajustado es el nombre azul sobre la portada clara (3.36:1), válido solo por ser texto grande.

### Tipografía e imágenes

- **Mona Sans:** el `woff2` variable del canvas (98 KB) en `src/assets/fonts/`, con la API de fuentes de Astro y precarga.
- **Imágenes:** los 19 archivos que usa el canvas ya están en `src/assets/`, en carpetas por proyecto, y se sirven con `<Image>`, que genera tamaños y evita saltos de layout. `sharp` ya está instalado.
- **Avatares:** `dia`, `noche`, `adoptree`, `emax` y `azul` (Emacommerce). YouDrive lleva el auto en lugar del avatar.
- **Límite conocido:** las capturas miden entre 630 y 1376 px de ancho. A todo el ancho se verán algo blandas en pantallas grandes o de alta densidad; se arregla solo con capturas nuevas.

### Archivos

```text
src/
  assets/            fuente, avatares y capturas
  layouts/Layout.astro       head, SEO, tema
  components/
    Logo.astro               nuevo
    ThemeToggle.astro        nuevo
    Header.astro             reescrito: variante inicio y variante caso
    Footer.astro             reescrito (solo inicio, como el canvas)
    Hero.astro               reemplaza a Section
    Proyects.astro           reescrito: Adoptree destacado con pipeline
    ProyectCard.astro        reemplaza a ContentProyectsPreview
    Experience.astro         reescrito
    Skills.astro             reescrito: de 708 líneas de SVG a una lista <dl>
    Contact.astro            reescrito
    CaseHero.astro           nuevo: título, bajada, botón, imagen y ficha
    CaseRow.astro            nuevo: fila título + contenido
    CaseNext.astro           nuevo: "Siguiente proyecto" y mail
    Pipeline.astro           nuevo: pasos con flecha (inicio, YouDrive, Emacommerce)
  pages/                     las cinco actuales, reescritas
```

**Se borran:** `AboutProyect`, `BackyFront`, `Card`, `Carrousel`, `ContentProyectsPreview`, `ExtraContent`, `MiAporte`, `Microservice`, `ProyectSkills`, `Section`, los cuatro `src/utils/content*.ts`, `interfaces.ts`, `public/igrowker.png` y `public/innevo.svg`.

**El contenido pasa a vivir en cada página.** Cada caso tiene secciones distintas y sus textos se usan una sola vez; un tipo común obligaría a volver a los campos opcionales de hoy. Lo repetido queda en los componentes `Case*`. El diagrama de servicios de Emax y la lista de endpoints de Emacommerce se usan una vez, así que quedan en su página.

## 5. Fases

Rama `rediseno`, un commit por fase como mínimo y un solo merge al final, para que producción nunca muestre los dos diseños mezclados.

### Fase 0. Preparación
- [x] Decisiones cerradas.
- [x] Rama `rediseno`.
- [x] Fuente e imágenes del canvas en `src/assets/`, con checksum verificado.

### Fase 1. Base
- [x] Tokens, tipografía, foco visible y `prefers-reduced-motion` en `global.css`; quitar las animaciones viejas.
- [x] `Layout.astro`: `lang="es"`, descripción por página, canonical, Open Graph y script de tema. Definir `site` en `astro.config.mjs`.
- [x] `Logo`, `ThemeToggle`, `Header` y `Footer`.
- [x] Favicon: la foto de perfil de GitHub, como antes del rediseño (no el logo "ec" del canvas).

**Listo cuando:** el tema cambia, persiste al recargar y al navegar, y no hay destello.

### Fase 2. Inicio
- [x] `Hero`: nombre, rol, avatar por tema y lista de enlaces.
- [x] `Pipeline` y `Proyects`: Adoptree con el pipeline de seis pasos, Emax y YouDrive en dos columnas, Emacommerce azul a lo ancho. Las cuatro con "Ver el caso" y el enlace a la app o a la documentación.
- [x] `Experience`, `Skills` y `Contact`.
- [x] Anclas nuevas: `#proyectos`, `#experiencia`, `#herramientas`, `#contacto`.

Dos ajustes sobre el canvas: entre 900 y 1435 px el avatar se achica para que los enlaces laterales entren, y por debajo de 352 px los títulos de sección bajan de 44 px.

**Listo cuando:** coincide con "Inicio" e "Inicio en el celular" en ambos temas.

### Fase 3. Caso Adoptree
- [x] `CaseHero`, `CaseRow` y `CaseNext`, que después usan los otros casos.
- [x] Captura sobre naranja, CI/CD, dos entornos y monitoreo.
- [x] "Todos los proyectos" enlaza a `/#proyectos`.

Salen de la página, porque el canvas no los incluye: el diagrama entidad-relación, el carrusel, los logos de tecnologías y los paneles de Loki, cAdvisor y Vercel Analytics.

**Listo cuando:** coincide con "Adoptree" en ambos temas.

### Fase 4. Emax, YouDrive y Emacommerce
- [x] **Emax Peluquería:** tienda sobre lila, origen del proyecto, diagrama "Cinco servicios, una sola entrada" y el servicio de tokens separado. El diagrama se apila en el celular.
- [x] **YouDrive:** auto con sombra en la portada, dos capturas, "Mi parte en el equipo" y los filtros de publicación en cuatro pasos.
- [x] **Emacommerce:** Swagger sobre celeste, endpoints por grupo, acceso según el rol y publicación en Docker Hub.
- [x] "Siguiente proyecto" en círculo: Adoptree, Emax, YouDrive, Emacommerce, Adoptree.

Salen de estas páginas, porque el canvas no los incluye: diagramas entidad-relación, logos de tecnologías, la captura del chat de YouDrive y los enlaces a los repositorios de cada microservicio de Emax (queda el principal).

**Listo cuando:** coinciden con la página "Proyectos" del canvas en ambos temas.

### Fase 5. Limpieza
- [x] Borrar los archivos de la sección 4 y buscar referencias a ellos.
- [x] Actualizar `CLAUDE.md` y `AGENTS.md`, que describen la arquitectura vieja, y reemplazar el `README.md` de plantilla.
- [x] Imagen al compartir de 1200×630 a partir de "Vista previa al compartir".

**Listo cuando:** `git grep` no encuentra `7456FF`, `Carrousel` ni `ClientRouter` fuera de este plan.

### Fase 6. Verificación
- [x] `pnpm build` sin errores de tipos.
- [x] Las cinco páginas de 320 a 1920 px, en claro y oscuro, comparadas con el canvas.
- [x] Recorrido completo por teclado, y zoom al 200 % y 400 % sin scroll horizontal.
- [x] Lighthouse: accesibilidad y SEO 100 en las cinco páginas; rendimiento móvil en inicio y Adoptree, 90 o más.
- [x] Enlaces externos. LinkedIn bloquea las consultas automáticas y se prueba a mano.

### Fase 7. Revisión de código
Con las skills `astro`, `accessibility`, `seo` y `tailwind-css-patterns`.

- [x] Tailwind limitado a `src/`: las skills y los docs del repo sumaban 20 KB de clases sin uso.
- [x] Colores de proyecto, margen lateral y alto de sección como tokens, en lugar de valores repetidos.
- [x] La bajada de cada caso se escribe una vez y sirve también de descripción para buscadores.
- [x] Enlace "Saltar al contenido" para teclado.
- [x] Tamaños del avatar ajustados a celulares.
- [x] Datos estructurados de persona en el inicio.
- [x] Página 404 propia (no está en el canvas): los anteojos del logo enfocan un 404 borroso.

### Fase 8. Salida
- [ ] Preview de Vercel revisada por vos, incluido el enlace de LinkedIn.
- [ ] Merge y control de `portafolio.emacuello.dev`.

**Vuelta atrás:** volver al despliegue anterior desde Vercel.

## 6. Riesgos

| Riesgo | Cómo se maneja |
|---|---|
| Se descargan los dos avatares (día y noche) | `loading="lazy"` en ambos: el oculto no se pide. Medir el efecto en LCP |
| En el celular, el menú solo muestra Contacto y el tema | Es lo que define el canvas; las secciones se alcanzan con scroll |
| Enlaces viejos a `/#proyects` | Abren el inicio sin saltar a la sección. Se acepta |

## 7. Fuera de alcance

- Subir la portada de LinkedIn, el banner de GitHub y la foto de perfil: se exportan del canvas y los cargás vos.
- `contacto.emacuello.dev`, blog, versión en inglés y CMS.
