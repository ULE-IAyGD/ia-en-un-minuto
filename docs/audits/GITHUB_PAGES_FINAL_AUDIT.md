# Auditoría final — preparación para publicación pública y GitHub Pages

- **Fecha:** 2026-12-17
- **Versión:** 1.1 (r02, tras revisión independiente)
- **Run ID:** `2026-12-17-github-pages-r01`
- **Fase:** 8 — Auditoría final
- **Estado:** preparación técnica local completada; **publicación bloqueada** por autorizaciones humanas e institucionales y por la aceptación humana de la revisión independiente y de las correcciones r02.
- **Responsable:** agente de IA en el entorno local.
- **Modelo/agente conocido:** `vllm-proxy/deepseek-ai/DeepSeek-V4-Flash`.
- **Revisor independiente:** `process-auditor`; informe en `docs/audits/github-pages-2026-12-17/process-auditor-review.md`; hallazgos REV-01…REV-14 corregidos o documentados en r02; aceptación humana pendiente.
- **Procedimiento:** `docs/audits/README.md`, skill `ai-process-audit` y expediente `docs/audits/github-pages-2026-12-17/`.

## 0. Convención de identificadores

- `RUN-D-xxxx`: decisiones de la ejecución de auditoría (`AI_DECISION_LOG.md`).
- `PROJ-D-xx`: autorizaciones o decisiones pendientes del proyecto (`docs/PROJECT_STATUS.md` §8).
- `PLAN-D-xx`: decisiones históricas de la Fase 0 (`PROJECT_PLAN.md`).
- `HR-xxxx`: supervisiones humanas (`HUMAN_REVIEW_LOG.md`).
- `REV-xxxx`: hallazgos de la revisión independiente (`process-auditor-review.md`).
- `H-xxxx`, `EV-xxxx`, `CL-xxxx`, `A-xxxx`: hallazgos, evidencias, afirmaciones y acciones de la ejecución.

## 1. Resumen ejecutivo y cumplimiento del objetivo

Se ha preparado localmente el repositorio para su publicación pública y despliegue en GitHub Pages sin modificar el diseño visual, la arquitectura ni los contenidos existentes. Se han revisado y actualizado `.gitignore`, la configuración estática, las rutas y assets, el CI, el despliegue, la seguridad, la privacidad, la documentación y las auditorías.

Resultados principales:

- Build estático correcto: 54 páginas.
- 25 pruebas unitarias y 13 pruebas e2e/axe superadas en local.
- 35 borradores y sus 10 miniaturas no aparecen en `dist/`.
- 54 HTML y 1 CSS sin enlaces/recursos locales rotos y sin recursos externos en la carga inicial.
- CI configurado con auditoría npm, validación, pruebas, build, borradores, enlaces, SBOM y e2e.
- Despliegue configurado con acciones oficiales de Pages, permisos mínimos y dependencia del CI.
- Sin secretos detectados; datos personales y rutas locales redactados.
- Propuesta de licencias documentada, sin aplicar.

**La publicación no está autorizada.** El repositorio remoto, GitHub Pages y el despliegue real no existen o no están activos. El branding, las licencias, los 10 vídeos, las transcripciones y las guías siguen pendientes de autorización. La revisión independiente de esta auditoría se ha realizado; la aceptación humana de sus hallazgos y correcciones sigue pendiente.

## 2. Alcance, exclusiones y baseline

**Alcance:** preparación local del repositorio `ia-en-un-minuto` para publicación pública y despliegue en GitHub Pages, incluyendo auditoría inicial, `.gitignore`, licencias propuestas, clasificación editorial, configuración de Pages, CI, despliegue, seguridad, privacidad, documentación y auditoría final.

**Exclusiones:** creación del repositorio remoto, activación de Pages, publicación de contenidos, aplicación definitiva de licencias, validación institucional de branding y vídeos, revisión manual de accesibilidad/seguridad/privacidad, commits y pushes.

**Baseline:** directorio local del proyecto (ruta no versionada); sin `.git`; Node v22.23.5; npm 10.9.9; Astro 7.5.2; Playwright 1.66.0; lockfile v3; 35 vídeos en `draft`; 54 páginas en `dist/`.

