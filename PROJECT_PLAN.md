# Plan del proyecto — IA en la ULE en un minuto

- **Versión:** 0.1 (Fase 0)
- **Fecha:** 2026-12-17
- **Estado:** Documento histórico de planificación de la Fase 0. La primera iteración local y la preparación para publicación se registran en `docs/PROJECT_STATUS.md`. Las afirmaciones sobre «no implementado» describen el estado de la Fase 0, no el actual. Los identificadores `PLAN-D-xx` son decisiones históricas de este plan y no deben confundirse con `PROJ-D-xx` ni `RUN-D-xxxx`.
- **Fuente de verdad:** `PROMPT.md`.
- **Repositorio local:** directorio local del proyecto (ruta personal no versionada)
- **Repositorio remoto previsto:** `https://github.com/ULE-IAyGD/ia-en-un-minuto` (no existe en la fecha de este plan).
- **Web prevista:** `https://ule-iaygd.github.io/ia-en-un-minuto/` (no disponible en la fecha de este plan).

> **Nota de ejecución (2026-12-17):** por instrucción humana se ha generado una primera iteración funcional local a partir de `PROMPT.md`. No se ha creado el repositorio remoto, no se ha habilitado GitHub Pages y no se ha publicado nada. La auditoría de esta iteración se ha diferido a una segunda iteración.

> Este documento planifica. No crea el repositorio remoto y no publica contenidos. Cualquier operación remota requiere autorización expresa.

## 1. Identificación del proyecto

```yaml
project:
  name: IA en la ULE en un minuto
  short_name: IA en un minuto
  subtitle: Microformación en inteligencia artificial
  repository: ia-en-un-minuto
  organization: ULE-IAyGD
  repository_url: https://github.com/ULE-IAyGD/ia-en-un-minuto
  website_url: https://ule-iaygd.github.io/ia-en-un-minuto/
  institutional_url: https://ia.unileon.es/
  language: es
  visibility: public
  responsible_unit: Área de Inteligencia Artificial y Gobierno del Dato
  institution: Universidad de León
```

La información anterior deberá centralizarse en `src/config/project.ts` y consumirse desde la aplicación, la configuración de Astro y los scripts de documentación, evitando duplicidades.

## 2. Resumen ejecutivo

La Fase 0 ha analizado los requisitos, la documentación oficial, la arquitectura candidata, los riesgos, la integración institucional y los criterios de aceptación. El resultado es una propuesta de plataforma completamente estática basada en Astro y TypeScript, con contenidos en Markdown/YAML validados mediante colecciones y esquemas Zod, búsqueda y filtrado locales, abstracción de proveedores audiovisuales con fachada de privacidad, despliegue en GitHub Pages y cadena de calidad/seguridad en GitHub Actions.

No se ha implementado código. No se ha creado el repositorio remoto. No se han realizado operaciones de escritura sobre GitHub. La organización `ULE-IAyGD` existe, pero en la fecha de comprobación no dispone de repositorios públicos ni privados visibles y no existe un repositorio `.github` de organización. El repositorio previsto y su web devuelven `404`.

La skill `ai-process-audit` y el agente `process-auditor` están disponibles en `.opencode/`. Por instrucción humana, la auditoría de la primera iteración se ha diferido a una segunda iteración; el procedimiento está documentado en `docs/audits/README.md`.

## 3. Alcance

### 3.1. Dentro del alcance

- Plataforma web pública, estática y accesible de microformación.
- Catálogo de vídeos de aproximadamente un minuto.
- Páginas de colectivos, temáticas y vídeos individuales con URL permanente.
- Buscador y filtros locales con estado en la URL.
- Abstracción de proveedores audiovisuales: YouTube y vídeo HTML5 inicialmente.
- Fachada de privacidad: sin conexiones externas antes de una acción afirmativa.
- Gestión editorial separada de la implementación.
- Validación de contenidos y metadatos.
- Pruebas unitarias, funcionales y de accesibilidad.
- Documentación técnica y editorial en español.
- Integración continua, análisis de seguridad, SBOM y despliegue en GitHub Pages.
- Propuestas editoriales iniciales en estado `draft`.
- Auditorías por fase y ADR.

### 3.2. Fuera del alcance

- Backend, base de datos, autenticación o cuentas de usuario.
- Analítica externa, cookies no esenciales o perfilado.
- API de YouTube como dependencia obligatoria.
- Alojamiento o transcodificación de vídeos en GitHub.
- Creación o reinterpretación de logotipos institucionales.
- Publicación de contenidos, creación del repositorio remoto o cambios en la organización sin autorización expresa.
- Producción audiovisual completa de los 30 vídeos.
- Selección definitiva de licencias sin autorización institucional.

## 4. Requisitos y principios

La trazabilidad completa se mantiene en `docs/REQUIREMENTS_TRACEABILITY.md`. Los principios rectores son:

- IA para las personas.
- Conocimiento abierto.
- Soberanía digital.
- Independencia tecnológica.
- Privacidad desde el diseño y por defecto.
- Seguridad desde el diseño.
- Accesibilidad.
- Transparencia.
- Reutilización.
- Supervisión humana.
- Pensamiento crítico.
- Responsabilidad institucional.
- Simplicidad y sostenibilidad tecnológica.

Criterios no negociables:

- La plataforma debe ser completamente estática.
- No debe depender de servicios comerciales innecesarios.
- No debe cargar reproductores externos ni establecer conexiones con YouTube durante la carga inicial.
- Los borradores no deben aparecer en la web pública.
- El repositorio será público: ningún material confidencial, dato personal o contenido no autorizado debe versionarse.
- No se inventarán vídeos publicados, identificadores de YouTube, fechas, referencias ni enlaces.
- Las operaciones remotas y la publicación requieren autorización expresa.

## 5. Arquitectura propuesta

### 5.1. Visión general

