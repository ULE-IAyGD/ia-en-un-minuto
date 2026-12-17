# Plan de checkpoints — 2026-12-17-github-pages-r01

- **Objetivo y alcance:** preparar localmente el repositorio para publicación pública y despliegue en GitHub Pages, sin operaciones remotas ni commits.
- **Exclusiones:** creación del repositorio remoto, activación de Pages, publicación de contenidos, aplicación definitiva de licencias, validación institucional de branding y vídeos, revisión manual de accesibilidad y seguridad.
- **Baseline por repositorio/artefacto:** directorio local sin `.git`; 35 vídeos en `draft`; 54 páginas en `dist/`; 25 pruebas unitarias; 13 pruebas e2e/axe; `sbom.cdx.json` generado; `estado_tree.md` local.
- **Ubicación de auditorías:** `docs/audits/github-pages-2026-12-17/`; auditorías de entrega en `docs/audits/GITHUB_PAGES_INITIAL_AUDIT.md` y `docs/audits/GITHUB_PAGES_FINAL_AUDIT.md`.
- **Modelo/agente:** `vllm-proxy/deepseek-ai/DeepSeek-V4-Flash`; revisor independiente `process-auditor`.
- **Autorización requerida:** ninguna adicional para cambios locales; sí para commits, operaciones remotas, publicación y licencias.

| CP   | Fase                   | Entregable                                                     | Método                                                                                                        | Gates                                          | Revisor         | Estado                                                               |
| ---- | ---------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | --------------- | -------------------------------------------------------------------- |
| CP00 | Inicial                | Baseline e inventario                                          | Inspección estática, comandos de solo lectura, escaneo de secretos, auditoría npm, comprobación de URLs y SHA | QG01, QG11                                     | SELF_REVIEW     | PASS_WITH_WARNINGS                                                   |
| CP01 | Plan                   | Plan, criterios y gates                                        | Elaboración del plan a partir de requisitos y baseline                                                        | QG01, QG06                                     | SELF_REVIEW     | PASS                                                                 |
| CP02 | Preparación            | `.gitignore`, clasificación y propuesta de licencias           | Revisión de patrones, inventario y ADR                                                                        | QG02, QG03, QG06                               | SELF_REVIEW     | PASS_WITH_WARNINGS                                                   |
| CP03 | Pages                  | Configuración `site`/`base`, rutas y assets                    | Build, comprobación de enlaces y de borradores en `dist/`                                                     | QG03, QG09, QG15, QG16, QG17                   | SELF_REVIEW     | PASS_WITH_WARNINGS                                                   |
| CP04 | CI                     | Workflows de integración continua                              | Inspección, ejecución local equivalente y validación de acciones                                              | QG09, QG15, QG18, QG20                         | SELF_REVIEW     | PASS_WITH_WARNINGS                                                   |
| CP05 | Despliegue             | Workflow de GitHub Pages                                       | Inspección de dependencias, permisos, acciones y gates                                                        | QG18, QG19                                     | SELF_REVIEW     | PASS_WITH_WARNINGS                                                   |
| CP06 | Seguridad y privacidad | Revisión de secretos, dependencias, Dependabot y documentación | Escaneo, auditoría npm, revisión de red y de terceros                                                         | QG11, QG20, QG21                               | SELF_REVIEW     | PASS_WITH_WARNINGS (r02 tras REV-01)                                 |
| CP07 | Documentación          | README, CHANGELOG, CONTRIBUTING, SECURITY y docs               | Revisión documental y contraste con evidencias                                                                | QG04, QG13                                     | SELF_REVIEW     | PASS_WITH_WARNINGS                                                   |
| CP08 | Auditoría final        | Auditoría final y checklist                                    | Consolidación de evidencias, riesgos y autorizaciones                                                         | QG04, QG05, QG07, QG13, QG14, QG23, QG24, QG25 | SELF_REVIEW     | PASS_WITH_WARNINGS (r02 tras correcciones)                           |
| CP09 | Cierre                 | Revisión independiente y correcciones                          | Revisión por `process-auditor`, correcciones y reauditoría                                                    | QG10, QG12, QG14                               | process-auditor | PASS_WITH_WARNINGS (revisión realizada; aceptación humana pendiente) |

## Dependencias, riesgos y estrategia de verificación

- La ausencia de repositorio Git impide verificar `.gitignore` con `git check-ignore` y revisar historial. Se documentará como limitación y acción humana.
- La publicación está bloqueada por autorizaciones institucionales pendientes (branding, licencias, vídeos, transcripciones, guías, repositorio y Pages).
- Las comprobaciones técnicas se ejecutan localmente con Node v22.23.5; el CI usa Node 24. La diferencia debe verificarse en el primer run real de GitHub Actions.
- Los enlaces y assets se validan sobre `dist/`; no se puede validar el dominio real de Pages hasta el despliegue.
- El escaneo de secretos es estático y no sustituye una revisión de seguridad manual.
- La revisión independiente se ha realizado por `process-auditor`; el informe está en `process-auditor-review.md`. Los hallazgos REV-01…REV-14 se han corregido o documentado en r02; la aceptación humana de la revisión sigue pendiente.
- Los CP00–CP08 son SELF_REVIEW; la revisión independiente corresponde a CP09 y no se atribuye a los checkpoints anteriores.

## Aprobación del plan

El usuario proporcionó un plan explícito de ocho fases y autorizó la preparación local. No se exige una aprobación separada del plan; las decisiones que afectan a publicación, licencias, branding o privacidad quedan registradas como pendientes de revisión humana.
