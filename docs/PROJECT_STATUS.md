# Estado del proyecto — IA en la ULE en un minuto

- **Fecha:** 2026-12-17
- **Fase actual:** preparación local para publicación pública y GitHub Pages completada; auditoría final generada; revisión independiente realizada con hallazgos corregidos/documentados en r02; aceptación humana pendiente.
- **Auditoría:** inicial en `docs/audits/GITHUB_PAGES_INITIAL_AUDIT.md`; final en `docs/audits/GITHUB_PAGES_FINAL_AUDIT.md`; expediente en `docs/audits/github-pages-2026-12-17/`.
- **Estado global:** implementación local y preparación técnica completadas; publicación bloqueada por autorizaciones institucionales, revisiones manuales y aceptación de la revisión independiente.
- **Fuente de verdad:** `PROMPT.md`.

## 1. Resumen

Se ha generado una primera iteración funcional de la plataforma: sitio estático Astro 7 con TypeScript, contenido en Markdown/YAML, 35 propuestas editoriales en estado `draft` (25 propuestas sin vídeo y 10 vídeos de YouTube con identificador, duración y miniatura local), catálogo, páginas de colectivos y temáticas, búsqueda y filtros locales, fachada de privacidad con proveedores YouTube/HTML5, pruebas unitarias, funcionales y de accesibilidad, workflows de CI/seguridad/despliegue y documentación técnica y editorial.

Sobre esa base se ha realizado la preparación para publicación: auditoría inicial, revisión de `.gitignore`, propuesta de licencias, clasificación editorial, exclusión de miniaturas de borradores del artefacto, verificación de enlaces y recursos, actualización del CI y del despliegue, revisión de seguridad/privacidad y actualización documental.

No se ha creado el repositorio remoto, no se ha habilitado GitHub Pages y no se ha publicado ningún contenido. Se ha adoptado el modelo de licencias diferenciado (Apache-2.0 para código; CC BY 4.0 para contenidos, documentación y materiales metodológicos). El branding y los 10 vídeos de YouTube siguen pendientes de autorización de publicación; las transcripciones siguen pendientes. La revisión independiente por `process-auditor` se ha realizado (`process-auditor-review.md`); sus hallazgos REV-01…REV-14 se han corregido o documentado en r02, y la aceptación humana sigue pendiente (HR-0010).

## 2. Baseline local

| Elemento                    | Estado observado                                               |
| --------------------------- | -------------------------------------------------------------- |
| Directorio de trabajo       | Directorio local del proyecto (ruta no versionada)             |
| Repositorio Git             | No inicializado (`.git` ausente); sin commits                  |
| Remoto Git                  | No configurado                                                 |
| Node.js                     | v22.23.5                                                       |
| npm                         | 10.9.9                                                         |
| Git                         | 2.34.1                                                         |
| Lockfile                    | v3; `npm ci` instala 419 paquetes                              |
| Autenticación GitHub CLI    | Sesión autenticada comprobada en modo de solo lectura          |
| Permisos en la organización | Permisos suficientes comprobados; sin operaciones de escritura |

## 3. Estado de la organización y del repositorio remoto

Comprobaciones realizadas el 2026-12-17 mediante API pública y autenticada de solo lectura:

| Elemento                                                    | Resultado                              |
| ----------------------------------------------------------- | -------------------------------------- |
| Organización `ULE-IAyGD`                                    | Existe; creada el 2026-12-17T09:57:44Z |
| Repositorios públicos                                       | 0                                      |
| Repositorios privados visibles                              | 0                                      |
| Repositorio `ULE-IAyGD/.github`                             | No existe (`404`)                      |
| Repositorio `ULE-IAyGD/ia-en-un-minuto`                     | No existe (`404`)                      |
| GitHub Pages `https://ule-iaygd.github.io/ia-en-un-minuto/` | No disponible (`404`)                  |
| Web institucional `https://ia.unileon.es/`                  | Disponible (`200`)                     |

