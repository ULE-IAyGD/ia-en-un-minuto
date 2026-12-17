---
name: ai-process-audit
description: Audita tareas de ingeniería asistidas por IA mediante checkpoints contemporáneos, evidencias verificables, decisiones, revisiones y controles de calidad. Usar en documentación, código, investigación y docencia cuando se requiera trazabilidad.
---

# AI Process Audit — v1.0.0

Aplica esta metodología a tareas sustanciales; no transforma una autoevaluación en una certificación. Describe la aproximación metodológica observable y su justificación, nunca el razonamiento privado ni datos sensibles.

## Activación y alcance

1. Lee `references/audit-methodology.md`, `references/evidence-classification.md`, `references/quality-gates.md` y `references/security-and-privacy.md` relativos a la ubicación de esta skill. Consulta las plantillas en `templates/` cuando corresponda.
2. Identifica objetivos, exclusiones, recursos autorizados, repositorios, estado inicial, cambios preexistentes y responsables. Registra el modelo y versión solo si se conocen. No accedas a credenciales ni ejecutes archivos no confiables.
3. Acuerda ubicación de los registros (por defecto `audits/<run-id>/` en el proyecto autorizado), modo de revisión y checkpoints. Usa un identificador de ejecución único, por ejemplo fecha UTC y sufijo. Crea `README.md` con alcance, criterios, cronología y vínculos; copia las plantillas de registros a `AI_DECISION_LOG.md`, `AI_INTERACTION_LOG.md`, `EVIDENCE_MATRIX.md`, `HUMAN_REVIEW_LOG.md` y `QUALITY_GATES.md` respectivamente, y el plan a `CHECKPOINT_PLAN.md`.
4. Realiza CP00 inicial antes de cambiar entregables. Diseña CP01 (plan) con criterios verificables, entregables, dependencias, gates y checkpoints posteriores. Si el usuario exige aprobación del plan, detente. Nunca interpretes silencio como aprobación.

## Ciclo obligatorio por checkpoint

- Antes de actuar, registra inicio real, objetivo, fuentes previstas, criterios y estrategia de trabajo.
- Ejecuta solo acciones autorizadas; registra operaciones relevantes, resultados, fuentes consultadas, decisiones y limitaciones conforme ocurren. Separa trabajo previo del generado en la ejecución.
- Antes de pasar de fase, guarda `CPxx-<tema>-r01.md` a partir de `templates/intermediate-audit.md`. Describe qué se hizo, con qué procedimiento, opciones relevantes y justificación respaldada; enlaza evidencias y resultados reproducibles, incluyendo errores. No reconstruyas checkpoints inexistentes como contemporáneos.
- Solicita revisión a `process-auditor` si está disponible: comparte alcance, criterios, rutas, referencias y evidencias mínimas, no credenciales; espera el resultado real, intégralo sin ocultar discrepancias. Si no está disponible, registra `SELF_REVIEW` y separa una segunda lectura de la tarea de creación.
- Evalúa gates concretos; aplica correcciones y reaudita en `r02`, `r03`, etc. preservando intentos previos. Un `FAIL` bloquea el avance; `PENDING_HUMAN_REVIEW` bloquea hasta decisión explícita. `PASS_WITH_WARNINGS` permite avanzar únicamente si no existe bloqueo y los riesgos pendientes están justificados y registrados. No evites un gate cambiando umbrales retrospectivamente.
- Actualiza el índice, registros y estado persistente antes de cualquier nuevo checkpoint. Si se interrumpe la sesión, reanuda leyendo los registros existentes; los datos que falten se marcan `NOT_RECORDED`.

## Cierre

- Comprueba cambios y restricciones, acuses de revisión, referencias, pruebas y resultados. Si existen varios repositorios registra cada revisión y diff separadamente.
- Genera `FINAL_AUDIT_REPORT.md` con `templates/final-audit.md`; enlaza cada checkpoint, las correcciones y los gates, identifica los pendientes y riesgos residuales. Si faltan controles críticos no declares completado el trabajo.
- Informa al usuario de entregables, estado, limitaciones, decisiones autónomas, revisiones pendientes y cómo verificar. No publiques registros ni entregables sin autorización.

## Archivos de apoyo

- `templates/intermediate-audit.md`, `templates/final-audit.md`, `templates/checkpoint-plan.md`
- `templates/decision-log.md`, `templates/interaction-log.md`, `templates/evidence-matrix.md`, `templates/human-review-log.md`, `templates/quality-gates-register.md`
- `references/sources.md`: fundamentos y relación con estándares; no implica conformidad formal.
- `references/reviewer-contract.md`: protocolo de revisión independiente.