```text
┌─────────────────────────────────────────────────────────────┐
│ Contenido editorial                                         │
│ Markdown por vídeo + metadatos YAML                         │
│ Taxonomías en JSON/YAML (colectivos, grupos, categorías)    │
└──────────────────────────┬──────────────────────────────────┘
                           │ build time
                           ▼
┌─────────────────────────────────────────────────────────────┐
│ Astro 7 + TypeScript                                        │
│ - Colecciones de contenido + esquemas Zod                   │
│ - Validación de referencias, estados y campos obligatorios  │
│ - Generación estática de páginas y de search-index.json     │
│ - Componentes institucionales y VideoPlayer con fachada     │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTML, CSS, JS mínimo, JSON local
                           ▼
┌─────────────────────────────────────────────────────────────┐
│ Navegador                                                   │
│ - Catálogo y páginas estáticas                              │
│ - Búsqueda/filtros locales (sin servicios externos)         │
│ - Reproductor cargado solo tras acción afirmativa           │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│ GitHub Actions → GitHub Pages                               │
│ - Calidad, pruebas, accesibilidad, seguridad y SBOM         │
│ - Despliegue solo tras superar los gates obligatorios       │
└─────────────────────────────────────────────────────────────┘
```

No hay backend, base de datos, autenticación ni analítica externa. La única conexión externa prevista en tiempo de ejecución es la del proveedor audiovisual, y solo después de una acción afirmativa del usuario.

### 5.2. Stack y versiones propuestas

Versiones comprobadas en el registro de npm el 2026-12-17. Se fijarán versiones exactas y lockfile en la Fase 1; cualquier actualización mayor requerirá revisión y auditoría.

| Componente            |                  Versión propuesta | Observaciones                                                                              |
| --------------------- | ---------------------------------: | ------------------------------------------------------------------------------------------ |
| Astro                 |                              7.5.2 | Requiere Node `>=22.23.4` y npm `>=9.6.5`. Usa Vite `^8.4.2`.                              |
| TypeScript            |                              6.0.3 | No se propone 7.0.2: `@astrojs/check@0.9.12` declara compatibilidad con TypeScript `^5.0.0 |     | ^6.0.0`. |
| @astrojs/check        |                             0.9.12 | Comprobación de tipos de Astro.                                                            |
| Vitest                |                              5.1.2 | Compatible con Vite 8.                                                                     |
| @playwright/test      |                             1.66.0 | Pruebas funcionales y base para axe.                                                       |
| axe-core              |                             4.14.1 | Pruebas automatizadas de accesibilidad.                                                    |
| @axe-core/playwright  |                             4.14.1 | Integración con Playwright.                                                                |
| ESLint                |                            10.17.0 | Configuración plana.                                                                       |
| eslint-plugin-astro   |                              3.2.3 | Compatible con ESLint 10.                                                                  |
| typescript-eslint     |                             8.76.0 | Compatible con TypeScript `<6.1.0`.                                                        |
| Prettier              |                             3.10.3 | Formato.                                                                                   |
| prettier-plugin-astro |                              1.1.2 | Formato de Astro.                                                                          |
| Node.js               | 24 en CI; `>=22.23.4` en `engines` | El entorno local dispone de Node v22.23.5.                                                 |
| npm                   |            10.9.9 local; `>=9.6.5` | Incluye `npm sbom` con formatos CycloneDX y SPDX.                                          |

No se propone framework de UI (React, Vue, Svelte, etc.). La interactividad se implementará con TypeScript y módulos nativos de Astro, reduciendo dependencias y JavaScript enviado al cliente.

### 5.3. Decisiones arquitectónicas

1. **Sitio estático con Astro.** Astro genera HTML estático por defecto y ofrece colecciones de contenido con validación Zod, lo que encaja con los requisitos de contenido estructurado, rendimiento, accesibilidad y despliegue en GitHub Pages.
2. **Un fichero Markdown por vídeo.** Se evita un único JSON de gran tamaño. Los metadatos van en frontmatter YAML y el cuerpo Markdown contiene objetivo, idea principal, transcripción, referencias y recursos.
3. **Taxonomías como datos.** Colectivos, grupos temáticos y categorías se almacenan en colecciones de contenido independientes. Añadir o modificar una taxonomía no requiere modificar componentes.
4. **Validación en build time.** Los esquemas Zod y las referencias entre colecciones validan los contenidos durante el build. Los scripts editoriales añaden comprobaciones de unicidad, secciones obligatorias, ficheros locales y ausencia de HTML/JS no permitido.
5. **Búsqueda local.** Se genera un `search-index.json` estático en el build. El cliente lo carga solo cuando el usuario interactúa con el buscador o los filtros. No se usa Pagefind, Algolia ni servicios externos.
6. **Abstracción de proveedores.** Un registro de proveedores implementa YouTube y HTML5 inicialmente. El componente `VideoPlayer` consume la interfaz común; añadir PeerTube o un proveedor institucional no requiere reescribir la plataforma.
7. **Fachada de privacidad.** La página muestra miniatura local, aviso y enlace externo. El reproductor solo se carga tras una acción afirmativa. YouTube se incrusta mediante `youtube-nocookie.com`, sin API y sin autoplay.
8. **Configuración centralizada.** `src/config/project.ts` contiene la identidad y las URLs. `astro.config.ts` importa `site` y `base` desde esa configuración para evitar duplicidades.
9. **Sin terceros innecesarios.** Fuentes, iconos, miniaturas y estilos son locales. No hay CDN, analítica, cookies ni servicios de autenticación.
10. **GitHub Actions oficiales.** Se priorizan acciones oficiales de GitHub (`actions/*`) pinneadas a SHA completo. Cualquier acción de terceros requerirá justificación y revisión.

### 5.4. Configuración de Astro y GitHub Pages

Valores previstos, tomados de `PROMPT.md`:

```ts
// astro.config.ts (propuesto)
import { defineConfig } from 'astro/config';
import { project } from './src/config/project';

export default defineConfig({
  site: 'https://ule-iaygd.github.io',
  base: '/ia-en-un-minuto/',
  output: 'static',
});
```

> Desviación menor respecto a la estructura de `PROMPT.md`: se propone `astro.config.ts` en lugar de `astro.config.mjs` para importar la configuración tipada y centralizada. Si se prefiere mantener `.mjs`, se documentará la alternativa y se añadirá una prueba de consistencia entre ambas fuentes. Esta decisión se registrará en el ADR correspondiente.

