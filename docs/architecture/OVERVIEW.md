# Arquitectura

## Visión general

La plataforma es un sitio completamente estático generado con Astro y TypeScript. El contenido se define en Markdown/YAML, se valida en tiempo de build y se publica como HTML, CSS y JavaScript mínimo.

```text
Contenido Markdown/YAML
        │
        ▼
Astro + colecciones + Zod
        │
        ├── Páginas estáticas
        ├── search-index.json
        └── HTML/CSS/JS mínimo
        │
        ▼
GitHub Actions → GitHub Pages
```

No hay backend, base de datos, autenticación, analítica externa ni API de YouTube obligatoria.

## Stack

| Componente | Versión |
| ---------- | ------: |
| Astro      |   7.5.2 |
| TypeScript |   6.0.3 |
| Vitest     |   5.1.2 |
| Playwright |  1.66.0 |
| axe-core   |  4.14.1 |
| ESLint     | 10.17.0 |
| Prettier   |  3.10.3 |

Node.js `>=22.23.4`; CI con Node 24.

## Configuración

- `src/config/project.ts`: identidad, URLs y valores del proyecto.
- `src/config/institutional.ts`: enlaces secundarios, columnas, redes y logos del pie institucional.
- `astro.config.ts`: importa `site` y `base` desde la configuración centralizada.
- `site: 'https://ule-iaygd.github.io'`
- `base: '/ia-en-un-minuto/'`
- `output: 'static'`

## Rutas

| Ruta                      | Contenido                   |
| ------------------------- | --------------------------- |
| `/`                       | Página principal            |
| `/videos/`                | Catálogo                    |
| `/videos/[slug]/`         | Detalle del vídeo           |
| `/colectivos/`            | Índice de colectivos        |
| `/colectivos/[audience]/` | Página de colectivo         |
| `/tematicas/`             | Índice de temáticas         |
| `/tematicas/[group]/`     | Página de grupo temático    |
| `/tematicas/[category]/`  | Página de categoría         |
| `/guias/`                 | Guías institucionales       |
| `/search-index.json`      | Índice estático de búsqueda |
| `/404`                    | Página de error             |

## Modelo de contenido

- `src/content/videos/*.md`: un fichero por vídeo con frontmatter YAML.
- `src/content/audiences.json`: colectivos.
- `src/content/category-groups.json`: grupos temáticos.
- `src/content/categories.json`: categorías, con referencia al grupo.
- `src/content.config.ts`: colecciones y loaders de Astro.
- `src/schemas/`: esquemas Zod de vídeo y taxonomías.

Estados:

| Estado      | Página individual               | Catálogo/búsqueda/inicio |
| ----------- | ------------------------------- | ------------------------ |
| `draft`     | Solo en desarrollo (demo local) | No                       |
| `published` | Sí                              | Sí                       |
| `archived`  | Sí, con aviso                   | No                       |

Los borradores se excluyen del build de producción. Una prueba sobre `dist/` verifica que no se filtran ni sus páginas ni sus miniaturas: `scripts/remove-draft-assets.mjs` retira del artefacto las miniaturas usadas solo por borradores y `scripts/check-no-drafts.mjs` comprueba slugs y miniaturas.

## Rutas, base y verificación de enlaces

- `astro.config.ts` usa `output: 'static'`, `trailingSlash: 'always'`, `site` y `base` importados de `src/config/project.ts`.
- Las rutas internas y los assets se construyen con `withBase()` (`src/utils/url.ts`), que usa `import.meta.env.BASE_URL`.
- `scripts/check-links.mjs` recorre `dist/` y verifica:
  - que los enlaces y recursos locales existen bajo el `base` configurado;
  - que no hay rutas absolutas fuera de `base`;
  - que no hay recursos externos en HTML/CSS ni iframes en el HTML estático, incluyendo `src`, `poster`, `srcset`, `imagesrcset`, `data` de `object`, recursos de `<link>` y `url()`/`@import` en CSS;
  - que `dist/search-index.json` existe y es un array JSON válido.
- El script se ejecuta en CI después del build (`npm run check:links`). Las anclas generadas por JavaScript se notifican como aviso, no como error, porque el HTML estático no siempre las contiene.

## Proveedores audiovisuales

- `src/providers/types.ts`: interfaz común.
- `src/providers/youtube.ts`: YouTube con `youtube-nocookie.com`, sin API y sin autoplay.
- `src/providers/html5.ts`: vídeo HTML5 con `preload="none"`.
- `src/providers/registry.ts`: registro y lista de proveedores autorizados.
- `src/components/VideoPlayer.astro`: fachada de privacidad; el reproductor se carga solo tras una acción afirmativa.

Añadir PeerTube o un proveedor institucional requiere un nuevo módulo y una entrada en el registro, sin reescribir las páginas.

## Búsqueda y filtros

- `src/utils/search.ts`: normalización, puntuación, filtros, ordenación y parámetros de URL.
- `src/utils/search-index.ts`: construcción del índice.
- `src/pages/search-index.json.ts`: endpoint estático.
- `src/scripts/search.ts`: mejora progresiva en el catálogo.
- El índice solo contiene vídeos publicados en producción; en desarrollo incluye borradores para la demo.

## Estilos y accesibilidad

- `src/styles/tokens.css`: variables de color, tipografía, espaciado, bordes, tamaños y foco.
- `src/styles/global.css`: estilos globales y componentes.
- Sin fuentes, iconos ni imágenes externas.
- HTML semántico, enlace de salto, foco visible y `prefers-reduced-motion`.

## Identidad visual institucional

- La cabecera y el pie reproducen el estilo del portal institucional <https://ia.unileon.es/>.
- Copia de referencia del portal institucional consultada fuera de este repositorio; no forma parte del proyecto.
- Recursos copiados sin modificar: escudo de la ULE, logo EURECA-PRO, iconos de las columnas del pie, logos institucionales y fuente de iconos sociales.
- Ubicaciones: `public/images/branding/` y `src/assets/fonts/`.
- No se cargan fuentes ni recursos desde CDN externos. La tipografía institucional usa Open Sans con fallback local del sistema.
- Los originales del portal institucional se conservan fuera de este repositorio.

### Licencias y titularidad de recursos

- Los recursos de branding copiados del portal institucional están pendientes de validación institucional y no se relicencian desde este repositorio.
- Los logos de terceros del pie (EURECA-PRO, Crusoe, Universia, Digis3, Compostela, HR Excellence) mantienen las condiciones de sus titulares.
- La fuente de iconos sociales (Socicon) se conserva localmente; debe verificarse su licencia antes de publicar.
- Las miniaturas de YouTube son copias locales de `https://i.ytimg.com/vi/<ID>/maxresdefault.jpg`; su publicación requiere autorización (PROJ-D-06).
- La propuesta de licencias del código, la documentación y los materiales educativos está en `docs/decisions/ADR-0004-licencias-propuestas.md` y no se aplica hasta su aprobación.

## Decisiones

- `docs/decisions/ADR-0001-arquitectura-general.md`
- `docs/decisions/ADR-0002-contenidos-y-taxonomias.md`
- `docs/decisions/ADR-0003-proveedores-y-privacidad.md`
