# CP04 — Integración continua — revisión r01

- **Ejecución:** `2026-12-17-github-pages-r01`
- **Inicio y cierre (UTC real):** 2026-12-17T17:50Z–17:55Z (registro).
- **Autor / modelo:** agente de codificación; `vllm-proxy/deepseek-ai/DeepSeek-V4-Flash`.
- **Revisor / tipo:** SELF_REVIEW; revisión independiente pendiente.
- **Baseline y versión revisada:** CP03.
- **Estado:** PASS_WITH_WARNINGS

## Alcance, exclusiones y criterios

Alcance: revisión y actualización de `.github/workflows/ci.yml` para ejecutar instalación reproducible, auditoría de dependencias, formato, lint, tipos, validación de contenidos, comprobación de borradores y de sus miniaturas, verificación de enlaces, pruebas unitarias, build, SBOM, pruebas funcionales y de accesibilidad; publicación de informes como artefactos. Exclusión: no se ejecuta el workflow en GitHub porque el repositorio no existe.

Criterios: comandos existentes en `package.json`; gates obligatorios; artefactos de informes; permisos mínimos; acciones oficiales pinneadas; CI equivalente local correcto.

## Entradas y evidencias consultadas

- `package.json` (scripts), `.github/workflows/ci.yml`, `security.yml`, `deploy.yml`.
- `scripts/check-no-drafts.mjs`, `scripts/check-links.mjs`, `scripts/remove-draft-assets.mjs`.
- Resultados de la cadena local completa.
- `git ls-remote` para los SHA de las acciones.

## Aproximación metodológica observable

1. Revisión de los comandos disponibles y de los gates necesarios.
2. Adición de `npm audit --audit-level=high` al job de calidad.
3. Adición de `npm run check:links` tras el build y `check:dist`.
4. Publicación de `playwright-report` y `test-results` como artefactos con `if: always()`.
5. `persist-credentials: false` en los checkouts.
6. Corrección del hint de ESLint mediante `defineConfig` de `eslint/config`.
7. Ejecución local de la secuencia completa equivalente al CI.
8. Verificación de sintaxis YAML con PyYAML.

## Resultados y verificaciones

| Hallazgo ID | Gravedad | Resultado observado                                                                                                        | Evidencia EV / CL | Estado                |
| ----------- | -------- | -------------------------------------------------------------------------------------------------------------------------- | ----------------- | --------------------- |
| H-04        | LOW      | Corregido: `astro check` pasa de 1 hint a 0 hints tras migrar a `defineConfig`.                                            | EV-0028           | Cerrado               |
| H-19        | INFO     | El CI ejecuta auditoría npm, formato, lint, tipos, validación, tests, build, exclusión de borradores, enlaces, SBOM y e2e. | EV-0026           | Cerrado               |
| H-20        | INFO     | Los informes de Playwright se publican como artefactos; no se versionan.                                                   | EV-0027           | Cerrado               |
| H-21        | INFO     | La secuencia local equivalente al CI terminó correctamente: 25 unitarias, 54 páginas, 13 e2e/axe.                          | EV-0027           | Cerrado               |
| H-22        | LOW      | `npm audit --audit-level=high` devuelve 0, aunque informa de 4 vulnerabilidades moderadas.                                 | EV-0028           | Abierto (seguimiento) |
| H-23        | INFO     | La sintaxis YAML de los workflows y Dependabot es válida.                                                                  | EV-0029           | Cerrado               |

## Decisiones relevantes

- D-0014: añadir `npm audit --audit-level=high` al CI que condiciona el despliegue (AI_PROPOSED).
- D-0015: añadir `check:links` al CI (AI_PROPOSED).
- D-0016: publicar informes de Playwright como artefactos (AI_PROPOSED).
- D-0017: usar `persist-credentials: false` en los checkouts (AI_PROPOSED).
- D-0018: migrar `eslint.config.js` a `defineConfig` de `eslint/config` (AI_PROPOSED, verificado).

## Incertidumbres, riesgos y limitaciones

- El CI real no se ha ejecutado en GitHub; el primer run puede revelar diferencias de Node 24, caché o Playwright.
- Las 4 vulnerabilidades moderadas siguen abiertas; no se aplica `--force` por el cambio mayor incompatible.
- La auditoría npm depende del registro y puede cambiar.
- La cobertura de pruebas no se mide.

## Revisión independiente o SELF_REVIEW

SELF_REVIEW. Pendiente `process-auditor`.

## Quality Gates

| Gate | Método                                          | Evidencia                                                       | Resultado          |
| ---- | ----------------------------------------------- | --------------------------------------------------------------- | ------------------ |
| QG09 | Validación técnica definida                     | Secuencia local completa                                        | PASS_WITH_WARNINGS |
| QG15 | Build estático reproducible                     | `npm ci` + build + postbuild                                    | PASS_WITH_WARNINGS |
| QG18 | Acciones oficiales pinneadas y permisos mínimos | SHA verificados; `contents: read`; `persist-credentials: false` | PASS_WITH_WARNINGS |
| QG20 | Sin secretos ni credenciales                    | Escaneo previo; sin secretos en workflows                       | PASS_WITH_WARNINGS |
| QG22 | Pruebas de accesibilidad automatizadas          | 5 axe superadas                                                 | PASS_WITH_WARNINGS |

## Acciones correctivas

| ID   | Hallazgo  | Corrección                                                                  | Responsable     | Estado             | Reauditoría |
| ---- | --------- | --------------------------------------------------------------------------- | --------------- | ------------------ | ----------- |
| A-08 | H-21/H-23 | Ejecutar el CI real en GitHub tras crear el repositorio                     | Humano / agente | Pendiente          | CP08/CP09   |
| A-09 | H-22      | Seguimiento de vulnerabilidades moderadas; evaluar actualización compatible | Agente          | Pendiente          | CP06/CP08   |
| A-10 | H-04      | Mantener `defineConfig` y verificar en el primer run                        | Agente          | Cerrado localmente | CP08        |

## Cierre y autorización para continuar

CP04 cerrado con PASS_WITH_WARNINGS. Se autoriza el avance a CP05 (despliegue continuo). El CI real sigue pendiente de ejecución en GitHub.
