# Auditoría de Fase 0 — Análisis y planificación

- **Fecha:** 2026-12-17
- **Fase:** 0 — Análisis y planificación
- **Estado:** completada; pendiente de revisión humana y autorización para la Fase 1.
- **Responsable:** agente de IA en el entorno local.
- **Revisor independiente:** no disponible (`process-auditor` no existe en el entorno). Se recomienda revisión humana.
- **Procedimiento aplicado:** `docs/audits/README.md` (equivalente a `ai-process-audit`).

## 1. Objetivos

1. Inspeccionar el directorio de trabajo y comprobar si existe un repositorio Git.
2. Consultar la documentación oficial relevante antes de proponer arquitectura y versiones.
3. Inspeccionar la configuración pública de la organización `ULE-IAyGD`.
4. Comprobar si existen el repositorio previsto y la web prevista.
5. Analizar los requisitos de `PROMPT.md`.
6. Proponer la arquitectura definitiva.
7. Identificar decisiones pendientes.
8. Generar `PROJECT_PLAN.md`, `AGENTS.md`, `docs/REQUIREMENTS_TRACEABILITY.md`, `docs/PROJECT_STATUS.md` y la auditoría inicial.
9. No implementar la plataforma, no crear el repositorio remoto y no realizar operaciones de escritura sobre GitHub.

## 2. Aproximación adoptada

- Lectura completa de `PROMPT.md`.
- Inspección del estado local y de Git.
- Comprobaciones de solo lectura contra la API de GitHub y la web institucional.
- Consulta de documentación oficial de Astro, GitHub Pages y GitHub Actions.
- Consulta del registro de npm para versiones y requisitos de compatibilidad.
- Análisis de requisitos y elaboración de una propuesta de arquitectura estática.
- Creación de documentos de planificación, trazabilidad, estado, auditoría y ADR.
- Verificación documental de los entregables.
- Sin ejecución de código de producto ni pruebas de software, porque la Fase 0 no incluye implementación.

## 3. Alternativas consideradas

### 3.1. Generador de sitio estático

| Alternativa                      | Valoración                                                                                                                               |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **Astro** (elegida)              | Generación estática, colecciones de contenido con Zod, componentes, bajo JavaScript por defecto, despliegue documentado en GitHub Pages. |
| Eleventy                         | Estático y sencillo, pero sin un sistema de colecciones/validación tan integrado para el modelo editorial propuesto.                     |
| Hugo                             | Muy rápido, pero menos alineado con TypeScript y la validación de contenidos requerida.                                                  |
| Next.js con exportación estática | Mayor complejidad y más dependencias para un sitio principalmente de contenido.                                                          |
| HTML/CSS/JS artesanal            | Máximo control, pero mayor coste de mantenimiento, validación y escalabilidad editorial.                                                 |

### 3.2. Modelo de contenidos

| Alternativa                                                   | Valoración                                                                 |
| ------------------------------------------------------------- | -------------------------------------------------------------------------- |
| **Markdown por vídeo con YAML y colecciones Astro** (elegida) | Separación editorial, validación, mantenibilidad, un fichero por vídeo.    |
| Único JSON de gran tamaño                                     | Difícil de revisar y mantener; riesgo de conflictos y errores.             |
| CMS headless                                                  | Introduce dependencia externa, backend o servicio comercial; no necesario. |
| Base de datos                                                 | Contradice el requisito de web completamente estática.                     |

### 3.3. Búsqueda

| Alternativa                                                    | Valoración                                                                                             |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| **Índice JSON estático y búsqueda local en cliente** (elegida) | Sin servicios externos, suficiente para el volumen previsto, control de privacidad.                    |
| Pagefind                                                       | Buena opción local, pero añade una dependencia y un paso de indexación; se puede evaluar más adelante. |
| Algolia u otro servicio                                        | Dependencia comercial y conexiones externas; descartado.                                               |
| Búsqueda en servidor                                           | Requiere backend; descartado.                                                                          |

### 3.4. Reproductor audiovisual

| Alternativa                                                              | Valoración                                                           |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| **Fachada con carga tras acción y abstracción de proveedores** (elegida) | Cumple privacidad, permite YouTube/HTML5 y futuros proveedores.      |
| iframe directo de YouTube                                                | Establece conexión externa en la carga inicial; incumple requisitos. |
| API de YouTube                                                           | Dependencia obligatoria y conexiones adicionales; descartada.        |
| Librería de terceros para embeds                                         | Dependencia innecesaria y menor control de privacidad.               |

### 3.5. CI/CD