> El estado de la organización puede cambiar. Antes de cualquier operación remota deberá volver a comprobarse la autenticación, los permisos, la existencia del repositorio y de Pages, y solicitarse autorización expresa.

## 4. Primera iteración local

### 4.1. Implementado

- Astro 7.5.2, TypeScript 6.0.3 y salida estática.
- Configuración centralizada en `src/config/project.ts`; `astro.config.ts` importa `site` y `base`.
- Colecciones de contenido con esquemas Zod:
  - Vídeos en `src/content/videos/*.md`.
  - Colectivos en `src/content/audiences.json`.
  - Grupos temáticos en `src/content/category-groups.json`.
  - Categorías en `src/content/categories.json`.
- 35 propuestas editoriales en estado `draft`: 25 propuestas sin vídeo y 10 vídeos de YouTube con identificador, duración, fecha y miniatura local.
- Las 25 propuestas sin vídeo se marcan como «Saldrá pronto» en la demo local.
- Los 10 vídeos reales se han incorporado con `videoId`, miniatura local y `aiDisclosure`; siguen pendientes de transcripción y revisión humana.
- Aviso de transparencia en el pie y en cada vídeo: generación con diferentes herramientas de IA, como Google Gemini.
- Cabecera y pie con identidad institucional ULE: escudo, EURECA-PRO, barra verde, columnas de servicios, redes, aviso legal y logos institucionales.
- Recursos gráficos y fuente de iconos sociales copiados localmente desde el portal institucional; sin CDN externos.
- Páginas:
  - Inicio, catálogo, colectivos, grupos temáticos, categorías, guías, detalle de vídeo y 404.
  - URLs permanentes `/videos/[slug]/`.
- Búsqueda y filtros locales con estado en la URL.
- Fachada de privacidad y abstracción de proveedores YouTube/HTML5.
- Modo de demostración local que muestra borradores; el build de producción los excluye.
- Pruebas unitarias (25), funcionales y de accesibilidad (13).
- Scripts de validación de contenidos y de exclusión de borradores en `dist/`.
- Workflows de CI, seguridad y despliegue; Dependabot; plantillas de issue/PR.
- Documentación técnica y editorial inicial.
- `README.md`, `CONTRIBUTING.md`, `SECURITY.md` y `CHANGELOG.md`.

### 4.2. No implementado o pendiente

- Canal institucional, transcripciones revisadas y publicación de los 10 vídeos reales.
- Validación institucional de los recursos de branding copiados y autorización de publicación.
- Licencias adoptadas: Apache-2.0 para código y CC BY 4.0 para contenidos, documentación y materiales metodológicos.
- Repositorio remoto, GitHub Pages y despliegue real.
- Aceptación humana de la revisión independiente y de las correcciones r02 (la revisión ya se ha realizado).
- Comprobaciones manuales de accesibilidad con lectores de pantalla y personas usuarias.
- CSP y revisión de cabeceras en GitHub Pages.
- Revisión de seguridad manual independiente.
- Contenidos publicados.

## 5. Preparación para publicación (2026-12-17)

