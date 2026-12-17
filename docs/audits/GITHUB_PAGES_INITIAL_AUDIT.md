# Auditoría inicial — preparación para publicación pública y GitHub Pages

- **Fecha:** 2026-12-17
- **Fase:** 1 — Auditoría inicial (previa a las modificaciones de preparación)
- **Estado:** completada; revisión independiente realizada en CP09; aceptación humana pendiente.
- **Responsable:** agente de IA en el entorno local.
- **Revisor independiente:** `process-auditor` (revisión realizada en CP09; informe en `docs/audits/github-pages-2026-12-17/process-auditor-review.md`); aceptación humana pendiente.
- **Procedimiento aplicado:** `docs/audits/README.md` y skill `ai-process-audit`; expediente `docs/audits/github-pages-2026-12-17/`.
- **Run ID:** `2026-12-17-github-pages-r01`.

## 1. Objetivos

1. Analizar la estructura completa del repositorio, incluidos los ficheros ocultos.
2. Revisar `AGENTS.md` y la documentación existente.
3. Identificar ficheros fuente, dependencias, artefactos generados y contenidos temporales.
4. Identificar información confidencial, credenciales y contenidos editoriales pendientes de publicación.
5. Revisar los ficheros versionados y el historial de Git cuando exista.
6. Clasificar los elementos en públicos, privados, generados y pendientes de revisión.
7. Generar esta auditoría inicial antes de modificar los entregables.

## 2. Aproximación adoptada

- Inspección estática del árbol con `ls -la` y `find`.
- Lectura de `PROMPT.md`, `AGENTS.md`, `docs/PROJECT_STATUS.md`, `docs/REQUIREMENTS_TRACEABILITY.md`, `docs/audits/README.md`, ADR y documentación técnica/editorial.
- Revisión de `package.json`, `package-lock.json`, `astro.config.ts`, configuraciones de calidad y workflows.
- Escaneo de patrones de secretos y búsqueda de `.env`, claves y certificados.
- Auditoría de dependencias con `npm audit --json`.
- Comprobación de disponibilidad de URLs con `curl` y de los SHA de las acciones con `git ls-remote`.
- Ejecución de la cadena de calidad local y de las pruebas funcionales/accesibilidad.
- Verificación de enlaces locales y recursos externos en `dist/` con un script temporal.
- Registro de hallazgos, evidencias y limitaciones en el expediente de auditoría.

No se realizaron operaciones de escritura sobre GitHub, no se crearon commits y no se publicó ningún contenido.

## 3. Alternativas consideradas

| Alternativa                                                | Valoración                                                                                     |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Confiar en el estado declarado en `docs/PROJECT_STATUS.md` | Insuficiente: se detectó una contradicción sobre Git y no se verificó el despliegue real.      |
| Auditar solo los ficheros de código                        | Insuficiente: no cubriría artefactos generados, contenidos temporales, branding ni editorial.  |
| Usar herramientas externas de escaneo de secretos          | No disponibles o no autorizadas; se aplicó un escaneo estático con patrones y revisión manual. |
| Publicar directamente y corregir en producción             | Contradice `AGENTS.md` y el objetivo de preparación; descartado.                               |
| Inicializar Git y crear un commit inicial                  | Prohibido por el usuario sin autorización expresa; se documenta como acción humana.            |

## 4. Decisiones técnicas y justificación

- Mantener Astro 7.5.2 y TypeScript 6.0.3: compatibilidad declarada con `@astrojs/check`; el lockfile instala correctamente.
- Mantener `site: 'https://ule-iaygd.github.io'` y `base: '/ia-en-un-minuto/'`: configuración prevista en `PROMPT.md` §20.
- No aplicar licencias definitivas: `PROMPT.md` §22 exige autorización institucional; `package.json` mantiene `UNLICENSED`.
- No modificar branding, vídeos ni contenidos pendientes: se clasifican y se bloquea su publicación hasta autorización.
- Convertir la verificación de enlaces en un check de CI: evita regresiones de rutas bajo `base`.
- Añadir `npm audit --audit-level=high` al CI que condiciona el despliegue: el despliegue debe depender de comprobaciones obligatorias.
- No inicializar Git ni crear commits: restricción humana explícita.