| Alternativa                                                 | Valoración                                                                                                         |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Acciones oficiales de GitHub y build manual** (propuesta) | Minimiza terceros, permisos explícitos y control del pipeline.                                                     |
| `withastro/action`                                          | Documentada por Astro y sencilla, pero es una acción de terceros; requeriría justificación.                        |
| `workflow_run` para encadenar CI y despliegue               | Introduce complejidad y riesgos de seguridad; se prefiere que el workflow de despliegue ejecute sus propios gates. |

## 4. Decisiones técnicas y justificación

| Decisión                                              | Justificación                                                                                  |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Astro 7.5.x con salida estática                       | Cumple web estática, colecciones de contenido, validación Zod y despliegue en Pages.           |
| TypeScript 6.0.x, no 7.0.2                            | `@astrojs/check@0.9.12` declara compatibilidad con TypeScript `^5.0.0                          |     | ^6.0.0`; `typescript-eslint@8.76.0`admite`<6.1.0`. |
| Contenido en `src/content/videos/*.md`                | Un fichero por vídeo, revisable y validable; evita un JSON monolítico.                         |
| `src/content.config.ts`                               | Ubicación indicada por la documentación oficial de Astro 7 para definir colecciones y loaders. |
| Taxonomías en colecciones independientes              | Añadir colectivos, grupos o categorías no requiere modificar componentes.                      |
| `glob()` loader y esquemas Zod                        | Carga en build time y validación de datos y referencias.                                       |
| Búsqueda local con índice estático                    | Sin dependencias externas ni conexiones de red para buscar.                                    |
| Fachada de privacidad y `youtube-nocookie.com`        | Evita conexiones externas en la carga inicial y usa el modo de privacidad mejorada.            |
| Configuración centralizada en `src/config/project.ts` | Evita duplicar identidad y URLs; `astro.config.ts` importa `site` y `base`.                    |
| Acciones oficiales de GitHub pinneadas a SHA          | Reduce la superficie de cadena de suministro; evita acciones de terceros sin justificar.       |
| `npm sbom` para SBOM                                  | Herramienta integrada en npm 10.9.9; soporta CycloneDX y SPDX.                                 |
| Sin framework de UI                                   | Menos dependencias y JavaScript; la interactividad se implementa con TypeScript nativo.        |
| Sin analítica, cookies no esenciales ni backend       | Cumple privacidad, simplicidad y arquitectura estática.                                        |

## 5. Fuentes consultadas

### 5.1. Documentación oficial

| Fuente                                                                                     | Aspectos consultados                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `https://docs.astro.build/en/guides/content-collections/`                                  | Colecciones de contenido, `src/content.config.ts`, loaders `glob()`/`file()`, esquemas Zod, filtrado de borradores, generación estática de rutas.                                                |
| `https://docs.astro.build/en/guides/deploy/github/`                                        | Despliegue en GitHub Pages, `site`/`base`, necesidad de lockfile, acción oficial de Astro y acciones de despliegue.                                                                              |
| `https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages`  | Tipos de sitios de Pages, URL de proyecto, registro de IP por parte de GitHub.                                                                                                                   |
| `https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits`   | Límites: 1 GB de repositorio/fuente y sitio publicado, timeout de despliegue de 10 minutos, límite blando de 100 GB/mes y 10 builds/hora (no aplica con workflow de Actions propio).             |
| `https://docs.github.com/en/actions/security-guides/security-hardening-for-github-actions` | Principio de mínimo privilegio, permisos de `GITHUB_TOKEN`, pinneado de acciones a SHA, riesgos de `pull_request_target`/`workflow_run`, Dependabot, dependency review, SBOM de runners, CodeQL. |

### 5.2. API de GitHub y comprobaciones de solo lectura

| Recurso                                                                | Resultado                                                                    |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `https://api.github.com/orgs/ULE-IAyGD`                                | Organización existente; `public_repos: 0`; creada el `2026-12-17T09:57:44Z`. |
| `https://api.github.com/orgs/ULE-IAyGD/repos?per_page=100&type=public` | Lista vacía.                                                                 |
| `https://api.github.com/repos/ULE-IAyGD/.github`                       | `404`.                                                                       |
| `https://api.github.com/repos/ULE-IAyGD/ia-en-un-minuto`               | `404`.                                                                       |
| `https://github.com/ULE-IAyGD`                                         | `200`.                                                                       |
| `https://github.com/ULE-IAyGD/ia-en-un-minuto`                         | `404`.                                                                       |
| `https://ule-iaygd.github.io/ia-en-un-minuto/`                         | `404`.                                                                       |
| `https://ia.unileon.es/`                                               | `200`.                                                                       |
| `gh api user/memberships/orgs/ULE-IAyGD`                               | `{"role":"admin","state":"active"}`.                                         |
| `gh api orgs/ULE-IAyGD`                                                | `{"public_repos":0,"total_private_repos":0}`.                                |
| `gh api repos/ULE-IAyGD/ia-en-un-minuto`                               | `404 Not Found`.                                                             |

