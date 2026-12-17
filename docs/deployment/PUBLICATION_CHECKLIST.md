# Checklist de publicación — IA en la ULE en un minuto

- **Fecha:** 2026-12-17
- **Estado:** preparación local completada; publicación **bloqueada** hasta completar las autorizaciones y revisiones humanas.
- **Referencias:** `docs/audits/GITHUB_PAGES_INITIAL_AUDIT.md`, `docs/audits/GITHUB_PAGES_FINAL_AUDIT.md`, `docs/audits/github-pages-2026-12-17/`, `docs/deployment/README.md`.
- **Identificadores:** `PROJ-D-xx` = autorizaciones/decisiones pendientes del proyecto (`docs/PROJECT_STATUS.md` §8); `RUN-D-xxxx` = decisiones de la ejecución (`AI_DECISION_LOG.md`); `PLAN-D-xx` = decisiones históricas de Fase 0 (`PROJECT_PLAN.md`); `HR-xxxx` = supervisiones humanas.

## Leyenda

- `[x]` Verificado localmente con evidencia.
- `[ ]` Pendiente de acción humana o de ejecución en GitHub.
- `N/A` No aplica en esta iteración.

## 1. Autorizaciones previas

- [ ] Autorización para inicializar Git y crear el primer commit (PROJ-D-17).
- [ ] Autorización para crear el repositorio público `ULE-IAyGD/ia-en-un-minuto` (PROJ-D-04).
- [ ] Autorización para habilitar GitHub Pages con origen **GitHub Actions** (PROJ-D-04).
- [ ] Validación institucional del branding y autorización de publicación (PROJ-D-03).
- [ ] Decisión de licencias de código, documentación y materiales educativos (PROJ-D-02).
- [ ] Autorización de los 10 vídeos de YouTube, canal institucional y transcripciones (PROJ-D-06).
- [ ] URLs y titularidad de las guías institucionales (PROJ-D-07).
- [ ] Política de transparencia sobre elaboración con IA (PROJ-D-09).
- [ ] Política de hosts permitidos para vídeo HTML5 (PROJ-D-19).
- [ ] Aceptación humana de la revisión independiente y de las correcciones r02 (PROJ-D-18). La revisión ya se ha realizado; informe en `docs/audits/github-pages-2026-12-17/process-auditor-review.md`.
- [ ] Aprobación final de publicación (PROJ-D-20).

## 2. Comprobaciones técnicas locales

- [x] `npm ci` reproducible; 419 paquetes; lockfile v3. Evidencia: EV-0007.
- [x] `npm audit --audit-level=high` sin vulnerabilidades altas/críticas; 4 moderadas documentadas. Evidencia: EV-0004, EV-0034.
- [x] `npm run format:check` correcto tras formatear 3 documentos. Evidencia: EV-0008, EV-0040, EV-0046.
- [x] `npm run lint` correcto. Evidencia: EV-0008, EV-0040, EV-0046.
- [x] `npm run check` 0 errores, 0 warnings, 0 hints (EV-0008 fue la ejecución inicial con 1 hint). Evidencia: EV-0028, EV-0040.
- [x] `npm run validate:content` 35 vídeos, 35 borradores. Evidencia: EV-0008.
- [x] `npm test` 25 pruebas unitarias. Evidencia: EV-0009.
- [x] `npm run build` 54 páginas; `postbuild` retira 10 miniaturas de borradores. Evidencia: EV-0010, EV-0022.
- [x] `npm run check:dist` sin slugs ni miniaturas de borradores en `dist/`. Evidencia: EV-0023.
- [x] `npm run check:links` 54 HTML y 1 CSS; sin enlaces/recursos rotos; sin recursos externos ni iframes; cubre `poster`, `srcset`, `imagesrcset`, `<link>` y `object`. Evidencia: EV-0024, EV-0045.
- [x] `npm run test:e2e` 13 pruebas funcionales y axe. Evidencia: EV-0012.
- [x] `npm run sbom` genera `sbom.cdx.json`. Evidencia: EV-0027.
- [x] SHA de las 8 acciones oficiales verificados. Evidencia: EV-0006.
- [x] Sintaxis YAML de workflows y Dependabot válida. Evidencia: EV-0029.
- [x] Escaneo estático sin secretos, `.env`, claves ni certificados. Evidencia: EV-0003.
- [x] Sin analítica, cookies no esenciales ni almacenamiento local. Evidencia: EV-0033.
- [x] Datos personales y rutas locales redactados en la documentación pública; reescaneo sin coincidencias. Evidencia: EV-0032, EV-0044.

## 3. Configuración del repositorio en GitHub

- [ ] Crear el repositorio público con el nombre, descripción, homepage y topics indicados en `PROMPT.md` §20.
- [ ] Configurar la rama principal `main`.
- [ ] Proteger `main`: revisión requerida, checks obligatorios, sin force-push, sin borrado.
- [ ] Configurar permisos de Actions: `contents: read` por defecto; escritura solo en el job de despliegue autorizado.
- [ ] Habilitar Pages con origen **GitHub Actions**.
- [ ] Configurar el entorno `github-pages` y sus reglas de protección.
- [ ] Verificar Dependabot para npm y GitHub Actions.
- [ ] Verificar CodeQL y dependency review.
- [ ] Activar Security Advisories para comunicación privada de vulnerabilidades.
- [ ] Comprobar si existe el repositorio `.github` de la organización y analizar su reutilización sin modificarlo.