## 5. Fuentes consultadas

- `PROMPT.md`, `AGENTS.md`, `PROJECT_PLAN.md`.
- `docs/PROJECT_STATUS.md`, `docs/REQUIREMENTS_TRACEABILITY.md`, `docs/audits/README.md`.
- `docs/architecture/OVERVIEW.md`, `docs/deployment/README.md`, `docs/security/README.md`, `docs/privacy/README.md`, `docs/accessibility/README.md`.
- ADR-0001, ADR-0002 y ADR-0003.
- `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`.
- `editorial/README.md`, `editorial/sources/videos-youtube-2026-12-17.md`, `editorial/reviews/videos-pendientes-2026-12-17.md`.
- Workflows `.github/workflows/ci.yml`, `deploy.yml`, `security.yml`; `.github/dependabot.yml`.
- Documentación oficial de Astro, GitHub Pages y GitHub Actions ya citada en la auditoría de Fase 0.
- Comprobaciones de solo lectura contra GitHub y la web institucional.

## 6. Supuestos

- El repositorio se publicará como sitio de proyecto en GitHub Pages con `site` y `base` indicados.
- El estado de la organización y del repositorio puede cambiar; las comprobaciones son válidas a fecha 2026-12-17.
- Los 35 contenidos son propuestas editoriales en `draft`; los 10 vídeos de YouTube y sus thumbnails están pendientes de autorización de publicación.
- El branding copiado del portal institucional está pendiente de validación institucional.
- Las licencias definitivas están pendientes de autorización.
- No hay datos personales, secretos ni credenciales identificados en el árbol revisado.
- El CI real no se ha ejecutado porque el repositorio remoto no existe.

## 7. Archivos creados y modificados

### 7.1. Creados en esta auditoría inicial

- `docs/audits/GITHUB_PAGES_INITIAL_AUDIT.md`.
- `docs/audits/github-pages-2026-12-17/README.md`.
- `docs/audits/github-pages-2026-12-17/CHECKPOINT_PLAN.md`.
- `docs/audits/github-pages-2026-12-17/AI_DECISION_LOG.md`.
- `docs/audits/github-pages-2026-12-17/AI_INTERACTION_LOG.md`.
- `docs/audits/github-pages-2026-12-17/EVIDENCE_MATRIX.md`.
- `docs/audits/github-pages-2026-12-17/HUMAN_REVIEW_LOG.md`.
- `docs/audits/github-pages-2026-12-17/QUALITY_GATES.md`.
- `docs/audits/github-pages-2026-12-17/CP00-baseline-r01.md`.
- `docs/audits/github-pages-2026-12-17/CP01-plan-r01.md`.

### 7.2. Modificados

Ninguno. Las modificaciones de preparación se realizarán en las fases 2–8 y se registrarán en la auditoría final.

## 8. Clasificación de elementos