### 5.3. Registro de npm y entorno

| Comprobación                                       | Resultado                         |
| -------------------------------------------------- | --------------------------------- |
| `node --version`                                   | `v22.23.5`                        |
| `npm --version`                                    | `10.9.9`                          |
| `git --version`                                    | `git version 2.34.1`              |
| `npm view astro version`                           | `7.5.2`                           |
| `npm view astro engines`                           | Node `>=22.23.4`; npm `>=9.6.5`   |
| `npm view astro dependencies.vite`                 | `^8.4.2`                          |
| `npm view typescript version` / `dist-tags.latest` | `7.0.2`                           |
| `npm view typescript@6 version`                    | `6.0.3`                           |
| `npm view @astrojs/check version`                  | `0.9.12`                          |
| `npm view @astrojs/check peerDependencies`         | TypeScript `^5.0.0                |        | ^6.0.0` |
| `npm view vitest version`                          | `5.1.2`                           |
| `npm view @playwright/test version`                | `1.66.0`                          |
| `npm view axe-core version`                        | `4.14.1`                          |
| `npm view @axe-core/playwright version`            | `4.14.1`                          |
| `npm view eslint version`                          | `10.17.0`                         |
| `npm view eslint-plugin-astro version`             | `3.2.3`                           |
| `npm view typescript-eslint version`               | `8.76.0`                          |
| `npm view prettier version`                        | `3.10.3`                          |
| `npm view prettier-plugin-astro version`           | `1.1.2`                           |
| `npm sbom --help`                                  | Soporta `--sbom-format <cyclonedx | spdx>` |

## 6. Supuestos

- La organización y el repositorio pueden cambiar de estado; las comprobaciones son válidas a fecha 2026-12-17.
- El proyecto se publicará como sitio de proyecto en GitHub Pages, con `site: 'https://ule-iaygd.github.io'` y `base: '/ia-en-un-minuto/'`.
- No se dispone todavía de recursos de branding autorizados ni de contenidos audiovisuales.
- No se dispone de URLs de guías institucionales; no deben inventarse.
- Las licencias están pendientes de autorización institucional.
- La sesión autenticada tiene permisos suficientes comprobados en modo de solo lectura, pero no se ha autorizado ninguna operación de escritura. No se documenta la identidad de la cuenta.
- El entorno local dispone de Node v22.23.5, compatible con Astro 7; en CI se propone Node 24.
- Los contenidos iniciales serán propuestas genéricas en estado `draft`, sin datos personales ni materiales confidenciales.

## 7. Archivos creados y modificados

### 7.1. Creados

- `PROJECT_PLAN.md`
- `AGENTS.md`
- `docs/REQUIREMENTS_TRACEABILITY.md`
- `docs/PROJECT_STATUS.md`
- `docs/audits/README.md`
- `docs/audits/phase-0-audit.md`
- `docs/decisions/README.md`
- `docs/decisions/ADR-0001-arquitectura-general.md`
- `docs/decisions/ADR-0002-contenidos-y-taxonomias.md`
- `docs/decisions/ADR-0003-proveedores-y-privacidad.md`

### 7.2. Modificados

- Ninguno. `PROMPT.md` se ha leído y no se ha modificado.

### 7.3. Directorios creados

- `docs/` y sus subdirectorios `architecture/`, `audits/`, `decisions/`, `editorial/`, `deployment/`, `privacy/`, `security/` y `accessibility/`, como estructura prevista para fases posteriores. No contienen código de producto.

## 8. Pruebas y comprobaciones ejecutadas

### 8.1. Comprobaciones de entorno y Git

| Comprobación                | Resultado                                              |
| --------------------------- | ------------------------------------------------------ |
| `ls -la`                    | Solo `PROMPT.md` y `.git`; sin código de producto.     |
| `git status`                | Rama `main`; sin commits; `PROMPT.md` sin seguimiento. |
| `git log --oneline -10`     | Sin commits.                                           |
| `git remote -v`             | Sin remotos configurados.                              |
| `git branch --show-current` | `main`.                                                |

### 8.2. Comprobaciones de GitHub y URLs

