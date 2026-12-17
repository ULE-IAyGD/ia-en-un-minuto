# CP00 — Baseline e inventario — revisión r01

- **Ejecución:** `2026-12-17-github-pages-r01`
- **Inicio y cierre (UTC real):** inspección previa el 2026-12-17 entre 17:24Z y 17:37Z; registro consolidado a las 17:38Z.
- **Autor / modelo:** agente de codificación; modelo conocido `vllm-proxy/deepseek-ai/DeepSeek-V4-Flash`.
- **Revisor / tipo:** SELF_REVIEW inicial; revisión independiente pendiente (`process-auditor`).
- **Baseline y versión revisada:** directorio local del proyecto (ruta no versionada); sin `.git`; Node v22.23.5; npm 10.9.9; Astro 7.5.2; Playwright 1.66.0; lockfile v3.
- **Estado:** PASS_WITH_WARNINGS

## Alcance, exclusiones y criterios

Alcance: inventario del repositorio, ficheros ocultos, dependencias, artefactos generados, contenidos temporales, secretos, credenciales, URLs institucionales, acciones de GitHub y estado de Git. Criterios: exhaustividad del inventario, ausencia de secretos, baseline reproducible y detección de riesgos de publicación.

Exclusiones: no se ejecutan operaciones de escritura remotas, no se crean commits, no se modifican credenciales, no se accede a información privada de la organización.

## Entradas y evidencias consultadas

- Estructura del directorio con `ls -la` y `find`.
- `AGENTS.md`, `PROMPT.md`, `docs/PROJECT_STATUS.md`, `docs/REQUIREMENTS_TRACEABILITY.md`, `docs/audits/README.md`.
- `package.json`, `package-lock.json`, `astro.config.ts`, `.gitignore`, `.nvmrc`, `tsconfig.json`, `vitest.config.ts`, `playwright.config.ts`, `eslint.config.js`, `.prettierrc`, `.prettierignore`.
- `.github/workflows/ci.yml`, `deploy.yml`, `security.yml`, `.github/dependabot.yml`.
- `src/`, `public/`, `tests/`, `scripts/`, `docs/`, `editorial/` y `.opencode/`.
- Comandos de solo lectura: `git rev-parse --is-inside-work-tree`, `git status`, `git log`, `git remote -v`, `npm audit`, `curl` a URLs institucionales y `git ls-remote` para SHA de acciones.
- Comandos de verificación: `npm ci`, `npm run format:check`, `npm run lint`, `npm run check`, `npm run validate:content`, `npm test`, `npm run build`, `npm run check:dist`, `npm run sbom`, `npm run test:e2e`.
- Verificación de enlaces locales con script temporal en `/tmp/check-links.mjs` sobre `dist/`.

## Aproximación metodológica observable

1. Inventario estático de primer y segundo nivel, incluyendo ficheros ocultos.
2. Lectura de la documentación de estado y planificación para contrastar el baseline declarado con el estado real.
3. Escaneo de patrones de secretos con `rg` sobre el árbol, excluyendo dependencias y artefactos generados.
4. Auditoría de dependencias con `npm audit --json` y verificación de instalación reproducible con `npm ci`.
5. Ejecución de la cadena de calidad local y de las pruebas funcionales/accesibilidad.
6. Comprobación de recursos externos y enlaces locales en `dist/`.
7. Comprobación de disponibilidad de URLs y de los SHA de las acciones oficiales con `git ls-remote`.
8. Registro de hallazgos y limitaciones sin reconstruir razonamiento privado.

## Resultados y verificaciones