| Categoría                 | Elementos                                                                                                                                                                                                                                        | Tratamiento                                                                                       |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| Público seguro            | Código `src/`, `scripts/`, `tests/`, configuración, workflows, `docs/`, `AGENTS.md`, `PROMPT.md`, `PROJECT_PLAN.md`, `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`, taxonomías y propuestas genéricas.                           | Se mantienen; revisar antes de publicar.                                                          |
| Pendiente de autorización | `public/images/branding/*` (escudo, EURECA-PRO, logos institucionales y de terceros), `public/images/videos/*.jpg` y metadatos de los 10 vídeos de YouTube, `editorial/sources/` y `editorial/reviews/`, guías institucionales (`guides` vacío). | No publicar en la web hasta validación/autorización; documentar el riesgo en repositorio público. |
| Generado                  | `node_modules/`, `dist/`, `.astro/`, `playwright-report/`, `test-results/`, `sbom.cdx.json`, `estado_tree.md`, `.opencode/node_modules/`, cachés.                                                                                                | Excluidos por `.gitignore`; no versionar.                                                         |
| Privado/local             | No se identificaron materiales privados. Rutas reservadas: `editorial/private/`, `editorial/drafts/`, `editorial/internal/`, `docs/internal/`, `docs/private/`, `local/`, `private/`.                                                            | Ignoradas por `.gitignore`; no versionar.                                                         |
| Temporal                  | `estado_tree.md` (1,1 MB), informes de Playwright, `test-results/`, `sbom.cdx.json`.                                                                                                                                                             | Locales; no versionar; publicar informes como artefactos de CI.                                   |
| Dependencias              | `package.json`, `package-lock.json`; `.opencode/package.json` y lockfile ignorados por `.opencode/.gitignore`.                                                                                                                                   | Mantener lockfile; instalación reproducible.                                                      |
| Configuración local       | `.env` (no existe), `.opencode/` (skill/agente y dependencias locales).                                                                                                                                                                          | No versionar secretos; el skill/agente puede conservarse como evidencia.                          |

## 9. Pruebas y comprobaciones ejecutadas

| Comprobación                          | Resultado observado                                                                       |
| ------------------------------------- | ----------------------------------------------------------------------------------------- |
| `git rev-parse --is-inside-work-tree` | `fatal: not a git repository`; `.git` ausente.                                            |
| `npm ci`                              | 419 paquetes; exit 0; lockfile v3.                                                        |
| `npm run format:check`                | Correcto.                                                                                 |
| `npm run lint`                        | Correcto.                                                                                 |
| `npm run check`                       | 0 errores, 0 warnings, 1 hint (`tseslint.config` deprecado).                              |
| `npm run validate:content`            | 35 vídeos, 35 borradores.                                                                 |
| `npm test`                            | 25 pruebas unitarias superadas.                                                           |
| `npm run build`                       | 54 páginas estáticas; exit 0.                                                             |
| `npm run check:dist`                  | 35 borradores no aparecen en `dist/` (slugs).                                             |
| `npm run sbom`                        | `sbom.cdx.json` generado (CycloneDX).                                                     |
| `npm run test:e2e`                    | 13 pruebas superadas (8 funcionales + 5 axe).                                             |
| Verificación de enlaces en `dist/`    | 54 HTML; sin enlaces ni recursos locales rotos; sin `href`/`src` absolutos fuera de base. |
| Recursos externos en `dist/`          | Sin `src`/`poster` externos, sin `url(https…)`, sin `@import` externo, sin iframes.       |
| Thumbnails de borradores en `dist/`   | 10 thumbnails presentes (hallazgo H-01).                                                  |
| `npm audit --json`                    | 4 moderadas, 0 altas, 0 críticas.                                                         |
| URLs institucionales                  | Organización 200; repositorio 404; `.github` 404; Pages 404; web institucional 200.       |
| SHA de acciones                       | Los 8 SHA coinciden con sus tags.                                                         |

## 10. Evidencias verificables

- Expediente y matriz: `docs/audits/github-pages-2026-12-17/EVIDENCE_MATRIX.md`.
- Estado Git: EV-0002.
- Escaneo de secretos: EV-0003.
- Auditoría npm: EV-0004.
- URLs: EV-0005.
- SHA de acciones: EV-0006.
- Instalación y cadena de calidad: EV-0007–EV-0010.
- Borradores y thumbnails: EV-0011, EV-0015, EV-0016.
- Pruebas e2e/axe: EV-0012.
- Enlaces y recursos externos: EV-0013, EV-0014.

## 11. Problemas encontrados