Las comprobaciones se realizaron con `curl` y `gh` en modo de solo lectura. No se ejecutó ninguna operación de escritura. Los resultados se detallan en §5.2.

### 8.3. Comprobaciones de documentación y versiones

Se consultaron las fuentes de §5.1 y se ejecutaron las consultas de §5.3. No se modificó ningún archivo fuera del repositorio local.

### 8.4. Pruebas de software

No se ejecutaron pruebas de software (unitarias, funcionales, de accesibilidad o de build) porque no existe código de producto en la Fase 0. No se debe interpretar este documento como evidencia de que la plataforma funciona.

## 9. Evidencias verificables

- Estado local: `git status` muestra «No commits yet» y únicamente `PROMPT.md` sin seguimiento.
- Organización: API devuelve `login: ULE-IAyGD`, `public_repos: 0`, `created_at: 2026-12-17T09:57:44Z`.
- Repositorio previsto: API y web devuelven `404`.
- Web prevista: `404`.
- Web institucional: `200`.
- Repositorio `.github` de organización: `404`.
- Autenticación: `gh auth status` confirmó una sesión autenticada en modo de solo lectura y operaciones Git por SSH; no se documenta la identidad de la cuenta.
- Membresía: rol `admin`, estado `active`.
- Versiones: Astro `7.5.2`, TypeScript `6.0.3` (propuesto), Vitest `5.1.2`, Playwright `1.66.0`, axe-core `4.14.1`, ESLint `10.17.0`, Prettier `3.10.3`, `@astrojs/check` `0.9.12`.
- Documentos generados: rutas listadas en §7.1, verificables en el sistema de archivos.

## 10. Problemas encontrados

1. **Recursos de auditoría no disponibles.** La skill `ai-process-audit` y el agente `process-auditor` no existen en el entorno. Se aplicó el procedimiento equivalente de `docs/audits/README.md`.
2. **Organización sin repositorios visibles.** `ULE-IAyGD` tiene 0 repositorios públicos y 0 privados visibles; no existe el repositorio `.github` de organización. No es posible reutilizar recursos comunes en esta fecha.
3. **Repositorio y Pages inexistentes.** El repositorio previsto y la web prevista devuelven `404`. El despliegue no puede verificarse.
4. **Incompatibilidad de TypeScript 7.** La versión más reciente de TypeScript (7.0.2) no está declarada como compatible con `@astrojs/check@0.9.12`; se propone TypeScript 6.0.3.
5. **Cambio de ubicación de configuración de contenidos en Astro 7.** La documentación oficial usa `src/content.config.ts`, no la ubicación antigua; el plan se ajusta a la versión actual.
6. **Branding no disponible.** No hay recursos gráficos autorizados; no se pueden implementar logotipos ni identidad visual definitiva.
7. **Contenidos y proveedor audiovisual no disponibles.** No hay vídeos, IDs de YouTube ni canal institucional; no deben inventarse.
8. **Licencias pendientes.** No se ha aplicado ninguna licencia.
9. **Limitaciones de GitHub Pages.** No permite cabeceras HTTP personalizadas; registra IP; límites de tamaño y ancho de banda. Se documentarán.
10. **Sin pruebas de software.** La Fase 0 no incluye código; no se han ejecutado pruebas de la plataforma.

## 11. Correcciones realizadas

- Se adoptó el procedimiento equivalente de auditoría ante la ausencia de `ai-process-audit`/`process-auditor`.
- Se propuso TypeScript 6.0.3 en lugar de 7.0.2 por compatibilidad declarada con `@astrojs/check`.
- Se adoptó `src/content.config.ts` conforme a Astro 7.
- Se propuso una configuración centralizada y `astro.config.ts` para evitar duplicidades, con justificación documentada.
- Se optó por acciones oficiales de GitHub y build manual para reducir dependencias de terceros, sujeto a revisión en Fase 7.
- Se documentó la ausencia de repositorio, Pages, branding y licencias como limitaciones y decisiones pendientes, sin inventar datos.

## 12. Riesgos pendientes