- Auditoría inicial en `docs/audits/GITHUB_PAGES_INITIAL_AUDIT.md` y expediente de proceso en `docs/audits/github-pages-2026-12-17/`.
- `.gitignore` ampliado y verificado: dependencias, compilaciones, cachés, informes, SBOM, credenciales, configuración local de `.opencode`, `estado_tree.md` y rutas editoriales privadas; se conservan `package.json`, `package-lock.json`, `src/`, `public/` y `docs/`.
- Licencias adoptadas y documentadas en `docs/decisions/ADR-0004-licencias-propuestas.md`: Apache-2.0 para código y CC BY 4.0 para contenidos, documentación y materiales metodológicos; `package.json` declara `Apache-2.0`.
- Clasificación de materiales editoriales públicos, pendientes de autorización y privados en `editorial/README.md` y `docs/editorial/README.md`.
- `scripts/remove-draft-assets.mjs` retira de `dist/` las miniaturas usadas solo por borradores; `check:dist` comprueba slugs y miniaturas.
- `scripts/check-links.mjs` verifica enlaces, assets, `base`, recursos externos, iframes y `search-index.json`; se ejecuta como `npm run check:links`.
- CI actualizado: auditoría npm, verificación de enlaces, `persist-credentials: false` y publicación de informes de Playwright como artefactos.
- Despliegue revisado: workflow reutilizable `ci.yml` como gate, permisos mínimos, acciones oficiales de Pages pinneadas, entorno `github-pages`, concurrencia y timeout de 10 minutos.
- Redacción de identidad de cuenta y rutas personales en la documentación pública; addendum en la auditoría de Fase 0.
- Documentación de seguridad, privacidad, dependencias de compilación y limitaciones de GitHub Pages.
- README, CHANGELOG, CONTRIBUTING, SECURITY, estado, trazabilidad y plantilla de PR actualizados.
- Checklist de publicación en `docs/deployment/PUBLICATION_CHECKLIST.md`.
- Revisión independiente realizada (`process-auditor-review.md`); hallazgos REV-01…REV-14 corregidos/documentados en CP09 r02; aceptación humana pendiente (HR-0010).

## 6. Verificaciones ejecutadas

| Comprobación                   | Resultado observado                                                                 |
| ------------------------------ | ----------------------------------------------------------------------------------- |
| `npm ci`                       | 419 paquetes instalados; exit 0; lockfile v3.                                       |
| `npm audit --audit-level=high` | Exit 0; 4 vulnerabilidades moderadas; 0 altas y 0 críticas.                         |
| `npm run format:check`         | Correcto.                                                                           |
| `npm run lint`                 | Correcto.                                                                           |
| `npm run check`                | 0 errores, 0 warnings, 0 hints.                                                     |
| `npm run validate:content`     | Correcto: 35 vídeos, 35 borradores.                                                 |
| `npm test`                     | 25 pruebas unitarias superadas.                                                     |
| `npm run build`                | 54 páginas estáticas; `postbuild` retiró 10 miniaturas de borradores.               |
| `npm run check:dist`           | 35 borradores y 10 miniaturas de borrador ausentes de `dist/`.                      |
| `npm run check:links`          | 54 HTML y 1 CSS; sin enlaces/recursos locales rotos; sin recursos externos.         |
| `npm run test:e2e`             | 13 pruebas funcionales y de accesibilidad superadas.                                |
| `npm run sbom`                 | `sbom.cdx.json` generado (CycloneDX).                                               |
| `dist/search-index.json`       | `[]` en producción, porque no hay vídeos publicados.                                |
| Páginas de vídeo en producción | No generadas para borradores.                                                       |
| SHA de acciones                | Los 8 SHA coinciden con sus tags.                                                   |
| Sintaxis YAML                  | Workflows y Dependabot válidos.                                                     |
| Escaneo de secretos            | Sin secretos, `.env`, claves ni certificados.                                       |
| Datos personales               | Identidad de cuenta y rutas locales redactadas; reescaneo sin coincidencias.        |
| URLs institucionales           | Organización 200; repositorio 404; `.github` 404; Pages 404; web institucional 200. |

> Las pruebas se han ejecutado en el entorno local con Node v22.23.5. No se ha verificado el despliegue real en GitHub Pages ni el CI en GitHub.

## 7. Decisiones propuestas