### 2.1. Supuestos

- El repositorio se publicará como sitio de proyecto en GitHub Pages con `site: 'https://ule-iaygd.github.io'` y `base: '/ia-en-un-minuto/'`.
- El estado de la organización, el repositorio y Pages puede cambiar; las comprobaciones son válidas a fecha 2026-12-17.
- Los 35 contenidos son propuestas editoriales en `draft`; los 10 vídeos de YouTube y sus miniaturas están pendientes de autorización.
- El branding copiado del portal institucional está pendiente de validación institucional.
- Las licencias definitivas están pendientes de autorización jurídica e institucional.
- No se han identificado secretos, datos personales ni credenciales en el árbol revisado tras la redacción.
- El CI real no se ha ejecutado porque el repositorio remoto no existe.
- La revisión independiente no reproduce comandos, build, tests, CI ni red; sus resultados son reportados por el autor.

## 3. Metodología observable y limitaciones

La auditoría se ha realizado mediante:

- Inspección estática del árbol, incluidos ficheros ocultos.
- Lectura de `PROMPT.md`, `AGENTS.md`, documentación, ADR y workflows.
- Escaneo de secretos y de datos personales.
- Auditoría de dependencias y verificación de instalación reproducible.
- Ejecución de la cadena de calidad local completa.
- Build y verificación de enlaces, assets y recursos externos en `dist/`.
- Comprobación de disponibilidad de URLs y de SHA de acciones.
- Validación de sintaxis YAML.
- Registro de checkpoints, decisiones, evidencias y gates.

Limitaciones:

- No hay repositorio Git: no se pueden revisar ficheros versionados ni historial.
- No se ha ejecutado el CI en GitHub ni el despliegue real en Pages.
- Las pruebas e2e se han ejecutado en Chromium; no cubren todos los navegadores ni WCAG completo.
- El escaneo de secretos es estático y no sustituye una revisión de seguridad manual.
- La revisión independiente se ha realizado; la aceptación humana de sus hallazgos y correcciones está pendiente.
- Las autorizaciones institucionales están pendientes.

### 3.1. Fuentes consultadas

- `PROMPT.md`, `AGENTS.md`, `PROJECT_PLAN.md`.
- `docs/PROJECT_STATUS.md`, `docs/REQUIREMENTS_TRACEABILITY.md`, `docs/audits/README.md`.
- `docs/architecture/OVERVIEW.md`, `docs/deployment/README.md`, `docs/security/README.md`, `docs/privacy/README.md`, `docs/accessibility/README.md`.
- `docs/decisions/ADR-0001`…`ADR-0004`.
- `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`.
- `editorial/README.md`, `docs/editorial/README.md`, `editorial/sources/`, `editorial/reviews/`.
- Workflows `.github/workflows/ci.yml`, `deploy.yml`, `security.yml`; `.github/dependabot.yml`.
- Documentación oficial de Astro, GitHub Pages y GitHub Actions ya citada en la auditoría de Fase 0.
- Comandos locales ejecutados y registrados en `EVIDENCE_MATRIX.md`.
- Informe de revisión independiente `process-auditor-review.md`.

## 4. Checkpoints y revisiones

| CP   | Tema                            | Registro                                                                                        | Estado             | Evidencia                                                         |
| ---- | ------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------ | ----------------------------------------------------------------- |
| CP00 | Baseline e inventario           | `github-pages-2026-12-17/CP00-baseline-r01.md`                                                  | PASS_WITH_WARNINGS | EV-0001…EV-0016                                                   |
| CP01 | Plan y criterios                | `CP01-plan-r01.md`                                                                              | PASS               | `CHECKPOINT_PLAN.md`, `QUALITY_GATES.md`                          |
| CP02 | Preparación del repositorio     | `CP02-repo-prep-r01.md`                                                                         | PASS_WITH_WARNINGS | EV-0017…EV-0020                                                   |
| CP03 | Adaptación a GitHub Pages       | `CP03-pages-r01.md`                                                                             | PASS_WITH_WARNINGS | EV-0021…EV-0025                                                   |
| CP04 | Integración continua            | `CP04-ci-r01.md`                                                                                | PASS_WITH_WARNINGS | EV-0026…EV-0029                                                   |
| CP05 | Despliegue continuo             | `CP05-deploy-r01.md`                                                                            | PASS_WITH_WARNINGS | EV-0030, EV-0031                                                  |
| CP06 | Seguridad y privacidad          | `CP06-security-privacy-r01.md`                                                                  | PASS_WITH_WARNINGS | EV-0032…EV-0037                                                   |
| CP07 | Documentación                   | `CP07-docs-r01.md`                                                                              | PASS_WITH_WARNINGS | EV-0038…EV-0040                                                   |
| CP08 | Auditoría final                 | Este documento                                                                                  | PASS_WITH_WARNINGS | Evidencias de CP00–CP07                                           |
| CP09 | Revisión independiente y cierre | `process-auditor-review.md`; `CP09-independent-review-r01.md`; `CP09-independent-review-r02.md` | PASS_WITH_WARNINGS | Revisión realizada; correcciones r02; aceptación humana pendiente |