| Hallazgo ID | Gravedad | Resultado observado                                                                                                                        | Evidencia EV / CL | Estado                        |
| ----------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------- | ----------------------------- |
| H-01        | MEDIUM   | Los 10 thumbnails de vídeos en `draft` se copian a `dist/images/videos/` aunque no se publiquen páginas de vídeo.                          | EV-0015           | Abierto                       |
| H-02        | MEDIUM   | El directorio no es un repositorio Git (`.git` ausente), aunque `docs/PROJECT_STATUS.md` declaraba «Inicializado; rama main; sin commits». | EV-0002           | Abierto                       |
| H-03        | LOW      | `npm audit` informa de 4 vulnerabilidades moderadas (`astro`, `css-select`, `css-what`, `svgo`), 0 altas y 0 críticas.                     | EV-0004           | Abierto                       |
| H-04        | LOW      | `astro check` emite 1 hint por `tseslint.config` deprecado en `eslint.config.js`.                                                          | EV-0008           | Abierto                       |
| H-05        | INFO     | No se detectaron secretos, `.env`, claves ni certificados en el árbol revisado.                                                            | EV-0003           | Cerrado                       |
| H-06        | INFO     | Las acciones oficiales de los workflows están pinneadas a SHA y coinciden con los tags declarados.                                         | EV-0006           | Cerrado                       |
| H-07        | INFO     | El repositorio remoto, `.github` de organización y Pages siguen sin existir (404); la organización y la web institucional responden 200.   | EV-0005           | Abierto (dependencia externa) |
| H-08        | INFO     | `dist/search-index.json` es `[]`; no se detectaron títulos de borradores en HTML de producción.                                            | EV-0016           | Cerrado                       |
| H-09        | INFO     | No se detectaron recursos externos (`src`, `poster`, CSS `url()`) ni iframes en `dist/`.                                                   | EV-0014           | Cerrado                       |

## Decisiones relevantes

- D-0001: ejecutar solo cambios locales y no realizar commits, pushes ni operaciones remotas (USER_DIRECTED).
- D-0002: mantener Astro 7.5.2 y TypeScript 6.0.3 por compatibilidad declarada (EVIDENCE_DRIVEN).
- D-0003: registrar la ausencia de Git como limitación y no inicializar el repositorio sin autorización (USER_DIRECTED / AI_PROPOSED).

## Incertidumbres, riesgos y limitaciones

- No se puede verificar el comportamiento de `.gitignore` con Git porque no hay repositorio.
- No se puede verificar el despliegue real en Pages.
- Las comprobaciones de URL y de acciones son válidas a la fecha y pueden cambiar.
- La auditoría npm es estática y no sustituye una revisión de seguridad manual.
- Las pruebas e2e se ejecutaron con el servidor de desarrollo local; no se probó el artefacto de Pages servido bajo el dominio real.

## Revisión independiente o SELF_REVIEW

SELF_REVIEW inicial. La revisión independiente se solicitará a `process-auditor` en CP08/CP09.

## Quality Gates

| Gate | Método                              | Evidencia                                                        | Resultado          |
| ---- | ----------------------------------- | ---------------------------------------------------------------- | ------------------ |
| QG01 | Inventario y baseline documentados  | Este registro y `EVIDENCE_MATRIX.md`                             | PASS               |
| QG02 | Restricciones respetadas            | Sin commits, sin operaciones remotas, sin cambios de visibilidad | PASS               |
| QG03 | Rutas y versiones correctas         | Versiones observadas y configuración                             | PASS_WITH_WARNINGS |
| QG04 | Afirmaciones trazadas               | Matriz de evidencias                                             | PASS_WITH_WARNINGS |
| QG05 | Sin resultados ficticios            | Comandos y salidas reales registrados                            | PASS               |
| QG11 | Privacidad y seguridad de registros | Escaneo sin secretos; no se vuelcan datos sensibles              | PASS               |

## Acciones correctivas

| ID   | Hallazgo | Corrección                                                                 | Responsable     | Estado      | Reauditoría |
| ---- | -------- | -------------------------------------------------------------------------- | --------------- | ----------- | ----------- |
| A-01 | H-01     | Excluir thumbnails de borradores de `dist/` y verificarlo en CI            | Agente          | Pendiente   | CP03/CP04   |
| A-02 | H-02     | Documentar la ausencia de Git y solicitar inicialización/commit autorizado | Agente / humano | Pendiente   | CP07/CP08   |
| A-03 | H-03     | Mantener seguimiento; no aplicar `npm audit fix --force`                   | Agente          | Documentado | CP06        |
| A-04 | H-04     | Evaluar migración a `defineConfig` de ESLint                               | Agente          | Pendiente   | CP04        |

## Cierre y autorización para continuar

CP00 cerrado con PASS_WITH_WARNINGS. Se autoriza el avance a CP01 para planificar la preparación. La publicación sigue bloqueada por autorizaciones humanas e institucionales.