1. Plataforma estática con Astro 7 y TypeScript 6.0.x.
2. Contenidos en Markdown/YAML mediante colecciones de Astro y esquemas Zod.
3. Taxonomías como datos en colecciones independientes.
4. Búsqueda y filtrado locales con índice estático generado en build.
5. Abstracción de proveedores audiovisuales con fachada de privacidad y carga tras acción afirmativa.
6. Configuración centralizada en `src/config/project.ts`; `astro.config.ts` importa `site` y `base`.
7. GitHub Pages con workflows de GitHub Actions y acciones oficiales pinneadas a SHA.
8. Sin backend, base de datos, autenticación, analítica externa ni cookies no esenciales.
9. Documentación y auditoría en español, con ADR por decisión arquitectónica.
10. La demo local marca las propuestas sin vídeo como «Saldrá pronto»; producción sigue excluyendo todos los borradores.
11. Aviso de transparencia sobre la generación de vídeos con diferentes herramientas de IA, como Google Gemini, en el pie y en cada vídeo.
12. `postbuild` retira miniaturas de borradores de `dist/`; `check:dist` lo verifica.
13. `check:links` verifica rutas y assets bajo `base` y ausencia de recursos externos en el artefacto.
14. CI con auditoría npm, enlaces y artefactos de informes; despliegue condicionado al CI.
15. Licencias adoptadas: Apache-2.0 para código y CC BY 4.0 para contenidos, documentación y materiales metodológicos; branding y recursos de terceros excluidos.

Las decisiones están pendientes de revisión humana; la revisión independiente se ha realizado y sus hallazgos se han corregido o documentado en r02.

## 8. Autorizaciones y decisiones pendientes

Convención de identificadores:

- `PROJ-D-xx`: autorizaciones o decisiones pendientes del proyecto en esta sección.
- `RUN-D-xxxx`: decisiones de la ejecución de auditoría (`docs/audits/github-pages-2026-12-17/AI_DECISION_LOG.md`).
- `PLAN-D-xx`: decisiones históricas de la Fase 0 (`PROJECT_PLAN.md`).
- `HR-xxxx`: supervisiones humanas (`HUMAN_REVIEW_LOG.md`).

| ID        | Elemento pendiente                                                                 | Responsable                            | Momento                    |
| --------- | ---------------------------------------------------------------------------------- | -------------------------------------- | -------------------------- |
| PROJ-D-01 | Revisión y aprobación de la primera iteración.                                     | Responsable del proyecto               | Antes de continuar         |
| PROJ-D-02 | Licencias adoptadas: Apache-2.0 (código) y CC BY 4.0 (contenidos y documentación). | Institución                            | Resuelto                   |
| PROJ-D-03 | Recursos de branding y validación institucional del logotipo.                      | Responsable del proyecto / Universidad | Antes de publicación       |
| PROJ-D-04 | Creación del repositorio remoto y activación de GitHub Pages.                      | Administración de la organización      | Antes de publicación       |
| PROJ-D-05 | Reutilización del repositorio `.github` de la organización.                        | Organización                           | Antes de publicación       |
| PROJ-D-06 | Canal institucional y autorización de los 10 vídeos de YouTube.                    | Responsable del proyecto               | Antes de publicación       |
| PROJ-D-07 | URLs y titularidad de las guías institucionales.                                   | Unidad responsable                     | Antes de publicación       |
| PROJ-D-08 | Dominio institucional personalizado futuro.                                        | Institución                            | Posterior al MVP           |
| PROJ-D-09 | Política de transparencia sobre elaboración con IA.                                | Unidad responsable                     | Antes de publicación       |
| PROJ-D-10 | Política de vídeos archivados.                                                     | Editorial                              | Antes de publicación       |
| PROJ-D-11 | Alcance de idiomas.                                                                | Unidad responsable                     | Antes de publicación       |
| PROJ-D-12 | Uso de acciones de terceros en GitHub Actions.                                     | Seguridad                              | Antes de publicación       |
| PROJ-D-13 | Analítica y aviso de privacidad.                                                   | Unidad responsable / DPO               | Antes de publicación       |
| PROJ-D-14 | CSP y cabeceras de seguridad en GitHub Pages.                                      | Seguridad                              | Antes de publicación       |
| PROJ-D-15 | Límites de tamaño y alojamiento de vídeos.                                         | Editorial                              | Antes de contenidos reales |
| PROJ-D-16 | Roles de revisión y aprobación editorial.                                          | Unidad responsable                     | Antes de publicación       |
| PROJ-D-17 | Inicialización de Git y primer commit.                                             | Responsable del proyecto               | Antes de publicación       |
| PROJ-D-18 | Aceptación humana de la revisión independiente y correcciones r02.                 | Responsable del proyecto / humano      | Antes de publicación       |
| PROJ-D-19 | Política de hosts permitidos para vídeo HTML5.                                     | Seguridad / editorial                  | Antes de vídeos HTML5      |
| PROJ-D-20 | Aprobación final de publicación.                                                   | Institución                            | Antes de publicación       |