1. **H-01 (MEDIUM):** los thumbnails de los 10 vídeos en `draft` se copian a `dist/images/videos/`; no se publican páginas de vídeo, pero los assets sí quedan en el artefacto.
2. **H-02 (MEDIUM):** el directorio no es un repositorio Git; `docs/PROJECT_STATUS.md` declaraba un repositorio inicializado. No hay historial ni ficheros versionados que revisar.
3. **H-03 (LOW):** 4 vulnerabilidades moderadas en dependencias transitivas de Astro; no hay altas ni críticas.
4. **H-04 (LOW):** 1 hint de deprecación en `eslint.config.js`.
5. **H-05 (INFO):** no se detectaron secretos, `.env` ni claves.
6. **H-06 (INFO):** acciones pinneadas correctamente.
7. **H-07 (INFO):** repositorio remoto, `.github` de organización y Pages no existen a la fecha.
8. **H-08 (INFO):** el índice de búsqueda de producción está vacío y no hay títulos de borradores en HTML.
9. **H-09 (INFO):** no hay recursos externos ni iframes en `dist/`.

## 12. Correcciones realizadas

No se han realizado correcciones de producto en esta fase. Se han abierto acciones:

- A-01: excluir thumbnails de borradores de `dist/` y verificarlo.
- A-02: documentar la ausencia de Git y solicitar inicialización/commit autorizado.
- A-03: seguimiento de vulnerabilidades moderadas.
- A-04: evaluar migración de `tseslint.config`.

## 13. Riesgos pendientes

| Riesgo                                                     | Estado  | Mitigación                                |
| ---------------------------------------------------------- | ------- | ----------------------------------------- |
| Publicación de branding sin validación institucional.      | Abierto | Bloquear publicación; solicitar HR-0004.  |
| Publicación de vídeos sin autorización ni transcripciones. | Abierto | Mantener `draft`; solicitar HR-0006.      |
| Licencias sin definir.                                     | Abierto | Propuesta documentada; solicitar HR-0005. |
| Thumbnails de borradores en `dist/`.                       | Abierto | Corregir en CP03 y verificar en CI.       |
| Ausencia de repositorio Git.                               | Abierto | Acción humana; documentar.                |
| CI real no ejecutado.                                      | Abierto | Primer run tras crear el repositorio.     |
| Vulnerabilidades moderadas.                                | Abierto | Seguimiento; no aplicar `--force`.        |
| CSP/cabeceras limitadas en Pages.                          | Abierto | Documentar; evaluar CSP por `<meta>`.     |
| Accesibilidad manual pendiente.                            | Abierto | Checklist y revisión humana.              |

## 14. Limitaciones

- No hay repositorio Git: no se pueden revisar ficheros versionados ni historial.
- No se ha verificado el despliegue real en GitHub Pages.
- No se ha verificado la autorización institucional de branding, vídeos, transcripciones, guías ni licencias.
- Las pruebas e2e se ejecutaron en local con Chromium; no cubren todos los navegadores ni WCAG.
- El escaneo de secretos es estático y no sustituye una revisión de seguridad manual.
- La revisión independiente por `process-auditor` se ha realizado; su informe está en `process-auditor-review.md` y la aceptación humana sigue pendiente.

## 15. Intervenciones humanas necesarias

1. Autorizar la inicialización de Git y el primer commit, si procede.
2. Autorizar la creación del repositorio remoto y la activación de Pages.
3. Validar institucionalmente el branding y autorizar su publicación.
4. Decidir las licencias de código, documentación y materiales educativos.
5. Autorizar los 10 vídeos, el canal institucional y las transcripciones.
6. Proporcionar las URLs y titularidad de las guías institucionales.
7. Revisar manualmente accesibilidad, privacidad y seguridad.
8. Aprobar la publicación final tras la auditoría final y aceptar la revisión independiente y las correcciones r02.

## 16. Resultado del gate

- **Inventario y baseline:** completados.
- **Clasificación:** completada.
- **Secretos:** sin indicios en el escaneo estático.
- **Build y pruebas:** correctos en local.
- **Publicación:** **bloqueada** por H-01 y por autorizaciones humanas/institucionales pendientes.
- **Gate de la fase inicial:** **PASS_WITH_WARNINGS**, con acciones correctivas abiertas; revisión independiente realizada y aceptación humana pendiente.