En Fase 7 se comprobará que el repositorio y GitHub Pages existen y que se dispone de permisos antes de configurar el despliegue. No se asume disponibilidad de permisos.

### 5.5. Rutas previstas

| Ruta                      | Contenido                                               | Fase |
| ------------------------- | ------------------------------------------------------- | ---- |
| `/`                       | Página principal                                        | 3    |
| `/videos/`                | Catálogo completo                                       | 3    |
| `/videos/[slug]/`         | Página individual del vídeo                             | 3–4  |
| `/colectivos/`            | Índice de colectivos                                    | 3    |
| `/colectivos/[audience]/` | Página de colectivo                                     | 3    |
| `/tematicas/`             | Índice de temáticas                                     | 3    |
| `/tematicas/[group]/`     | Página de grupo temático                                | 3    |
| `/tematicas/[category]/`  | Página de categoría                                     | 3    |
| `/guias/`                 | Guías institucionales (URLs pendientes de autorización) | 3    |
| `/404`                    | Página de error                                         | 1    |
| `/search-index.json`      | Índice estático de búsqueda (solo publicados)           | 3    |

El modo de demostración local se habilitará únicamente en desarrollo y mostrará un aviso visible. No generará rutas ni contenidos ficticios en el build de producción.

### 5.6. Modelo de contenido

#### Vídeo

| Campo             | Tipo           | Obligatorio     | Validación                                             |
| ----------------- | -------------- | --------------- | ------------------------------------------------------ |
| `id`              | string         | Sí              | Único, minúsculas, dígitos y guiones.                  |
| `slug`            | string         | Sí              | Único, seguro para URL, sin barras.                    |
| `title`           | string         | Sí              | Longitud razonable; sin HTML.                          |
| `description`     | string         | Sí              | Texto breve; sin HTML.                                 |
| `provider`        | string         | Sí              | Debe existir en el registro de proveedores.            |
| `videoId`         | string \| null | Según proveedor | YouTube: 11 caracteres válidos.                        |
| `videoUrl`        | string \| null | Según proveedor | HTML5: URL HTTPS validada o ruta local autorizada.     |
| `durationSeconds` | number         | Sí              | Entero positivo.                                       |
| `audiences`       | referencia[]   | Sí              | Al menos un colectivo existente.                       |
| `categories`      | referencia[]   | Sí              | Al menos una categoría existente.                      |
| `tags`            | string[]       | No              | Sin HTML; normalizadas.                                |
| `level`           | enum           | Sí              | `basic`, `intermediate`, `advanced`.                   |
| `language`        | string         | Sí              | Inicialmente `es`; validada contra idiomas soportados. |
| `publicationDate` | fecha \| null  | Según estado    | Obligatoria para `published` y `archived`.             |
| `lastReviewDate`  | fecha \| null  | Según estado    | Obligatoria para `published` y `archived`.             |
| `featured`        | boolean        | No              | Por defecto `false`.                                   |
| `status`          | enum           | Sí              | `draft`, `published`, `archived`.                      |
| `thumbnail`       | string \| null | Según estado    | Ruta local; obligatoria para publicado/archivado.      |
| `aiAssisted`      | boolean        | No              | Por defecto `false`.                                   |
| `aiDisclosure`    | string \| null | No              | Texto de transparencia cuando corresponda.             |
| `relatedVideos`   | referencia[]   | No              | Referencias a otros vídeos.                            |
| `guideIds`        | string[]       | No              | Guías institucionales existentes en configuración.     |

El cuerpo Markdown deberá contener, para contenidos publicados, las secciones:

- `## Objetivo de aprendizaje`
- `## Idea principal`
- `## Transcripción`
- `## Referencias`
- `## Recursos complementarios`

Los borradores podrán usar `Pendiente` en las secciones que aún no estén completas.

#### Taxonomías

- `src/content/audiences/*.json`: `id`, `name`, `description`, `order`.
- `src/content/category-groups/*.json`: `id`, `name`, `description`, `order`.
- `src/content/categories/*.json`: `id`, `name`, `description`, `group` (referencia), `order`.

Colectivos iniciales: docentes, investigadores, estudiantes, personal técnico/de gestión/administración y servicios, comunidad universitaria.

Grupos temáticos y categorías iniciales:

| Grupo                                     | Categorías iniciales                                                                                                                                                                   |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fundamentos                               | Inteligencia artificial; inteligencia artificial generativa; modelos de lenguaje; capacidades y limitaciones.                                                                          |
| Uso de la inteligencia artificial         | Ingeniería de prompts; herramientas; productividad; automatización; pensamiento crítico; verificación de información.                                                                  |
| Inteligencia artificial en la Universidad | Docencia; investigación; aprendizaje; gestión universitaria; evaluación; integridad académica.                                                                                         |
| Seguridad y gobernanza                    | Seguridad; privacidad; protección de datos; ética; regulación; Reglamento Europeo de Inteligencia Artificial; transparencia; supervisión humana; gobierno del dato.                    |
| Soberanía digital                         | IA soberana; modelos locales; modelos de pesos abiertos; infraestructuras propias; independencia tecnológica.                                                                          |
| Inteligencia artificial agéntica          | Agentes de inteligencia artificial; sistemas multiagente; herramientas y permisos; automatización mediante agentes; riesgos de la autonomía; supervisión humana; seguridad de agentes. |

#### Estados y visibilidad

| Estado      | Página individual                 | Catálogo/búsqueda/inicio | Requisitos                                                |
| ----------- | --------------------------------- | ------------------------ | --------------------------------------------------------- |
| `draft`     | No en producción; solo demo local | No                       | Puede tener campos incompletos.                           |
| `published` | Sí                                | Sí                       | Metadatos y secciones completos.                          |
| `archived`  | Sí, con aviso de archivado        | No                       | Conserva URL permanente; excluido de listados y búsqueda. |

La política de archivado se propone como decisión editorial pendiente de confirmación.

### 5.7. Componentes y módulos previstos