## 9. Riesgos y bloqueos

### 9.1. Bloqueos actuales

- **Publicación bloqueada** hasta aceptar la revisión independiente y las correcciones r02, completar las revisiones humanas y obtener las autorizaciones institucionales.
- **Operaciones remotas bloqueadas** hasta autorización expresa.
- **Contenidos reales bloqueados** hasta disponer de vídeos, identificadores y canal autorizados.
- **Branding pendiente; licencias adoptadas (Apache-2.0 / CC BY 4.0).**
- **Repositorio Git no inicializado**.

### 9.2. Riesgos principales

| Riesgo                                                 | Mitigación prevista                                                                 |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| Estado cambiante de la organización y del repositorio. | Recheck antes de operaciones remotas; registrar evidencia.                          |
| Deriva de versiones de Astro/TypeScript/ecosistema.    | Versiones exactas, lockfile, revisión de documentación oficial.                     |
| TypeScript 7 incompatible con `@astrojs/check`.        | Usar TypeScript 6.0.x; revisar antes de actualizar.                                 |
| Límites de GitHub Pages.                               | Assets locales optimizados, sin vídeos en el repositorio, documentación de límites. |
| Privacidad y RGPD.                                     | Fachada, `youtube-nocookie`, sin analítica; documentar limitaciones.                |
| Accesibilidad incompleta.                              | axe + revisión manual WCAG 2.2 AA; documentar pendientes.                           |
| Cadena de suministro.                                  | Lockfile, Dependabot, SBOM, `npm audit`, permisos mínimos, SHA pinning.             |
| Branding no autorizado.                                | No crear logotipos; validación institucional pendiente.                             |
| Contenidos ficticios o exposición de borradores.       | Estado `draft`, campos `null`, validación y revisión editorial.                     |
| Miniaturas de borradores en `dist/`.                   | `postbuild` + `check:dist`; verificado.                                             |
| Transcripciones pendientes en los 10 vídeos.           | No se inventan; revisión humana antes de publicar.                                  |
| Transparencia sobre generación con IA.                 | Aviso en pie y por vídeo; política formal pendiente de aprobación.                  |
| Dependencia de JavaScript para búsqueda dinámica.      | Catálogo estático completo sin JS; documentar la limitación.                        |
| CSP limitada en GitHub Pages.                          | CSP por `<meta>` si es viable; documentar limitaciones.                             |
| Vulnerabilidades moderadas de compilación.             | Seguimiento con Dependabot y `npm audit`; no `--force`.                             |
| Host HTML5 no restringido por configuración.           | Revisión editorial y política de hosts pendiente.                                   |
| CI y despliegue no ejecutados en GitHub.               | Primer run tras crear el repositorio y habilitar Pages.                             |

## 10. Evidencias

- Inspección del directorio y de Git.
- Comprobaciones de la organización y del repositorio mediante API de GitHub y `gh`.
- Comprobaciones HTTP de disponibilidad de URLs.
- Consulta de documentación oficial de Astro, GitHub Pages y GitHub Actions.
- Consulta de versiones y requisitos en el registro de npm.
- Ejecución de `npm ci`, `npm audit --audit-level=high`, `npm run format:check`, `npm run lint`, `npm run check`, `npm run validate:content`, `npm test`, `npm run build`, `npm run check:dist`, `npm run check:links`, `npm run test:e2e` y `npm run sbom`.
- Verificación de 35 vídeos/35 borradores, 25 pruebas unitarias y 13 pruebas e2e/axe.
- Verificación de 54 páginas HTML y 1 CSS sin enlaces locales rotos ni recursos externos.
- Verificación de que las 10 miniaturas de borradores no están en `dist/`.
- Verificación de los SHA de las 8 acciones oficiales.
- Escaneo estático sin secretos, `.env`, claves ni certificados.
- Redacción de identidad de cuenta y rutas locales en la documentación pública.
- Generación de los documentos de planificación, trazabilidad, estado, auditorías y ADR.
- Registro editorial de fuentes y revisión pendiente en `editorial/sources/` y `editorial/reviews/`.
- Copia local de recursos de branding desde una copia de referencia del portal institucional; sin CDN externos.
- Verificación de la cabecera y el pie institucionales con 13 pruebas e2e/axe.