## 5. Decisiones relevantes y alternativas

| Decisión                                                          | Justificación                                                                                          | Alternativas descartadas                                |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| Solo cambios locales; sin commits, pushes ni operaciones remotas. | Restricción humana explícita y `AGENTS.md` §3.                                                         | Operar en remoto sin autorización.                      |
| Mantener Astro 7.5.2 y TypeScript 6.0.3.                          | Compatibilidad declarada con `@astrojs/check`; lockfile reproducible.                                  | TypeScript 7; actualización mayor sin revisión.         |
| No inicializar Git ni crear commits.                              | Prohibición de commits; no hay `.git`.                                                                 | `git init` y commit inicial no autorizados.             |
| `.gitignore` ampliado y verificado.                               | Excluye artefactos, cachés, informes, credenciales y configuración local; conserva fuentes y lockfile. | Confiar solo en el `.gitignore` anidado de `.opencode`. |
| Propuesta de licencias diferenciada, no aplicada.                 | `PROMPT.md` §22 exige autorización institucional.                                                      | Añadir `LICENSE` sin autorización.                      |
| `postbuild` retira miniaturas de borradores de `dist/`.           | Evita publicar assets de contenidos no publicados sin alterar el diseño.                               | Dejar las miniaturas en el artefacto.                   |
| `check:links` versionado y ejecutado en CI.                       | Valida rutas, assets y recursos externos bajo `base`.                                                  | Confiar solo en e2e o verificación manual.              |
| `npm audit --audit-level=high` en el CI.                          | El despliegue debe depender de comprobaciones obligatorias.                                            | Dejar la auditoría solo en `security.yml`.              |
| Workflow reutilizable `ci.yml` como gate del despliegue.          | Evita duplicación y garantiza los mismos gates.                                                        | Duplicar checks o usar `workflow_run`.                  |
| No añadir `actions/configure-pages`.                              | El build ya usa `site`/`base` fijos; añadirla después no cambia el artefacto.                          | Añadir una acción que no aporta al artefacto actual.    |
| No añadir CSP en esta iteración.                                  | Pages no permite cabeceras; una CSP por `<meta>` requiere revisión y puede romper scripts/estilos.     | CSP por `<meta>` sin revisión.                          |
| Redactar identidad de cuenta y rutas locales.                     | Evita datos personales en el repositorio público.                                                      | Mantener datos personales en docs públicas.             |
| Mantener branding y miniaturas con autorización pendiente.        | `AGENTS.md` §5 exige conservar recursos y no inventar logotipos; la publicación está bloqueada.        | Eliminar recursos o sustituirlos sin autorización.      |

El detalle y el origen de cada decisión están en `AI_DECISION_LOG.md`.

## 6. Hallazgos, correcciones y revisión independiente

