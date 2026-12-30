# CP01 — Plan y criterios — revisión r01

- **Ejecución:** `2026-12-20-referencias-r01`
- **Inicio y cierre (UTC real):** 2026-12-20T21:06:50Z
- **Autor / modelo:** agente de codificación; `opencode/deepseek-v4.1-flash-free`
- **Revisor / tipo:** SELF_REVIEW; revisión independiente pendiente.
- **Baseline y versión revisada:** CP00, commit `84c9cb797640a2830cf7c2b5d19cd28f5e17f556`.
- **Estado:** PASS

## Alcance, exclusiones y criterios

El plan cubre CP02–CP08 descritos en `CHECKPOINT_PLAN.md`: modelo de datos, interfaz y filtros, trazabilidad, documentación, verificación y revisión independiente.

Criterios verificables: la página renderiza estáticamente todas las referencias sin JavaScript; los indicadores y categorías se calculan desde colecciones; las tarjetas omiten campos vacíos; la búsqueda y filtros actualizan resultados y URL; la copia de cita funciona; el apartado de fuentes de cada vídeo existe; no se inventan datos; pasan `check`, `lint`, `validate:content`, tests, `build`, `check:dist`, `check:links` y e2e/axe.

## Entradas y evidencias consultadas

- Mensaje humano completo de la tarea.
- `AGENTS.md` y `PROMPT.md`.
- Baseline CP00 y código inventariado.

## Aproximación metodológica observable

Se implementará primero el modelo de datos (CP02), después la interfaz y filtros (CP03), la integración bidireccional (CP04), la documentación (CP05) y la verificación (CP06). Las decisiones que impliquen datos no verificados se dejarán en `null` o vacías y se registrarán. Se añadirán pruebas unitarias para lógica pura y e2e/axe para la página.

## Decisiones relevantes

- D-0004: usar un JSON de categorías bibliográficas con icono SVG identificado y contador calculado en tiempo de build (AI_PROPOSED).
- D-0005: mostrar solo categorías con referencias y ocultar secciones vacías al filtrar (AI_PROPOSED).
- D-0006: usar un panel `<details>` accesible como filtros desplegables en móvil y barra lateral estática en escritorio (AI_PROPOSED).
- D-0007: renderizar todos los datos en HTML y filtrar en cliente con atributos `data-*`, sin depender de peticiones externas (AI_PROPOSED).
- D-0008: no crear relaciones vídeo-referencia no respaldadas; sí crear un campo `relatedVideos` y la sección «Fuentes de este episodio» con estado pendiente (USER_DIRECTED / AI_PROPOSED).

## Incertidumbres, riesgos y limitaciones

- Algunos datos bibliográficos previos son incompletos; no se completarán sin fuente.
- La revisión independiente puede detectar problemas de accesibilidad o de trazabilidad; se corregirán en r02 si procede.
- Las pruebas automatizadas no sustituyen revisión manual con lector de pantalla.

## Revisión independiente o SELF_REVIEW

SELF_REVIEW. Pendiente `process-auditor` en CP07.

## Quality Gates

| Gate | Método                            | Evidencia                           | Resultado |
| ---- | --------------------------------- | ----------------------------------- | --------- |
| QG01 | Plan y criterios documentados     | `CHECKPOINT_PLAN.md`, este registro | PASS      |
| QG06 | Decisiones y origen documentados  | `AI_DECISION_LOG.md`                | PASS      |
| QG07 | Riesgos y limitaciones explícitos | Este registro y `README.md`         | PASS      |

## Cierre y autorización para continuar

CP01 cerrado. Se autoriza el avance a CP02 sin operaciones remotas.
