# Auditoría del proceso de desarrollo mediante IA

Este directorio contiene las auditorías de cada fase del proyecto `ia-en-un-minuto`.

La skill `ai-process-audit` y el agente `process-auditor` están disponibles en `.opencode/`. La revisión independiente de esta ejecución se ha realizado; su informe está en `docs/audits/github-pages-2026-12-17/process-auditor-review.md` y los hallazgos REV-01…REV-14 se han corregido o documentado en r02. Este documento define el procedimiento aplicado, conforme a `PROMPT.md` §25.

Las auditorías de preparación para publicación están en:

- `GITHUB_PAGES_INITIAL_AUDIT.md`.
- `GITHUB_PAGES_FINAL_AUDIT.md`.
- `github-pages-2026-12-17/`: checkpoints, decisiones, interacciones, evidencias, supervisión humana y gates.

## 1. Propósito

Registrar de forma verificable las decisiones, acciones, evidencias, problemas, correcciones, riesgos y limitaciones de cada fase, sin inventar resultados ni solicitar razonamientos internos privados del modelo.

## 2. Alcance

- Cada fase del proyecto genera una auditoría en `docs/audits/phase-N-audit.md`.
- Las tareas sustanciales dentro de una fase pueden generar auditorías intermedias o actualizar la auditoría de fase.
- Las tareas triviales aplican controles proporcionales, pero no quedan exentas de verificar lo que se afirma.

## 3. Procedimiento equivalente

### 3.1. Antes de modificar entregables

1. **Definir alcance:** qué se va a hacer, qué no se va a hacer y qué autorizaciones se requieren.
2. **Registrar baseline:** estado del repositorio, archivos relevantes, comandos ejecutados, versiones y limitaciones conocidas.
3. **Definir checkpoints:** hitos verificables y gates obligatorios.
4. **Definir evidencia de aceptación:** comandos, resultados esperados, documentos y criterios de revisión.

### 3.2. Durante la ejecución

1. Ejecutar el trabajo en pasos pequeños y verificables.
2. Registrar comandos ejecutados y resultados reales.
3. No afirmar que una comprobación pasa sin haberla ejecutado.
4. Documentar decisiones autónomas y supuestos.
5. Detenerse ante gates fallidos, dudas de licencias/branding/privacidad/seguridad o cambios de alcance.

### 3.3. Auditoría contemporánea

1. Comparar el resultado con el alcance y los criterios de aceptación.
2. Revisar archivos creados y modificados.
3. Verificar pruebas, build, lint, tipos, accesibilidad, seguridad y privacidad cuando existan.
4. Identificar problemas, corregirlos y registrar la corrección.
5. Documentar resultados no verificados y limitaciones.

### 3.4. Revisión independiente

- Si `process-auditor` está disponible, solicitar revisión independiente y esperar el resultado real.
- Si no está disponible, aplicar una revisión humana o una revisión cruzada por otro agente cuando sea posible.
- Registrar quién revisó, qué evidencia se aportó y qué limitaciones quedaron.

### 3.5. Cierre

1. Generar o actualizar `docs/audits/phase-N-audit.md`.
2. Actualizar `docs/PROJECT_STATUS.md` y `docs/REQUIREMENTS_TRACEABILITY.md`.
3. Registrar ADR si hubo decisiones arquitectónicas.
4. Indicar el estado del gate: aprobado, aprobado con limitaciones o bloqueado.
5. Solicitar las intervenciones humanas necesarias.

## 4. Campos obligatorios de una auditoría

Cada auditoría debe incluir:

- Objetivos.
- Aproximación adoptada.
- Alternativas consideradas.
- Decisiones técnicas.
- Justificación de decisiones.
- Fuentes consultadas.
- Supuestos.
- Archivos creados y modificados.
- Pruebas ejecutadas.
- Evidencias verificables.
- Problemas encontrados.
- Correcciones realizadas.
- Riesgos pendientes.
- Limitaciones.
- Intervenciones humanas necesarias.
- Resultado del gate y estado de revisión.

## 5. Reglas de evidencia

- Las evidencias deben ser observables y reproducibles: comandos, salidas, URLs, códigos HTTP, versiones, rutas de archivos y resultados de pruebas.
- No se inventarán salidas, fechas, identificadores, referencias ni resultados.
- Se distinguirá entre:
  - comprobaciones de entorno;
  - pruebas de software;
  - revisiones documentales;
  - resultados no verificados.
- Si una comprobación no se pudo ejecutar, se indicará explícitamente y se explicará por qué.

## 6. Gates

- Un gate obligatorio fallido bloquea el avance.
- Una revisión humana pendiente bloquea el avance cuando afecte a publicación, operaciones remotas, licencias, branding, privacidad o seguridad.
- Las excepciones deben documentarse con justificación, responsable y fecha de revisión.

## 7. Nomenclatura

- Auditoría de fase: `docs/audits/phase-N-audit.md` (por ejemplo, `phase-0-audit.md`).
- Auditorías intermedias: `docs/audits/phase-N-audit-<tema>.md`, si fueran necesarias.
- No se sobrescribirá una auditoría cerrada sin registrar la nueva versión y la razón.

## 8. Plantilla

```markdown
# Auditoría de Fase N — <título>

- Fecha:
- Fase:
- Estado:
- Responsable:
- Revisor:

## 1. Objetivos

## 2. Aproximación adoptada

## 3. Alternativas consideradas

## 4. Decisiones técnicas y justificación

## 5. Fuentes consultadas

## 6. Supuestos

## 7. Archivos creados y modificados

## 8. Pruebas y comprobaciones ejecutadas

## 9. Evidencias verificables

## 10. Problemas encontrados

## 11. Correcciones realizadas

## 12. Riesgos pendientes

## 13. Limitaciones

## 14. Intervenciones humanas necesarias

## 15. Resultado del gate
```
