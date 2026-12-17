# CP06 — Seguridad y privacidad — revisión r01

- **Ejecución:** `2026-12-17-github-pages-r01`
- **Inicio y cierre (UTC real):** 2026-12-17T17:57Z–18:02Z (registro).
- **Autor / modelo:** agente de codificación; `vllm-proxy/deepseek-ai/DeepSeek-V4-Flash`.
- **Revisor / tipo:** SELF_REVIEW; revisión independiente pendiente.
- **Baseline y versión revisada:** CP05.
- **Estado:** PASS_WITH_WARNINGS

## Alcance, exclusiones y criterios

Alcance: revisión de exposición de secretos; datos personales e información institucional confidencial; integración de proveedores externos de vídeo; mecanismos de seguimiento; implicaciones de privacidad de miniaturas y reproductores; Dependabot; documentación de seguridad y límites de GitHub Pages. Exclusión: no se realiza una revisión de seguridad manual independiente ni se aplica una CSP.

Criterios: ausencia de secretos; ausencia de datos personales en la documentación pública; sin analítica ni cookies no esenciales; sin conexiones externas en carga inicial; proveedores autorizados y validados; Dependabot configurado; limitaciones documentadas; vulnerabilidades conocidas registradas.

## Entradas y evidencias consultadas

- Escaneo de patrones de secretos, `.env`, claves y certificados.
- Búsqueda de datos personales, rutas locales y cuentas.
- Búsqueda de `analytics`, `gtag`, `localStorage`, `sessionStorage`, `document.cookie` y `set:html`.
- `src/providers/`, `src/utils/url.ts`, `src/schemas/`, `scripts/validate-content.mjs`.
- `.github/dependabot.yml`, `.github/workflows/security.yml`.
- `docs/security/README.md`, `docs/privacy/README.md`, `docs/deployment/README.md`, `SECURITY.md`.
- `npm audit --json` y `npm audit --audit-level=high`.
- Pruebas e2e de ausencia de peticiones externas antes de la acción.

## Aproximación metodológica observable

1. Escaneo estático de secretos y credenciales.
2. Búsqueda de datos personales y rutas locales en la documentación.
3. Redacción de la identidad de la cuenta y las rutas personales en `PROJECT_PLAN.md`, `docs/PROJECT_STATUS.md`, `docs/REQUIREMENTS_TRACEABILITY.md`, `docs/architecture/OVERVIEW.md`, `docs/audits/phase-0-audit.md` y el expediente de esta ejecución, con addendum en la auditoría de Fase 0.
4. Revisión de proveedores: YouTube `youtube-nocookie`, sin API ni autoplay; HTML5 con URL HTTPS/local y carga tras acción.
5. Revisión de seguimiento: sin analítica, cookies no esenciales ni almacenamiento local.
6. Revisión de Dependabot y de los workflows de seguridad.
7. Actualización de la documentación de seguridad y privacidad, incluidas las limitaciones de Pages.
8. Registro de las 4 vulnerabilidades moderadas y de la decisión de no aplicar `--force`.

## Resultados y verificaciones

| Hallazgo ID | Gravedad | Resultado observado                                                                                                   | Evidencia EV / CL | Estado                |
| ----------- | -------- | --------------------------------------------------------------------------------------------------------------------- | ----------------- | --------------------- |
| H-29        | MEDIUM   | Se detectaron datos personales/locales en documentación pública (cuenta de GitHub y rutas personales); se redactaron. | EV-0032           | Cerrado               |
| H-30        | INFO     | No se detectaron secretos, `.env`, claves ni certificados.                                                            | EV-0003           | Cerrado               |
| H-31        | INFO     | No se detectaron analítica externa, cookies no esenciales, `localStorage`/`sessionStorage` ni `set:html`.             | EV-0033           | Cerrado               |
| H-32        | LOW      | Persisten 4 vulnerabilidades moderadas de compilación; no hay altas ni críticas.                                      | EV-0034           | Abierto (seguimiento) |
| H-33        | LOW      | El proveedor HTML5 admite cualquier URL HTTPS o ruta local; la revisión editorial debe validar el host.               | EV-0035           | Abierto (documentado) |
| H-34        | INFO     | Dependabot cubre npm y GitHub Actions; CodeQL y dependency review están configurados.                                 | EV-0036           | Cerrado               |
| H-35        | INFO     | Las limitaciones de Pages (sin cabeceras, CSP meta, sin HSTS, IP logging, sin autenticación) están documentadas.      | EV-0037           | Cerrado               |

## Decisiones relevantes

- D-0023: redactar identidad de cuenta y rutas personales en la documentación pública (USER_DIRECTED / AI_PROPOSED).
- D-0024: mantener YouTube/HTML5 y documentar que la URL HTML5 debe revisarse editorialmente (EVIDENCE_DRIVEN).
- D-0025: mantener `npm audit --audit-level=high` y no aplicar `--force` (EVIDENCE_DRIVEN).
- D-0026: no añadir CSP en esta iteración; documentar la limitación y evaluarla antes de publicar (AI_PROPOSED).
- D-0027: no introducir analítica, cookies no esenciales ni almacenamiento local (USER_DIRECTED / EVIDENCE_DRIVEN).

## Incertidumbres, riesgos y limitaciones

- La revisión de seguridad manual independiente sigue pendiente.
- Las vulnerabilidades moderadas pueden cambiar con nuevas versiones; Dependabot y `npm audit` ayudan, pero no garantizan ausencia de riesgo.
- La validación de hosts HTML5 depende de la revisión editorial; no hay una lista de hosts permitidos.
- La CSP no se ha aplicado; GitHub Pages limita su configuración.
- El escaneo de secretos es estático y no cubre el historial de Git (no hay repositorio).
- Las pruebas de red cubren la carga inicial en Chromium; no cubren todos los navegadores.

## Revisión independiente o SELF_REVIEW

SELF_REVIEW. Pendiente `process-auditor`.

## Quality Gates

| Gate | Método                                               | Evidencia                                 | Resultado          |
| ---- | ---------------------------------------------------- | ----------------------------------------- | ------------------ |
| QG11 | Privacidad y seguridad de los registros              | Escaneo; redacción; registros sanitizados | PASS               |
| QG20 | Sin secretos ni credenciales                         | Escaneo estático                          | PASS_WITH_WARNINGS |
| QG21 | Privacidad: sin conexiones externas en carga inicial | e2e; `dist/`; docs                        | PASS_WITH_WARNINGS |
| QG22 | Pruebas de accesibilidad automatizadas               | 5 axe superadas                           | PASS_WITH_WARNINGS |

## Acciones correctivas

| ID   | Hallazgo | Corrección                                                                    | Responsable     | Estado             | Reauditoría |
| ---- | -------- | ----------------------------------------------------------------------------- | --------------- | ------------------ | ----------- |
| A-14 | H-29     | Redacción aplicada; revisar de nuevo antes de publicar                        | Agente / humano | Cerrado localmente | CP08        |
| A-15 | H-32     | Seguimiento de vulnerabilidades y actualización compatible                    | Agente          | Pendiente          | CP08        |
| A-16 | H-33     | Definir y documentar la política de hosts para HTML5 antes de publicar vídeos | Humano / agente | Pendiente          | CP08        |
| A-17 | H-35     | Revisión manual de seguridad y CSP antes de publicar                          | Humano          | Pendiente          | CP09        |

## Cierre y autorización para continuar

CP06 cerrado con PASS_WITH_WARNINGS. Se autoriza el avance a CP07 (documentación). La publicación sigue bloqueada por las autorizaciones humanas y por las revisiones manuales pendientes.