## 4. Contenidos y datos

- [ ] Revisar que los 35 contenidos siguen en `draft` y que ninguno se publica sin revisión humana.
- [ ] Revisar que no hay miniaturas de borradores en `dist/`.
- [ ] Revisar que no hay datos personales, secretos ni información confidencial en el repositorio.
- [ ] Confirmar que el branding está autorizado para publicación.
- [ ] Confirmar que los 10 vídeos y sus miniaturas están autorizados.
- [ ] Confirmar que las transcripciones están revisadas o que se publica la alternativa prevista.
- [ ] Confirmar las URLs y titularidad de las guías institucionales.
- [ ] Revisar títulos, descripciones, fechas y referencias de los contenidos.
- [ ] Mantener el aviso de transparencia sobre generación con IA, incluida la mención a Google Gemini.

## 5. Privacidad y seguridad

- [ ] Revisión manual de privacidad y del aviso de privacidad.
- [ ] Verificar que no se establecen conexiones externas durante la carga inicial.
- [ ] Verificar que YouTube se carga solo tras acción afirmativa y con `youtube-nocookie.com`.
- [ ] Verificar que no se introduce analítica, cookies no esenciales ni servicios de terceros innecesarios.
- [ ] Verificar que las miniaturas son locales y que su publicación está autorizada.
- [ ] Revisar la CSP y las limitaciones de cabeceras de GitHub Pages.
- [ ] Revisión manual de seguridad independiente.
- [ ] Confirmar que no hay secretos ni credenciales en el repositorio.
- [ ] Revisar las dependencias moderadas y el plan de actualización.

## 6. Accesibilidad

- [x] axe-core/Playwright sin violaciones graves en inicio, catálogo, colectivos, temáticas y vídeo. Evidencia: EV-0012.
- [ ] Recorrido completo con lector de pantalla (NVDA/VoiceOver).
- [ ] Contraste real en todos los estados y tamaños.
- [ ] Navegación por teclado en el reproductor cargado.
- [ ] Subtítulos y sincronización cuando existan vídeos publicados.
- [ ] Transcripciones completas y revisadas.
- [ ] Zoom al 200 % y reflow.
- [ ] Preferencias de movimiento reducido en navegadores reales.
- [ ] Pruebas con personas usuarias.

## 7. Primer CI y despliegue

- [ ] Ejecutar el workflow `ci.yml` en GitHub y confirmar que todos los jobs pasan.
- [ ] Confirmar que el artefacto `dist` y el SBOM se publican como artefactos.
- [ ] Confirmar que el informe de Playwright se publica como artefacto.
- [ ] Ejecutar `deploy.yml` desde `main` o mediante `workflow_dispatch`, tras autorización.
- [ ] Confirmar que el despliegue depende del CI y no se ejecuta si falla.
- [ ] Verificar la URL `https://ule-iaygd.github.io/ia-en-un-minuto/`.
- [ ] Verificar la carga de assets, navegación, búsqueda, taxonomías y 404.
- [ ] Verificar que no aparecen borradores ni miniaturas de borradores en la web publicada.
- [ ] Verificar HTTPS y el comportamiento de las rutas bajo `base`.
- [ ] Verificar que no hay peticiones externas en la carga inicial en el dominio publicado.
- [ ] Registrar la evidencia del despliegue y actualizar `docs/PROJECT_STATUS.md` y la trazabilidad.

## 8. Post-publicación y mantenimiento

- [ ] Configurar monitorización de fallos del workflow de despliegue.
- [ ] Revisar Dependabot y `npm audit` periódicamente.
- [ ] Mantener actualizado el SBOM.
- [ ] Revisar la política de vídeos archivados y las URLs permanentes.
- [ ] Documentar incidencias y rollback.
- [ ] Revisar la accesibilidad y la privacidad tras cambios relevantes.
- [ ] Actualizar CHANGELOG y estado del proyecto en cada publicación autorizada.

## 9. Rollback

- [ ] Conservar el artefacto y el commit de la última versión autorizada.
- [ ] Para revertir, desplegar una versión anterior autorizada del repositorio.
- [ ] No ejecutar rollback sin revisión humana.
- [ ] Registrar la causa, la versión revertida y la evidencia.

## 10. Acciones humanas mínimas antes de publicar

1. Revisar y aprobar las auditorías inicial y final.
2. Aceptar la revisión independiente de `process-auditor` y las correcciones r02 (HR-0010).
3. Autorizar Git, repositorio, Pages y publicación.
4. Validar branding, licencias, vídeos, transcripciones y guías.
5. Realizar las revisiones manuales de accesibilidad, privacidad y seguridad.
6. Ejecutar el primer CI y el primer despliegue; verificar la URL publicada.