| Riesgo                                           | Estado  | Mitigación                                                      |
| ------------------------------------------------ | ------- | --------------------------------------------------------------- |
| Estado cambiante de la organización/repositorio. | Abierto | Recheck antes de Fase 7; registrar evidencia.                   |
| Deriva de versiones de Astro/TypeScript.         | Abierto | Versiones exactas y lockfile; revisión antes de actualizar.     |
| Límites de GitHub Pages.                         | Abierto | Assets optimizados; documentación; sin vídeos en repo.          |
| Privacidad y RGPD.                               | Abierto | Fachada, `youtube-nocookie`, sin analítica; documentar límites. |
| Accesibilidad incompleta.                        | Abierto | axe + revisión manual WCAG 2.2 AA.                              |
| Cadena de suministro.                            | Abierto | Lockfile, Dependabot, SBOM, `npm audit`, SHA pinning.           |
| Branding/licencias.                              | Abierto | No crear logotipos; no aplicar licencias sin autorización.      |
| Contenidos ficticios/borradores públicos.        | Abierto | Estado `draft`, campos `null`, validación y revisión.           |
| Búsqueda local no escala.                        | Abierto | Índice optimizado; evaluar en Fase 6; documentar límites.       |
| CSP limitada en Pages.                           | Abierto | CSP por `<meta>` si es viable; documentar limitaciones.         |

## 13. Limitaciones

- No se ha ejecutado una revisión independiente por `process-auditor`; se recomienda revisión humana.
- No se han ejecutado pruebas de software ni build porque no existe código.
- Las comprobaciones de GitHub son de solo lectura y reflejan el estado en la fecha indicada; pueden cambiar.
- No se ha accedido a información privada de la organización más allá de la membresía y los recuentos; no se ha verificado la configuración interna de Actions, Pages o seguridad.
- La documentación oficial consultada está en inglés; las citas se han interpretado, no copiado literalmente.
- Las versiones de npm son las publicadas en la fecha; pueden cambiar.
- No se ha verificado la disponibilidad futura de recursos de branding, licencias, guías, vídeos o canal institucional.
- El plan es una propuesta; no constituye aprobación institucional ni autorización de implementación.

## 14. Intervenciones humanas necesarias

1. Revisar y aprobar `PROJECT_PLAN.md`, los ADR y esta auditoría.
2. Autorizar expresamente el inicio de la Fase 1.
3. Proporcionar recursos de branding autorizados y la validación institucional correspondiente.
4. Decidir las licencias de código, documentación y materiales educativos.
5. Autorizar la creación del repositorio y la activación de GitHub Pages cuando corresponda.
6. Proporcionar las URLs y la titularidad de las guías institucionales.
7. Definir el proveedor audiovisual inicial y el canal institucional.
8. Revisar y aprobar la política de transparencia sobre elaboración con IA.
9. Confirmar la política de vídeos archivados y el alcance de idiomas.
10. Aprobar el uso de acciones de terceros, si se propone alguna.
11. Revisar la lista de comprobaciones manuales de accesibilidad en fases posteriores.
12. Aprobar la publicación final tras la Fase 8.

## 15. Resultado del gate

- **Entregables de Fase 0:** completados.
- **Implementación:** no iniciada.
- **Operaciones de escritura sobre GitHub:** ninguna.
- **Pruebas de software:** no ejecutadas (no hay código).
- **Revisión independiente:** no disponible; pendiente de revisión humana.
- **Gate Fase 0:** **aprobado con limitaciones**, a falta de revisión humana y autorización expresa.
- **Fase 1:** **bloqueada** hasta recibir autorización expresa.

## 16. Addendum posterior (2026-12-17)

- Se comprobó que la skill `ai-process-audit` y el agente `process-auditor` sí existen en `.opencode/`. La afirmación de §10.1 sobre su ausencia queda corregida por este addendum; no se reescribe el registro original.
- Por instrucción humana, después de la Fase 0 se generó una primera iteración funcional local de la plataforma a partir de `PROMPT.md`.
- La auditoría de esa primera iteración se ha diferido expresamente a una segunda iteración. Este documento no audita el trabajo posterior a la Fase 0.
- La Fase 0 sigue completada; el gate para publicación continúa bloqueado hasta la auditoría de la segunda iteración, las revisiones humanas y las autorizaciones institucionales.

## 17. Addendum de redacción (2026-12-17)

- Con motivo de la preparación para publicación, se han redactado la identidad de la cuenta de GitHub y la ruta local personal en este documento. Se sustituyen por descripciones genéricas («sesión autenticada», «permisos suficientes») para evitar datos personales en el repositorio público.
- La redacción no cambia el alcance, los resultados ni el gate de la Fase 0. El registro original se conserva en el historial de la ejecución, si existe; en este entorno no hay repositorio Git.
- El registro de §8.1 describe el estado observado en la Fase 0 (`.git` presente, rama `main`, sin commits). En la ejecución de preparación para publicación se observó que `.git` no está presente en el directorio y que no hay historial accesible. No se reconstruye el estado anterior; se documenta como discrepancia y acción humana pendiente.