| ID   | Gravedad | Hallazgo                                                                                                                            | Corrección                                                                              | Estado                |
| ---- | -------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------- |
| H-01 | MEDIUM   | Miniaturas de borradores presentes en `dist/`.                                                                                      | `postbuild` + `check:dist`; verificado.                                                 | Cerrado               |
| H-02 | MEDIUM   | El directorio no era un repositorio Git, aunque el estado lo declaraba inicializado.                                                | Estado corregido; acción humana pendiente.                                              | Abierto (HR)          |
| H-03 | LOW      | 4 vulnerabilidades moderadas de compilación.                                                                                        | Documentadas; seguimiento con Dependabot; no `--force`.                                 | Abierto (seguimiento) |
| H-04 | LOW      | Hint de `tseslint.config` deprecado.                                                                                                | Migrado a `defineConfig`; 0 hints.                                                      | Cerrado               |
| H-05 | INFO     | Sin secretos, `.env` ni claves.                                                                                                     | Verificado.                                                                             | Cerrado               |
| H-06 | INFO     | Acciones pinneadas correctamente.                                                                                                   | Verificado.                                                                             | Cerrado               |
| H-07 | INFO     | Repositorio, `.github` y Pages no existen.                                                                                          | Documentado; recheck antes de operar.                                                   | Abierto (externo)     |
| H-08 | INFO     | Índice de búsqueda vacío; sin títulos de borradores en HTML.                                                                        | Verificado.                                                                             | Cerrado               |
| H-09 | INFO     | Sin recursos externos ni iframes en `dist/`.                                                                                        | Verificado.                                                                             | Cerrado               |
| H-11 | INFO     | `.gitignore` verificado en repositorio temporal.                                                                                    | Documentado.                                                                            | Cerrado               |
| H-12 | MEDIUM   | Branding, terceros y miniaturas pendientes de autorización.                                                                         | Documentado; publicación bloqueada.                                                     | Abierto (HR)          |
| H-19 | INFO     | CI con gates y artefactos.                                                                                                          | Verificado localmente.                                                                  | Cerrado               |
| H-22 | LOW      | 4 vulnerabilidades moderadas.                                                                                                       | Seguimiento.                                                                            | Abierto               |
| H-27 | LOW      | Despliegue no ejecutado.                                                                                                            | Pendiente de repo/Pages.                                                                | Abierto (HR)          |
| H-29 | MEDIUM   | Datos personales/locales en documentación pública.                                                                                  | Redactados.                                                                             | Cerrado localmente    |
| H-33 | LOW      | HTML5 admite cualquier URL HTTPS/local.                                                                                             | Documentado; política de hosts pendiente.                                               | Abierto               |
| H-39 | LOW      | Auditoría final/checklist pendientes en CP07.                                                                                       | Completados en CP08.                                                                    | Cerrado               |
| H-41 | MEDIUM   | Revisión independiente no realizada en CP08.                                                                                        | Realizada en CP09; informe en `process-auditor-review.md`; hallazgos corregidos en r02. | Cerrado               |
| H-42 | HIGH     | La publicación pública sigue bloqueada por autorizaciones humanas/institucionales y por la aceptación de la revisión independiente. | Checklist y acciones humanas; publicación no autorizada.                                | Abierto (bloqueante)  |
| H-45 | HIGH     | REV-01: la matriz de evidencias reproducía datos personales que decía haber redactado.                                              | EV-0032 redactada y documentación reescaneada; r02.                                     | Cerrado en r02        |

### 6.1. Hallazgos de la revisión independiente

El informe completo está en `process-auditor-review.md`. La revisión se realizó en CP09; los hallazgos se corrigen o documentan en r02.

