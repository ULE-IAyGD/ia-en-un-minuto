# CP05 — Despliegue continuo — revisión r01

- **Ejecución:** `2026-12-17-github-pages-r01`
- **Inicio y cierre (UTC real):** 2026-12-17T17:55Z–17:57Z (registro).
- **Autor / modelo:** agente de codificación; `vllm-proxy/deepseek-ai/DeepSeek-V4-Flash`.
- **Revisor / tipo:** SELF_REVIEW; revisión independiente pendiente.
- **Baseline y versión revisada:** CP04.
- **Estado:** PASS_WITH_WARNINGS

## Alcance, exclusiones y criterios

Alcance: revisión de `.github/workflows/deploy.yml` para que se ejecute desde `main` o manualmente, publique solo el contenido estático, dependa del CI, use permisos mínimos, acciones oficiales de Pages pinneadas y no requiera credenciales personales. Exclusión: no se activa Pages ni se ejecuta el despliegue.

Criterios: `needs: ci` con workflow reutilizable; descarga del artefacto `dist`; `actions/upload-pages-artifact` y `actions/deploy-pages` oficiales; permisos `contents: read`, `pages: write`, `id-token: write`; sin secretos personales; `environment: github-pages`; concurrencia; límite de tiempo.

## Entradas y evidencias consultadas

- `.github/workflows/deploy.yml`.
- `.github/workflows/ci.yml` (workflow reutilizable con `workflow_call`).
- SHA de las acciones verificados con `git ls-remote`.
- `docs/deployment/README.md`.
- Sintaxis YAML validada con PyYAML.

## Aproximación metodológica observable

1. Revisión del disparador (`push` a `main` y `workflow_dispatch`).
2. Revisión de la dependencia `needs: ci` y de la llamada `uses: ./.github/workflows/ci.yml`.
3. Revisión de la descarga del artefacto `dist` generado por el CI.
4. Revisión de las acciones oficiales de Pages y de sus SHA.
5. Revisión de permisos por workflow y por job.
6. Adición de `timeout-minutes: 10` al job de despliegue.
7. Documentación del flujo y de la decisión de no usar `configure-pages`.
8. Validación de sintaxis YAML.

## Resultados y verificaciones

| Hallazgo ID | Gravedad | Resultado observado                                                                                                | Evidencia EV / CL        | Estado            |
| ----------- | -------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| H-24        | INFO     | El despliegue depende del CI reutilizable y solo publica el artefacto `dist`.                                      | EV-0030                  | Cerrado           |
| H-25        | INFO     | Los permisos son mínimos y no se usan credenciales personales.                                                     | EV-0030                  | Cerrado           |
| H-26        | INFO     | Las acciones de Pages están pinneadas a SHA y la sintaxis YAML es válida.                                          | EV-0006, EV-0031         | Cerrado           |
| H-27        | LOW      | No se ha ejecutado el despliegue real; Pages no está habilitado.                                                   | EV-0005                  | Abierto (HR-0003) |
| H-28        | INFO     | No se usa `actions/configure-pages` porque el artefacto ya se construye con `base` fijo; se documenta la decisión. | EV-0030; docs/deployment | Cerrado           |

## Decisiones relevantes

- D-0019: añadir `timeout-minutes: 10` al job `deploy` (AI_PROPOSED).
- D-0020: mantener el workflow reutilizable `ci.yml` como gate del despliegue (AI_PROPOSED / EVIDENCE_DRIVEN).
- D-0021: no añadir `actions/configure-pages`; el build ya incorpora `site`/`base` (AI_PROPOSED, documentado).
- D-0022: mantener `environment: github-pages` y concurrencia `pages` (EVIDENCE_DRIVEN).

## Incertidumbres, riesgos y limitaciones

- El despliegue real no se ha probado; pueden aparecer diferencias de configuración de Pages o de permisos.
- La protección del entorno `github-pages` y las reglas de rama deben configurarse en GitHub.
- El artefacto descargado depende de la retención de artefactos del CI.
- Si el repositorio no existe, el workflow no puede ejecutarse.

## Revisión independiente o SELF_REVIEW

SELF_REVIEW. Pendiente `process-auditor`.

## Quality Gates

| Gate | Método                                          | Evidencia                          | Resultado          |
| ---- | ----------------------------------------------- | ---------------------------------- | ------------------ |
| QG18 | Acciones oficiales pinneadas y permisos mínimos | SHA verificados; permisos por job  | PASS_WITH_WARNINGS |
| QG19 | Despliegue condicionado al CI                   | `needs: ci`; workflow reutilizable | PASS_WITH_WARNINGS |

## Acciones correctivas

| ID   | Hallazgo | Corrección                                                                   | Responsable     | Estado    | Reauditoría |
| ---- | -------- | ---------------------------------------------------------------------------- | --------------- | --------- | ----------- |
| A-11 | H-27     | Autorizar la creación del repositorio y Pages; ejecutar el primer despliegue | Humano          | Pendiente | CP08/CP09   |
| A-12 | H-27     | Configurar protección de `main`, entorno `github-pages` y revisión requerida | Humano          | Pendiente | CP08        |
| A-13 | H-27     | Verificar la URL publicada y el artefacto tras el primer despliegue          | Agente / humano | Pendiente | CP08        |

## Cierre y autorización para continuar

CP05 cerrado con PASS_WITH_WARNINGS. Se autoriza el avance a CP06 (seguridad y privacidad). El despliegue real sigue bloqueado por la ausencia de repositorio, Pages y autorización humana.