- `src/layouts/BaseLayout.astro`: estructura HTML, metadatos, idioma, enlace de salto, cabecera y pie.
- `src/components/SiteHeader.astro`, `SiteFooter.astro`, `Breadcrumbs.astro`, `SkipLink.astro`.
- `src/components/VideoCard.astro`, `VideoGrid.astro`, `AudienceBadge.astro`, `CategoryNav.astro`, `TagList.astro`.
- `src/components/SearchControls.astro`: formulario accesible con búsqueda, filtros y orden.
- `src/components/VideoPlayer.astro`: fachada de privacidad y carga diferida.
- `src/components/ShareButton.astro`: compartir enlace mediante Web Share API o copia al portapapeles, con alternativa accesible.
- `src/providers/types.ts`, `src/providers/registry.ts`, `src/providers/youtube.ts`, `src/providers/html5.ts`.
- `src/utils/content.ts`: filtros de estado y consultas.
- `src/utils/search.ts`: normalización, tokenización, puntuación y filtros puros.
- `src/utils/url.ts`: validación de URLs, rutas base y parámetros.
- `src/utils/dates.ts`, `src/utils/slug.ts`.
- `src/scripts/search.ts`: mejora progresiva del formulario y estado en la URL.
- `src/pages/search-index.json.ts`: endpoint estático del índice.
- `src/styles/tokens.css`, `src/styles/global.css`: variables y estilos base.
- `src/config/project.ts`, `src/config/site.ts`, `src/config/guides.ts`.
- `src/schemas/video.ts`, `src/schemas/taxonomy.ts`, `src/schemas/common.ts`.
- `src/content.config.ts`: definición de colecciones y carga de esquemas.

### 5.8. Búsqueda y filtros

- El índice incluye solo vídeos `published`.
- Campos indexados: título, descripción, cuerpo Markdown (objetivo, idea principal y transcripción), etiquetas, colectivos y categorías.
- Normalización: minúsculas, eliminación de diacríticos, colapso de espacios y eliminación de signos Markdown.
- Puntuación simple: coincidencias en título con mayor peso; después etiquetas, descripción, colectivos/categorías y cuerpo. Sin dependencias externas.
- Filtros: colectivo, categoría, nivel, duración e idioma. Semántica propuesta: OR dentro de un mismo filtro, AND entre filtros distintos.
- Orden: fecha (descendente por defecto), título (ascendente) y duración (ascendente).
- Estado en URL mediante `URLSearchParams` (`q`, `audiencia`, `categoria`, `nivel`, `duracion`, `idioma`, `orden`). Se actualiza con `history.replaceState`.
- Accesibilidad: etiquetas explícitas, `aria-live` para el recuento de resultados, navegación por teclado, foco visible y mensajes de estado.
- Mejora progresiva: sin JavaScript, el catálogo muestra todos los vídeos publicados; el buscador y los filtros dinámicos requieren JavaScript y se documentará esta limitación.
- El índice se carga de forma diferida al enfocar el buscador o abrir los filtros, no durante la carga inicial.

### 5.9. Proveedores audiovisuales y privacidad

Interfaz propuesta:

```ts
export interface VideoProvider {
  id: string;
  label: string;
  supports(video: VideoData): boolean;
  validate(video: VideoData): ValidationResult;
  getEmbedUrl(video: VideoData): string | null;
  getExternalUrl(video: VideoData): string | null;
  renderKind: 'iframe' | 'video';
}
```

Comportamiento:

- La tarjeta y la página muestran miniatura local, título, duración y proveedor.
- Antes de cargar el reproductor se muestra el aviso aprobado en `PROMPT.md`.
- El botón de carga es un control accesible; tras la acción se inserta el iframe o el elemento `<video>`.
- YouTube usa `https://www.youtube-nocookie.com/embed/<id>` con `autoplay=0`; no se usa la API de YouTube.
- HTML5 usa `<video controls preload="none" poster="...">` con subtítulos locales cuando existan.
- Se ofrece enlace externo al proveedor y acceso a la transcripción.
- No se carga ningún recurso externo (iframe, imagen, fuente, script o API) durante la carga inicial.
- Validación estricta de identificadores y URLs; lista de proveedores autorizados.
- Limitaciones de GitHub Pages y de los proveedores se documentarán; no se afirmará que las medidas garantizan por sí mismas el cumplimiento del RGPD.

### 5.10. Accesibilidad

Referencia: WCAG 2.2 AA y requisitos aplicables al sector público.

- HTML semántico, un único `h1` por página y jerarquía de encabezados.
- Enlace de salto, landmarks, foco visible y navegación completa por teclado.
- Contraste adecuado mediante variables CSS y revisión automatizada/manual.
- Textos alternativos y miniaturas tratadas como decorativas cuando el título adyacente ya describe el contenido.
- Transcripciones y subtítulos cuando el proveedor lo permita.
- Diseño adaptable y objetivos táctiles suficientes.
- `prefers-reduced-motion` respetado.
- Mensajes de estado y recuentos de resultados anunciados con `aria-live`.
- Pruebas automatizadas con axe-core y Playwright; lista de comprobaciones manuales pendientes documentada.

### 5.11. Seguridad y cadena de suministro

- Validación de contenidos con Zod y scripts editoriales.
- Prevención de XSS: evitar `set:html` con datos no confiables; validar/rechazar HTML y JavaScript en Markdown; sanitizar si fuera necesario.
- Validación de URLs y lista de proveedores autorizados.
- Lockfile y `npm ci` para instalaciones reproducibles.
- Dependabot para npm y GitHub Actions.
- `npm audit` y revisión de dependencias en CI.
- SBOM con `npm sbom` (CycloneDX/SPDX) y artefacto en CI.
- Permisos mínimos en GitHub Actions; `contents: read` por defecto; `pages: write` e `id-token: write` solo en el job de despliegue.
- Acciones oficiales pinneadas a SHA completo; acciones de terceros solo con justificación.
- Sin secretos ni credenciales en el repositorio.
- CodeQL y revisión de dependencias cuando el repositorio esté disponible.
- Documentar que GitHub Pages no permite cabeceras HTTP personalizadas; la CSP, si se aplica, será mediante `<meta>` y con limitaciones.

### 5.12. Integración continua y despliegue

Flujos previstos:

- `.github/workflows/ci.yml`: instalación reproducible, formato, lint, comprobación de tipos, validación de contenidos, pruebas unitarias, pruebas funcionales, accesibilidad y build. Permisos `contents: read`.
- `.github/workflows/deploy.yml`: se ejecuta en `push` a `main` y `workflow_dispatch`; ejecuta las comprobaciones obligatorias, construye el sitio, sube el artefacto de Pages y despliega. Permisos: `contents: read`, `pages: write`, `id-token: write` en el job de despliegue; entorno `github-pages`.
- `.github/workflows/security.yml`: análisis de seguridad programado y en cambios relevantes; CodeQL, auditoría de dependencias y SBOM.
- `.github/dependabot.yml`: actualizaciones de npm y de GitHub Actions.
- Plantillas de issue/PR, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md` y `README.md` en Fase 7.

El despliegue solo se realizará después de superar las comprobaciones obligatorias. No se usarán acciones de terceros sin justificación; se priorizarán `actions/checkout`, `actions/setup-node`, `actions/upload-pages-artifact`, `actions/deploy-pages`, `actions/dependency-review-action` y `github/codeql-action`, pinneadas a SHA verificado.

### 5.13. Estructura del repositorio propuesta

```text
ia-en-un-minuto/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml
│   │   ├── deploy.yml
│   │   └── security.yml
│   ├── ISSUE_TEMPLATE/
│   ├── pull_request_template.md
│   └── dependabot.yml
├── public/
│   ├── images/
│   │   ├── branding/
│   │   └── videos/
│   ├── icons/
│   └── fonts/
├── src/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── content/
│   │   ├── videos/
│   │   ├── audiences/
│   │   ├── category-groups/
│   │   └── categories/
│   ├── content.config.ts
│   ├── config/
│   ├── providers/
│   ├── schemas/
│   ├── scripts/
│   ├── utils/
│   └── styles/
├── editorial/
│   ├── templates/
│   ├── sources/
│   ├── scripts/
│   ├── prompts/
│   ├── reviews/
│   └── README.md
├── scripts/
├── tests/
│   ├── unit/
│   ├── e2e/
│   └── a11y/
├── docs/
│   ├── architecture/
│   ├── editorial/
│   ├── deployment/
│   ├── privacy/
│   ├── security/
│   ├── accessibility/
│   ├── decisions/
│   └── audits/
├── AGENTS.md
├── PROJECT_PLAN.md
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
├── CHANGELOG.md
├── astro.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
├── eslint.config.js
├── .prettierrc
├── vitest.config.ts
├── playwright.config.ts
├── .nvmrc
└── .gitignore
```

Desviaciones y justificación:

- `astro.config.ts` en lugar de `astro.config.mjs`: configuración tipada y fuente única de verdad.
- `src/content.config.ts`: ubicación requerida por Astro 7 para definir colecciones.
- `src/content/audiences/`, `src/content/category-groups/`, `src/content/categories/`: taxonomías como datos editoriales, sin cambios en componentes.
- `src/schemas/`: esquemas compartidos y testeables.
- `src/providers/`: abstracción de proveedores.
- `src/scripts/`: lógica de cliente para búsqueda y mejora progresiva.
- `tests/unit/`, `tests/e2e/`, `tests/a11y/`: separación de pruebas.
- Ficheros de configuración de calidad (`tsconfig`, ESLint, Prettier, Vitest, Playwright) necesarios para los gates.

### 5.14. Licencias

La selección definitiva requiere autorización institucional. Se diferencian:

- Código fuente: MIT o Apache-2.0.
- Documentación técnica: a decidir.
- Materiales educativos, guiones, prompts y transcripciones: CC BY 4.0 o CC BY-SA 4.0.
- Recursos gráficos, logotipos, marcas y materiales de terceros: no aplicar licencia abierta automáticamente; verificar titularidad y autorización.
- Vídeos: licencia a decidir con el proveedor y la institución.

No se crearán ficheros `LICENSE` ni se aplicarán licencias hasta recibir autorización. Las decisiones se documentarán en `docs/decisions/`.

### 5.15. Plan editorial y contenidos iniciales

- Estructura `editorial/` para plantillas, fuentes, guiones, prompts y revisiones.
- Materiales de producción separados de los contenidos publicados.
- Solo se incorporarán al repositorio público materiales cuya publicación esté autorizada.
- No se almacenarán vídeos originales de gran tamaño en GitHub.
- Se generarán al menos 30 propuestas editoriales en estado `draft`, con campos de vídeo y fechas en `null` cuando no existan, sin identificadores ni referencias inventadas.
- Distribución propuesta (orientativa, pendiente de revisión editorial):

| Colectivo principal                                       | Propuestas |
| --------------------------------------------------------- | ---------: |
| Docentes                                                  |          7 |
| Investigadores                                            |          6 |
| Estudiantes                                               |          7 |
| Personal técnico, de gestión y administración y servicios |          5 |
| Comunidad universitaria                                   |          5 |
| **Total**                                                 |     **30** |

| Grupo temático                            | Propuestas |
| ----------------------------------------- | ---------: |
| Fundamentos                               |          4 |
| Uso de la inteligencia artificial         |          6 |
| Inteligencia artificial en la Universidad |          7 |
| Seguridad y gobernanza                    |          7 |
| Soberanía digital                         |          4 |
| Inteligencia artificial agéntica          |          2 |
| **Total**                                 |     **30** |

Cobertura temática obligatoria: uso responsable, docencia, investigación, estudiantes, privacidad, seguridad, protección de datos, pensamiento crítico, IA soberana, modelos locales, modelos de pesos abiertos, IA agéntica y supervisión humana.

Modo de demostración:

- Solo en desarrollo local.
- Muestra borradores con un aviso visible de demostración.
- El build de producción excluye siempre borradores y archivos de demostración.
- Una prueba automatizada verificará que ningún `slug` de borrador aparece en `dist/`.

## 6. Plan de ejecución por fases

Cada fase requerirá su propio plan detallado y su auditoría. Ninguna fase se iniciará sin autorización cuando implique cambios de alcance, operaciones remotas o publicación.

### Fase 0 — Análisis y planificación (completada)

**Objetivo:** analizar requisitos, documentación oficial, arquitectura, riesgos, integración institucional y criterios de aceptación.

**Entregables:**

- `PROJECT_PLAN.md`.
- `AGENTS.md`.
- `docs/REQUIREMENTS_TRACEABILITY.md`.
- `docs/PROJECT_STATUS.md`.
- `docs/audits/README.md`.
- `docs/audits/phase-0-audit.md`.
- `docs/decisions/README.md`.
- `docs/decisions/ADR-0001-arquitectura-general.md`.
- `docs/decisions/ADR-0002-contenidos-y-taxonomias.md`.
- `docs/decisions/ADR-0003-proveedores-y-privacidad.md`.

**Gate:** revisión humana de los documentos y autorización expresa para la Fase 1.

### Fase 1 — Infraestructura

**Objetivo:** inicializar Astro, dependencias, estructura y herramientas de calidad.

**Tareas previstas:**

1. Crear `package.json` con `engines`, scripts y versiones exactas; generar `package-lock.json`.
2. Configurar `astro.config.ts`, `tsconfig.json`, `.nvmrc`, `.gitignore`, `.editorconfig`.
3. Configurar ESLint 10 con `eslint-plugin-astro` y `typescript-eslint`.
4. Configurar Prettier con `prettier-plugin-astro`.
5. Configurar Vitest y Playwright; añadir axe-core y @axe-core/playwright.
6. Crear `src/config/project.ts`, `src/config/site.ts`, `src/config/guides.ts`.
7. Crear `src/content.config.ts` y los esquemas iniciales de vídeo y taxonomías.
8. Crear `BaseLayout`, página inicial mínima, 404 y estilos base con variables CSS.
9. Crear scripts `check`, `lint`, `format:check`, `test`, `test:e2e`, `validate:content`, `build`, `sbom`.
10. Añadir pruebas unitarias de humo, prueba de build y prueba e2e mínima.
11. Verificar ausencia de peticiones externas en la carga inicial.

**Criterios de aceptación:**

- `npm ci` reproducible.
- `npm run check`, `npm run lint`, `npm run format:check`, `npm test` y `npm run build` pasan.
- No hay secretos ni credenciales.
- No hay peticiones externas en la carga inicial.
- El lockfile está versionado.

**Riesgos:** incompatibilidad de versiones; cambios de API de Astro 7; configuración de TypeScript 6 con el ecosistema.

### Fase 2 — Identidad visual

**Objetivo:** implementar componentes institucionales, navegación, estilos y recursos gráficos autorizados.

**Tareas previstas:**

1. Definir tokens CSS: colores, tipografías, espaciados, bordes, tamaños, contrastes y foco.
2. Implementar cabecera, pie, navegación, migas de pan y enlace de salto.
3. Implementar diseño adaptable y preferencias de movimiento reducido.
4. Integrar logotipos y recursos solo si se han proporcionado y autorizado; usar placeholders neutros mientras tanto.
5. Verificar contrastes y navegación por teclado.
6. Documentar el procedimiento de conversión de EPS a formatos web, si se proporcionan originales.

**Criterios de aceptación:**

- Base de accesibilidad WCAG 2.2 AA.
- Sin recursos externos ni CDN.
- Sin creación de logotipos institucionales ficticios.
- Identidad visual coherente y reutilizable.

**Dependencias:** recursos de branding y autorización de la Universidad.

### Fase 3 — Catálogo

**Objetivo:** implementar contenidos, tarjetas, categorías, colectivos, búsqueda y filtros.

**Tareas previstas:**

1. Crear taxonomías iniciales en las colecciones.
2. Implementar páginas de inicio, catálogo, colectivos, grupos temáticos y categorías.
3. Implementar tarjetas con todos los campos requeridos.
4. Implementar búsqueda local, filtros, orden y estado en URL.
5. Implementar modo de demostración local y exclusión de borradores en producción.
6. Implementar páginas individuales con URL permanente y metadatos.
7. Añadir pruebas unitarias de búsqueda/filtros y e2e de navegación, filtros, orden y URL.
8. Añadir prueba de que los borradores no aparecen en `dist/`.

**Criterios de aceptación:**

- Incorporar un vídeo solo requiere añadir Markdown y taxonomías existentes.
- Búsqueda y filtros funcionan sin servicios externos.
- URLs permanentes y estado de búsqueda en URL.
- Borradores excluidos de la web pública.
- Páginas de colectivos y temáticas disponibles.

### Fase 4 — Reproducción audiovisual

**Objetivo:** implementar proveedores, reproductores y mecanismos de privacidad.

**Tareas previstas:**

1. Implementar interfaz y registro de proveedores.
2. Implementar YouTube y HTML5.
3. Implementar `VideoPlayer` con fachada, aviso, carga tras acción y enlace externo.
4. Implementar compartir enlace y vídeos relacionados.
5. Validar IDs y URLs; aplicar lista de proveedores autorizados.
6. Añadir pruebas unitarias de URLs/validación y e2e de ausencia de peticiones externas antes de la acción.
7. Documentar limitaciones de privacidad y de GitHub Pages.

**Criterios de aceptación:**

- Ninguna conexión audiovisual externa durante la carga inicial.
- El reproductor solo se carga tras acción afirmativa.
- Cambiar de proveedor no requiere modificar componentes de página.
- Aviso de privacidad y alternativa de transcripción/enlace.

### Fase 5 — Gestión editorial

**Objetivo:** implementar validación, plantillas, procedimientos editoriales y contenidos de ejemplo.

**Tareas previstas:**

1. Crear estructura `editorial/` y plantillas.
2. Crear el procedimiento de fuentes, guion, prompt, transcripción, miniatura, referencias y revisión humana.
3. Implementar el script de validación editorial.
4. Crear al menos 30 propuestas en estado `draft`, sin datos inventados.
5. Documentar la guía rápida para incorporar vídeos sin programación.
6. Documentar el flujo de publicación, actualización y archivado.
7. Implementar y documentar el modo de demostración local.

**Criterios de aceptación:**

- 30 propuestas válidas en estado `draft`.
- Validación de esquema, referencias, unicidad, secciones y ficheros locales.
- Sin identificadores, fechas, referencias ni enlaces inventados.
- Guía editorial completa.
- Sin materiales confidenciales ni vídeos de gran tamaño en el repositorio.

### Fase 6 — Calidad y seguridad

**Objetivo:** implementar pruebas, análisis de seguridad, accesibilidad y revisión de privacidad.

**Tareas previstas:**

1. Ampliar pruebas unitarias, e2e y axe.
2. Documentar comprobaciones manuales de accesibilidad.
3. Revisar validación de URLs, XSS y sanitización de Markdown.
4. Evaluar CSP mediante `<meta>` y documentar limitaciones.
5. Ejecutar `npm audit`, generar SBOM y revisar dependencias.
6. Documentar privacidad, seguridad, accesibilidad y limitaciones.
7. Verificar que no hay secretos ni conexiones externas prematuras.

**Criterios de aceptación:**

- Suite de pruebas completa en verde.
- Sin vulnerabilidades altas/críticas conocidas sin mitigación documentada.
- SBOM generado.
- Documentación de limitaciones y comprobaciones manuales pendientes.

### Fase 7 — Integración con GitHub

**Objetivo:** configurar workflows, despliegue, documentación y preparación del repositorio remoto.

**Tareas previstas:**

1. Crear `ci.yml`, `deploy.yml`, `security.yml` y `dependabot.yml`.
2. Configurar permisos mínimos y pinneado de acciones a SHA.
3. Crear plantillas de issue/PR, `README.md`, `CONTRIBUTING.md`, `SECURITY.md` y `CHANGELOG.md`.
4. Verificar autenticación, permisos, existencia del repositorio y de Pages.
5. Mostrar operaciones previstas y solicitar autorización expresa antes de crear el repositorio o publicar.
6. Configurar GitHub Pages con origen GitHub Actions.
7. Verificar la integración con el repositorio `.github` de la organización si existe.
8. Documentar despliegue, rollback y limitaciones.

**Criterios de aceptación:**

- CI y despliegue funcionan con gates obligatorios.
- Sin secretos; permisos mínimos; acciones pinneadas.
- README y documentación institucional completos.
- Operaciones remotas autorizadas y registradas.

**Dependencias:** autorización para crear el repositorio y habilitar Pages; verificación de permisos.

### Fase 8 — Auditoría final

**Objetivo:** verificar requisitos, ejecutar pruebas, revisar documentación y elaborar el informe de preparación para publicación.

**Tareas previstas:**

1. Revisar la matriz de trazabilidad y los criterios de aceptación.
2. Ejecutar la suite completa y el build de producción.
3. Revisar documentación técnica y editorial.
4. Revisar privacidad, seguridad y accesibilidad.
5. Generar la auditoría final y el informe de preparación.
6. Identificar excepciones, riesgos residuales y autorizaciones pendientes.

**Criterios de aceptación:**

- Todos los criterios de aceptación cumplidos o documentados como excepciones.
- Auditoría final con evidencias verificables.
- Preparación para publicación confirmada por revisión humana.

## 7. Decisiones pendientes

| ID        | Decisión                                                   | Responsable                            | Necesaria para       | Propuesta por defecto                                                |
| --------- | ---------------------------------------------------------- | -------------------------------------- | -------------------- | -------------------------------------------------------------------- |
| PLAN-D-01 | Autorización para iniciar la Fase 1                        | Responsable del proyecto               | Fase 1               | Bloquear hasta autorización expresa.                                 |
| PLAN-D-02 | Licencias de código, documentación y materiales educativos | Institución                            | Fase 8 / publicación | No aplicar licencias hasta autorización; documentar opciones.        |
| PLAN-D-03 | Recursos de branding y validación del logotipo             | Responsable del proyecto / Universidad | Fase 2               | Placeholders neutros; no crear logotipos.                            |
| PLAN-D-04 | Creación del repositorio y activación de Pages             | Administración de la organización      | Fase 7               | Solo local; ninguna operación remota sin autorización.               |
| PLAN-D-05 | Reutilización del repositorio `.github` de la organización | Organización                           | Fase 7               | No existe en la fecha; recheck y reutilizar si se crea.              |
| PLAN-D-06 | Proveedor audiovisual inicial y canal institucional        | Responsable del proyecto               | Fases 4–5            | Abstracción YouTube + HTML5; sin IDs reales hasta disponer de ellos. |
| PLAN-D-07 | URLs y titularidad de las guías institucionales            | Unidad responsable                     | Fases 3 y 7          | Página de guías sin URLs inventadas; enlaces pendientes.             |
| PLAN-D-08 | Dominio institucional personalizado futuro                 | Institución                            | Posterior al MVP     | Mantener URL de GitHub Pages; preparar configuración.                |
| PLAN-D-09 | Política de transparencia sobre elaboración con IA         | Unidad responsable                     | Fase 5               | Campos `aiAssisted`/`aiDisclosure` y registro de revisión humana.    |
| PLAN-D-10 | Política de vídeos archivados                              | Editorial                              | Fases 3–5            | Conservar URL permanente con aviso; excluir de listados y búsqueda.  |
| PLAN-D-11 | Alcance de idiomas                                         | Unidad responsable                     | Fase 3               | Español (`es`) inicialmente; campo de idioma extensible.             |
| PLAN-D-12 | Uso de acciones de terceros en GitHub Actions              | Seguridad                              | Fase 7               | Solo acciones oficiales; terceros con justificación y SHA.           |
| PLAN-D-13 | Analítica y aviso de privacidad                            | Unidad responsable / DPO               | Fases 4 y 6          | Sin analítica; aviso de privacidad y limitaciones documentadas.      |
| PLAN-D-14 | CSP y cabeceras de seguridad en GitHub Pages               | Seguridad                              | Fase 6               | CSP mediante `<meta>` si es viable; documentar limitaciones.         |
| PLAN-D-15 | Límites de tamaño y alojamiento de vídeos                  | Editorial                              | Fase 5               | Sin vídeos en GitHub; alojamiento externo autorizado.                |
| PLAN-D-16 | Roles de revisión y aprobación editorial                   | Unidad responsable                     | Fase 5               | Revisor humano por vídeo; registro en `editorial/reviews/`.          |

## 8. Riesgos y mitigaciones

| ID   | Riesgo                                                         | Impacto                    | Mitigación                                                                                        |
| ---- | -------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------- |
| R-01 | El repositorio remoto y Pages no existen                       | Bloquea despliegue         | Comprobar de nuevo antes de Fase 7; solicitar autorización.                                       |
| R-02 | Cambios de estado de la organización                           | Bloquea integración        | Recheck antes de operaciones remotas; no asumir permisos.                                         |
| R-03 | Deriva de versiones de Astro/TS/ecosistema                     | Fallos de build            | Fijar versiones exactas; lockfile; revisar documentación oficial.                                 |
| R-04 | TypeScript 7 incompatible con `@astrojs/check`                 | Fallo de tipos             | Usar TypeScript 6.0.x; revisar compatibilidad antes de actualizar.                                |
| R-05 | Límites de GitHub Pages (1 GB, 10 min, 100 GB/mes, IP logging) | Disponibilidad/privacidad  | Assets locales optimizados; sin vídeos en repo; documentar límites.                               |
| R-06 | Privacidad: conexiones externas y RGPD                         | Riesgo legal/reputacional  | Fachada, `youtube-nocookie`, sin analítica; documentar que no garantiza cumplimiento por sí solo. |
| R-07 | Accesibilidad incompleta                                       | Incumplimiento             | axe + revisión manual; WCAG 2.2 AA; documentar pendientes.                                        |
| R-08 | Cadena de suministro                                           | Compromiso de dependencias | Lockfile, Dependabot, SBOM, `npm audit`, acciones pinneadas, permisos mínimos.                    |
| R-09 | Branding no autorizado                                         | Riesgo legal/institucional | No crear/reinterpretar logotipos; usar placeholders; validación institucional.                    |
| R-10 | Licencias sin autorización                                     | Riesgo legal               | No aplicar licencias; documentar opciones; autorización institucional.                            |
| R-11 | Contenidos ficticios o datos inventados                        | Pérdida de credibilidad    | Estado `draft`, campos `null`, validación y revisión humana.                                      |
| R-12 | Exposición de borradores en repositorio público                | Confidencialidad           | No versionar materiales sensibles; aviso explícito; revisión editorial.                           |
| R-13 | Complejidad/scope creep                                        | Retraso                    | Gates por fase; sin backend/analítica; YAGNI.                                                     |
| R-14 | Búsqueda local no escala                                       | Degradación                | Índice estático optimizado; documentar límites; evaluar en Fase 6.                                |
| R-15 | Sin JavaScript no hay búsqueda dinámica                        | Accesibilidad/UX           | Catálogo estático completo sin JS; documentar limitación.                                         |
| R-16 | CSP limitada en GitHub Pages                                   | Seguridad                  | CSP por `<meta>` si es viable; documentar que no sustituye cabeceras.                             |

## 9. Criterios de aceptación

| ID    | Criterio                                    | Fase prevista | Evidencia prevista                                    |
| ----- | ------------------------------------------- | ------------- | ----------------------------------------------------- |
| AC-01 | Compila correctamente                       | 1             | `npm run build` en CI.                                |
| AC-02 | Funciona localmente                         | 1             | `npm run dev` y pruebas e2e locales.                  |
| AC-03 | Compatible con GitHub Pages                 | 7             | Despliegue en Pages con `site`/`base` correctos.      |
| AC-04 | Rutas de la organización correctas          | 7             | Enlaces y assets con `base` `/ia-en-un-minuto/`.      |
| AC-05 | Incorporar vídeos sin modificar componentes | 3–5           | Prueba editorial: añadir Markdown y validar build.    |
| AC-06 | Búsqueda y filtros                          | 3             | Pruebas unitarias y e2e.                              |
| AC-07 | URLs permanentes                            | 3             | Rutas `/videos/[slug]/` estables.                     |
| AC-08 | Excluir borradores de la web pública        | 3–5           | Prueba de `dist/` sin slugs de borradores.            |
| AC-09 | Evitar conexiones audiovisuales prematuras  | 4             | Prueba de red en carga inicial.                       |
| AC-10 | No contener credenciales                    | 1–8           | Revisión y escaneo; sin secretos.                     |
| AC-11 | Documentación técnica y editorial           | 1–8           | `docs/` completo.                                     |
| AC-12 | Pruebas automatizadas                       | 1–6           | Vitest, Playwright y axe en CI.                       |
| AC-13 | Documentar limitaciones                     | 6–8           | Docs de privacidad, seguridad, accesibilidad y Pages. |
| AC-14 | Cambiar de proveedor audiovisual            | 4             | Interfaz/registro y prueba con proveedor alternativo. |
| AC-15 | Mantenible por otras personas               | 1–8           | Guías, ADR, auditorías y estructura clara.            |
| AC-16 | Preparado para el ecosistema ULE-IAyGD      | 7–8           | README, configuración y reutilización institucional.  |

La matriz detallada requisito→fase→evidencia está en `docs/REQUIREMENTS_TRACEABILITY.md`.

## 10. Auditoría y control de cambios

- Cada fase generará una auditoría en `docs/audits/phase-N-audit.md` con los campos exigidos en `PROMPT.md`.
- Las decisiones arquitectónicas se registrarán como ADR en `docs/decisions/`.
- `docs/PROJECT_STATUS.md` se actualizará al inicio y al cierre de cada fase.
- `docs/REQUIREMENTS_TRACEABILITY.md` se actualizará cuando cambie el alcance o se complete un requisito.
- Los gates obligatorios fallidos o las revisiones humanas pendientes bloquean el avance.
- No se inventarán resultados ni evidencias. Se documentarán las limitaciones y los resultados no verificados.

## 11. Próximos pasos

1. Revisar este plan, los ADR y la auditoría de Fase 0.
2. Aprobar la arquitectura propuesta o solicitar cambios.
3. Autorizar expresamente el inicio de la Fase 1.
4. Proporcionar, cuando estén disponibles, los recursos de branding y las decisiones de licencias.
5. Confirmar las decisiones pendientes que afectan a fases posteriores.

Hasta recibir autorización expresa, no se implementará la plataforma, no se creará el repositorio remoto y no se publicará ningún contenido.