| REV    | Gravedad   | Hallazgo                                                  | Corrección / estado                                                               |
| ------ | ---------- | --------------------------------------------------------- | --------------------------------------------------------------------------------- |
| REV-01 | HIGH       | Datos personales en la matriz de evidencias.              | EV-0032 redactada; reescaneo sin coincidencias. Cerrado en r02.                   |
| REV-02 | HIGH       | `CHECKPOINT_PLAN` contradecía los CP realizados.          | Plan actualizado; CP00–CP08 SELF_REVIEW, CP09 independiente. Cerrado en r02.      |
| REV-03 | MEDIUM     | Referencia a `HR-0020` inexistente.                       | Sustituida por `HR-0010`; registro humano actualizado. Cerrado en r02.            |
| REV-04 | MEDIUM     | Colisión de identificadores `D-xx`.                       | Convención `RUN-D`/`PROJ-D`/`PLAN-D`/`HR` aplicada. Cerrado en r02.               |
| REV-05 | MEDIUM     | `PROJECT_PLAN` describía el estado de Fase 0 como actual. | Marcado como documento histórico; IDs `PLAN-D-xx`. Cerrado en r02.                |
| REV-06 | MEDIUM     | Discrepancia sobre `.git` en la auditoría de Fase 0.      | Addendum sobre ausencia de `.git` y falta de historial. Cerrado en r02.           |
| REV-07 | MEDIUM     | Evidencias sobreclasificadas como `VERIFIED`.             | Matriz reclasificada en observadas/reportadas/no verificadas. Cerrado en r02.     |
| REV-08 | MEDIUM     | Cita de EV-0008 para 0 hints.                             | Citas corregidas a EV-0028; EV-0008 queda como ejecución inicial. Cerrado en r02. |
| REV-09 | MEDIUM     | H-42 omitido y `PENDING` usado como gravedad.             | H-42 añadido; gravedad y estado separados. Cerrado en r02.                        |
| REV-10 | LOW/MEDIUM | `check-links` no cubría `poster`, `srcset` ni `<link>`.   | Script ampliado y ejecutado; documentación ajustada. Cerrado en r02.              |
| REV-11 | LOW/MEDIUM | Estado de la revisión independiente no incorporado.       | CP09 creado; informe incorporado. Cerrado en r02.                                 |
| REV-12 | LOW/MEDIUM | `QUALITY_GATES` desactualizado.                           | Registro actualizado y con historial de reauditoría. Cerrado en r02.              |
| REV-13 | LOW        | Faltaban supuestos y fuentes en la auditoría final.       | Secciones añadidas. Cerrado en r02.                                               |
| REV-14 | LOW        | Inventario “no modificados” no verificable sin Git.       | Marcado como reportado/no verificado. Cerrado en r02.                             |

La revisión independiente se realizó en CP09 y no se atribuye a los CP00–CP08. La aceptación humana de la revisión y de las correcciones sigue pendiente (HR-0010).

## 7. Quality Gates y evidencias

| Gate                                  | Resultado            | Evidencia                                      |
| ------------------------------------- | -------------------- | ---------------------------------------------- |
| QG01 Alcance y baseline               | PASS                 | CP00, README                                   |
| QG02 Restricciones                    | PASS                 | Sin commits/operaciones remotas                |
| QG03 Rutas y versiones                | PASS_WITH_WARNINGS   | EV-0021, EV-0024                               |
| QG04 Afirmaciones trazadas            | PASS_WITH_WARNINGS   | `EVIDENCE_MATRIX.md`                           |
| QG05 Sin resultados ficticios         | PASS_WITH_WARNINGS   | Matriz reclasificada; REV-07                   |
| QG06 Decisiones documentadas          | PASS                 | `AI_DECISION_LOG.md`; D-0001…D-0040            |
| QG07 Riesgos explícitos               | PASS                 | Este documento                                 |
| QG08 Checkpoints contemporáneos       | PASS_WITH_WARNINGS   | CP00–CP08                                      |
| QG09 Validación técnica               | PASS_WITH_WARNINGS   | EV-0027 (reportado)                            |
| QG10 Revisión independiente           | PASS_WITH_WARNINGS   | `process-auditor-review.md`; CP09              |
| QG11 Privacidad de registros          | PASS_WITH_WARNINGS   | EV-0032; r01 FAIL por REV-01, corregido en r02 |
| QG12 Aprobaciones/conflictos          | PENDING_HUMAN_REVIEW | `HUMAN_REVIEW_LOG.md`                          |
| QG13 Entregables completos            | PASS_WITH_WARNINGS   | Inventario §10                                 |
| QG14 Acciones correctivas             | PASS_WITH_WARNINGS   | H-22/H-32/H-42; REV-01…REV-14                  |
| QG15 Build reproducible               | PASS_WITH_WARNINGS   | EV-0007, EV-0010                               |
| QG16 Sin borradores/assets en `dist/` | PASS                 | EV-0022, EV-0023                               |
| QG17 Rutas y enlaces                  | PASS_WITH_WARNINGS   | EV-0024, EV-0045                               |
| QG18 Acciones y permisos              | PASS_WITH_WARNINGS   | EV-0006, EV-0030                               |
| QG19 Despliegue condicionado al CI    | PASS_WITH_WARNINGS   | EV-0030                                        |
| QG20 Sin secretos                     | PASS_WITH_WARNINGS   | EV-0003                                        |
| QG21 Privacidad en carga inicial      | PASS_WITH_WARNINGS   | EV-0012, EV-0014                               |
| QG22 Accesibilidad automatizada       | PASS_WITH_WARNINGS   | EV-0012                                        |
| QG23 Licencias propuestas             | PASS_WITH_WARNINGS   | ADR-0004                                       |
| QG24 Checklist de publicación         | PASS_WITH_WARNINGS   | `PUBLICATION_CHECKLIST.md`                     |
| QG25 Autorizaciones explícitas        | PENDING_HUMAN_REVIEW | `HUMAN_REVIEW_LOG.md`                          |