La auditoría detallada está en `docs/audits/GITHUB_PAGES_INITIAL_AUDIT.md`, `docs/audits/GITHUB_PAGES_FINAL_AUDIT.md` y `docs/audits/github-pages-2026-12-17/`. La auditoría de la Fase 0 está en `docs/audits/phase-0-audit.md`.

## 11. Verificaciones no realizadas

- No se ha verificado el despliegue real en GitHub Pages.
- No se ha ejecutado el CI en GitHub.
- No se ha verificado la integración con el repositorio `.github` de la organización, porque no existe.
- No se ha verificado la autorización institucional de publicación de los recursos de branding, el canal institucional ni las transcripciones revisadas.
- No se ha realizado una revisión manual de accesibilidad con lectores de pantalla ni con personas usuarias.
- No se ha realizado una revisión de seguridad manual independiente.
- No se ha verificado la CSP ni las cabeceras de seguridad en GitHub Pages.
- No se ha revisado el historial de Git porque no hay repositorio.
- No se ha definido la política de hosts para vídeo HTML5.

## 12. Próximos pasos

1. Revisar las auditorías inicial y final, el expediente de proceso y el informe de revisión independiente.
2. Aceptar la revisión independiente y las correcciones r02 (HR-0010).
3. Cerrar los hallazgos que sigan abiertos y mantener actualizada la trazabilidad.
4. Autorizar la inicialización de Git y el primer commit, si procede.
5. Autorizar la creación del repositorio remoto y la habilitación de Pages.
6. Revisar transcripciones, títulos, descripciones y miniaturas de los 10 vídeos; decidir su publicación.
7. Validar institucionalmente el branding y las guías institucionales (licencias ya adoptadas).
8. Ejecutar el primer CI y el primer despliegue; verificar la URL publicada.
9. Actualizar la trazabilidad y el estado tras la publicación autorizada.

## 13. Control documental

| Documento                                   | Versión | Fecha      | Estado                                                                        |
| ------------------------------------------- | ------: | ---------- | ----------------------------------------------------------------------------- |
| `PROJECT_PLAN.md`                           |     0.1 | 2026-12-17 | Fase 0 completada; primera iteración local generada                           |
| `AGENTS.md`                                 |     0.1 | 2026-12-17 | Vigente; revisión independiente realizada                                     |
| `docs/REQUIREMENTS_TRACEABILITY.md`         |     0.4 | 2026-12-17 | Preparación; revisión independiente realizada; aceptación pendiente           |
| `docs/PROJECT_STATUS.md`                    |     0.4 | 2026-12-17 | Preparación local; sin publicación; aceptación pendiente                      |
| `docs/audits/phase-0-audit.md`              |     0.2 | 2026-12-17 | Completada; addendum de redacción y `.git`                                    |
| `docs/audits/GITHUB_PAGES_INITIAL_AUDIT.md` |     1.0 | 2026-12-17 | Completada; revisión independiente realizada                                  |
| `docs/audits/GITHUB_PAGES_FINAL_AUDIT.md`   |     1.1 | 2026-12-17 | r02; revisión independiente realizada; aceptación humana pendiente            |
| `docs/deployment/PUBLICATION_CHECKLIST.md`  |     1.1 | 2026-12-17 | Checks locales; revisión independiente realizada; acciones humanas pendientes |
| ADR-0001 a ADR-0004                         |     0.1 | 2026-12-17 | Propuestos                                                                    |
