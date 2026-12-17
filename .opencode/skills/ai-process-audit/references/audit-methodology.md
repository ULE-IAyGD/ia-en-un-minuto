# Metodología y ciclo de vida

## Unidad de trabajo

Una ejecución tiene un ID estable, fecha, alcance autorizado, responsables, puntos de control, repositorios y baseline. Para Git, utiliza operaciones de lectura (`git status --short`, `git rev-parse HEAD`, `git diff --stat` y diff específico si está autorizado), no limpies cambios ajenos ni registres secretos. Para otros artefactos, usa versión, fecha y hash si procede. Identifica versión de herramientas/modelos cuando esté disponible; nunca la deduzcas.

## Planificación proporcional

Tareas pequeñas: CP00 alcance/baseline, CP01 entrega/revisión, cierre. Tareas medianas: añade checkpoints por entregable relevante. Trabajos complejos: uno por fase y revisiones independientes donde haya riesgo. Si un usuario pide todos los checkpoints concretos, respétalos. Define qué prueba, quién revisa y qué condición bloquea cada fase. No simules fechas ni resultados.

## Aproximación observable

Registra método elegido (p. ej. inventario estático, comparación de versiones, inspección de fuentes primarias, prueba controlada), secuencia ejecutada y criterios. Resume opciones importantes y motivo de elección en términos comprobables: requisitos, coste, riesgos, recursos o evidencia. No inventes alternativas que no se evaluaron; no solicites ni reveles razonamiento interno privado.

## Evidencia y reproducibilidad

Un hallazgo debe incluir localizador estable, versión/fecha, método, resultado observado y estado. Un log grande puede quedar referenciado; registra comandos relevantes sanitizados, código de salida y condiciones. En datos sintéticos, especifica origen y propósito; no se confunden con resultados de experimentos. Minimiza datos personales y conserva únicamente lo necesario.

## Estados y transiciones

| Estado                | Consecuencia                                      |
| --------------------- | ------------------------------------------------- |
| NOT_STARTED / RUNNING | No constituye validación                          |
| PASS                  | Criterios obligatorios satisfechos con evidencia  |
| PASS_WITH_WARNINGS    | Sin bloqueos, pendientes no críticos documentados |
| FAIL                  | Corregir y repetir antes de avanzar               |
| PENDING_HUMAN_REVIEW  | Detener hasta aprobación explícita                |
| NOT_RUN               | No ejecutado; bloqueante si era obligatorio       |

Separa resultado técnico de autorización humana. Una aprobación no convierte una prueba fallida en aprobada: si se admite una excepción, registra riesgo, responsable y alcance; no borres hallazgos. Ante instrucciones contradictorias o información crítica no verificable, solicita revisión humana.

## Reanudación y cierre

Al retomar, lee índice y último checkpoint persistido, verifica estado real y revisa cambios externos. Conserva informes anteriores y crea una revisión nueva para correcciones. Una auditoría retrospectiva debe etiquetarse como tal, sin afirmar que ocurrió antes de la fase. No afirmes reproducibilidad absoluta de la IA: el objetivo es reconstruir entradas, procedimiento, verificaciones y resultados.