## 8. Riesgos residuales y decisiones pendientes

| Riesgo / decisión                                       | Estado     | Acción                                                |
| ------------------------------------------------------- | ---------- | ----------------------------------------------------- |
| Publicación sin autorización institucional.             | Bloqueante | HR-0003, HR-0004, HR-0005, HR-0006, HR-0008, HR-0010. |
| Branding y recursos de terceros sin validar.            | Abierto    | Validación institucional y revisión de licencias.     |
| Vídeos, miniaturas y transcripciones sin autorizar.     | Abierto    | PROJ-D-06; revisión humana.                           |
| Repositorio Git no inicializado.                        | Abierto    | PROJ-D-17; autorización humana.                       |
| CI y despliegue no ejecutados en GitHub.                | Abierto    | Primer run tras crear el repo y Pages.                |
| Vulnerabilidades moderadas de compilación.              | Abierto    | Dependabot; actualización compatible.                 |
| CSP/cabeceras limitadas en Pages.                       | Abierto    | Evaluar CSP por `<meta>` y documentar.                |
| HTML5 sin política de hosts.                            | Abierto    | PROJ-D-19.                                            |
| Revisión manual de accesibilidad/privacidad/seguridad.  | Abierto    | HR-0009 y checklist.                                  |
| Revisión independiente realizada; aceptación pendiente. | Abierto    | HR-0010; `process-auditor-review.md`.                 |

## 9. Clasificación de contenidos públicos y privados

| Categoría                 | Elementos                                                                                                                       | Tratamiento                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Público seguro            | Código, tests, configuración, workflows, documentación, taxonomías, propuestas genéricas y plantillas.                          | Versionable tras revisión.                                                               |
| Pendiente de autorización | Branding, logos de terceros, fuente de iconos, miniaturas y metadatos de los 10 vídeos, fuentes/revisiones editoriales y guías. | No publicar en la web hasta autorización; revisar antes de hacer público el repositorio. |
| Generado                  | `node_modules/`, `dist/`, `.astro/`, informes, SBOM, `estado_tree.md`, `.opencode/node_modules/`.                               | Excluido por `.gitignore`; no versionar.                                                 |
| Privado/local             | No se identificaron materiales privados; rutas reservadas ignoradas.                                                            | Mantener fuera del repositorio.                                                          |
| Temporal                  | Informes de Playwright, `test-results/`, SBOM local.                                                                            | Artefactos de CI o locales; no versionar.                                                |

## 10. Inventario de entregables y archivos modificados

### 10.1. Creados

- `docs/audits/GITHUB_PAGES_INITIAL_AUDIT.md`.
- `docs/audits/GITHUB_PAGES_FINAL_AUDIT.md`.
- `docs/audits/github-pages-2026-12-17/README.md`.
- `docs/audits/github-pages-2026-12-17/CHECKPOINT_PLAN.md`.
- `docs/audits/github-pages-2026-12-17/AI_DECISION_LOG.md`.
- `docs/audits/github-pages-2026-12-17/AI_INTERACTION_LOG.md`.
- `docs/audits/github-pages-2026-12-17/EVIDENCE_MATRIX.md`.
- `docs/audits/github-pages-2026-12-17/HUMAN_REVIEW_LOG.md`.
- `docs/audits/github-pages-2026-12-17/QUALITY_GATES.md`.
- `docs/audits/github-pages-2026-12-17/CP00-baseline-r01.md` … `CP08-final-r01.md`.
- `docs/audits/github-pages-2026-12-17/process-auditor-review.md`.
- `docs/audits/github-pages-2026-12-17/CP09-independent-review-r01.md` y `CP09-independent-review-r02.md`.
- `docs/decisions/ADR-0004-licencias-propuestas.md`.
- `docs/deployment/PUBLICATION_CHECKLIST.md`.
- `scripts/remove-draft-assets.mjs`.
- `scripts/check-links.mjs`.

### 10.2. Modificados

- `.gitignore`.
- `package.json`.
- `eslint.config.js`.
- `scripts/check-no-drafts.mjs`.
- `.github/workflows/ci.yml`.
- `.github/workflows/security.yml`.
- `.github/workflows/deploy.yml`.
- `.github/pull_request_template.md`.
- `README.md`.
- `CHANGELOG.md`.
- `CONTRIBUTING.md`.
- `SECURITY.md`.
- `PROJECT_PLAN.md` (redacción de ruta local).
- `docs/PROJECT_STATUS.md`.
- `docs/REQUIREMENTS_TRACEABILITY.md`.
- `docs/audits/README.md`.
- `docs/audits/phase-0-audit.md` (addendum de redacción y `.git`).
- `docs/audits/GITHUB_PAGES_INITIAL_AUDIT.md` (estado de revisión actualizado).
- `docs/audits/github-pages-2026-12-17/` (matriz, gates, plan, logs y CP09 actualizados).
- `docs/decisions/README.md`.
- `docs/architecture/OVERVIEW.md`.
- `docs/deployment/README.md`.
- `docs/security/README.md`.
- `docs/privacy/README.md`.
- `docs/editorial/README.md`.
- `editorial/README.md`.

### 10.3. No modificados

- `src/` (código de producto).
- `tests/` (suites existentes).
- `public/` (recursos existentes).
- `astro.config.ts` (ya tenía `site`/`base` correctos).
- `package-lock.json` (sin cambios).
- `AGENTS.md`, `PROMPT.md`.
- `docs/accessibility/README.md` (sin cambios en esta iteración).
- ADR-0001…ADR-0003 (sin cambios).

> Sin repositorio Git no hay `git diff`, hashes ni historial; esta lista se basa en la inspección del autor y se marca como **REPORTADO/UNVERIFIED**. Debe verificarse con `git status`/`git diff` o hashes tras la inicialización autorizada de Git.

## 11. Evidencias de pruebas ejecutadas

| Prueba                         | Resultado                                                                  | Evidencia                 |
| ------------------------------ | -------------------------------------------------------------------------- | ------------------------- |
| `npm ci`                       | 419 paquetes; exit 0                                                       | EV-0007                   |
| `npm audit --audit-level=high` | Exit 0; 4 moderadas; 0 altas/críticas                                      | EV-0004, EV-0034          |
| `npm run format:check`         | Correcto tras formatear 3 documentos                                       | EV-0008, EV-0040, EV-0046 |
| `npm run lint`                 | Correcto                                                                   | EV-0008, EV-0040, EV-0046 |
| `npm run check`                | 0 errores/0 warnings/0 hints (EV-0008 fue la ejecución inicial con 1 hint) | EV-0028, EV-0040          |
| `npm run validate:content`     | 35 vídeos, 35 borradores                                                   | EV-0008, EV-0046          |
| `npm test`                     | 25 unitarias                                                               | EV-0009, EV-0046          |
| `npm run build`                | 54 páginas; 10 miniaturas retiradas                                        | EV-0010, EV-0022, EV-0046 |
| `npm run check:dist`           | 35 slugs y 10 miniaturas ausentes                                          | EV-0023, EV-0046          |
| `npm run check:links`          | 54 HTML/1 CSS sin roturas ni recursos externos                             | EV-0024, EV-0045          |
| `npm run test:e2e`             | 13 pruebas                                                                 | EV-0012, EV-0046          |
| `npm run sbom`                 | SBOM generado                                                              | EV-0027, EV-0046          |
| SHA de acciones                | 8 coincidencias                                                            | EV-0006                   |
| Sintaxis YAML                  | Válida                                                                     | EV-0029                   |
| Escaneo de secretos            | Sin hallazgos                                                              | EV-0003                   |
| Datos personales               | Redactados; reescaneo sin coincidencias                                    | EV-0032, EV-0044          |

## 12. Acciones manuales necesarias en GitHub

1. Autorizar la inicialización de Git y el primer commit (PROJ-D-17).
2. Aceptar la revisión independiente y las correcciones r02 (HR-0010).
3. Crear el repositorio público `ULE-IAyGD/ia-en-un-minuto` con descripción, homepage y topics.
4. Habilitar Pages con origen **GitHub Actions**.
5. Proteger `main` y configurar el entorno `github-pages`.
6. Revisar permisos de Actions, Dependabot, CodeQL y Security Advisories.
7. Comprobar si existe el repositorio `.github` de la organización y analizar su reutilización sin modificarlo.
8. Ejecutar el primer CI y verificar todos los jobs.
9. Ejecutar el primer despliegue y verificar la URL publicada.
10. Revisar manualmente accesibilidad, privacidad y seguridad.
11. Validar branding, licencias, vídeos, transcripciones y guías.
12. Aprobar la publicación final tras aceptar la revisión independiente.

## 13. Limitaciones detectadas

- No hay repositorio Git: no se puede revisar el historial ni verificar `.gitignore` en el repo real.
- El CI y el despliegue no se han ejecutado en GitHub.
- El dominio real de Pages no se ha verificado.
- Las pruebas automatizadas no cubren todos los navegadores ni WCAG completo.
- El escaneo de secretos es estático.
- La revisión independiente se ha realizado; las revisiones manuales y la aceptación humana de la revisión están pendientes.
- Las autorizaciones institucionales están pendientes.
- La CSP y las cabeceras de seguridad no se han aplicado.
- La política de hosts HTML5 no está definida.

## 14. Confirmación de preparación para publicación

**Preparación técnica:** la aplicación está preparada técnicamente para su publicación como sitio estático en GitHub Pages: compila, genera 54 páginas, excluye borradores y sus miniaturas, valida enlaces y assets, tiene CI y despliegue configurados con gates y permisos mínimos, y no contiene secretos detectables.

**Publicación:** **no autorizada y no realizada.** La publicación pública está bloqueada por:

- Autorizaciones institucionales de branding, licencias, vídeos, transcripciones y guías.
- Creación del repositorio remoto y activación de Pages.
- Inicialización de Git y primer commit.
- Aceptación humana de la revisión independiente y de las correcciones r02.
- Revisiones manuales de accesibilidad, privacidad y seguridad.
- CSP/cabeceras y política de hosts HTML5.

La revisión independiente detectó defectos de trazabilidad y privacidad (REV-01…REV-14); se han corregido o documentado en r02. Por tanto, no se declara que el sitio esté listo para publicación pública sin las acciones humanas de §12. La preparación técnica puede considerarse completada con las limitaciones y riesgos documentados.

## 15. Cómo verificar o reproducir el trabajo

```bash
npm ci
npm audit --audit-level=high
npm run format:check
npm run lint
npm run check
npm run validate:content
npm test
npm run build
npm run check:dist
npm run check:links
npm run test:e2e
npm run sbom
```

Revisar:

- `docs/audits/GITHUB_PAGES_INITIAL_AUDIT.md`.
- `docs/audits/GITHUB_PAGES_FINAL_AUDIT.md`.
- `docs/audits/github-pages-2026-12-17/` (checkpoints, evidencias, decisiones y gates).
- `docs/deployment/PUBLICATION_CHECKLIST.md`.
- `docs/decisions/ADR-0004-licencias-propuestas.md`.

## 16. Resultado del gate

- **Preparación técnica local:** PASS_WITH_WARNINGS.
- **Publicación:** PENDING_HUMAN_REVIEW.
- **Revisión independiente:** PASS_WITH_WARNINGS (realizada; REV-01…REV-14 corregidos/documentados en r02; aceptación humana pendiente).
- **Gate final:** **PASS_WITH_WARNINGS** para la preparación local; **publicación bloqueada** hasta completar las acciones humanas y aceptar la revisión independiente.
