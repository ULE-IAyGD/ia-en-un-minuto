# Catálogo de Quality Gates

Cada gate tiene criterio observable, método, evidencia, responsable, carácter obligatorio/opcional y resultado. Define el catálogo antes de ejecutar. Estados de gate: PASS, FAIL, NOT_RUN, N/A; N/A exige justificación y no se usa para ocultar fallos. Un gate obligatorio no ejecutado impide PASS de fase.

| ID   | Control                                               | Evidencia mínima                                         |
| ---- | ----------------------------------------------------- | -------------------------------------------------------- |
| QG01 | Alcance y baseline documentados                       | plan y estado inicial                                    |
| QG02 | Restricciones y exclusiones respetadas                | diff e inventario                                        |
| QG03 | Referencias a rutas y versiones correctas             | comprobaciones de existencia                             |
| QG04 | Afirmaciones relevantes trazadas a evidencias         | matriz y muestreo independiente                          |
| QG05 | No hay resultados ficticios presentados como reales   | revisión de fuentes/resultados                           |
| QG06 | Decisiones relevantes y origen documentados           | registro de decisiones                                   |
| QG07 | Incertidumbres y riesgos residuales explícitos        | informes                                                 |
| QG08 | Checkpoints contemporáneos                            | registros e índice; no prueba por sí sola el tiempo real |
| QG09 | Validación técnica definida para el artefacto         | pruebas, comprobaciones o justificación                  |
| QG10 | Revisión independiente o limitación declarada         | informe del revisor / SELF_REVIEW                        |
| QG11 | Privacidad y seguridad de los registros               | revisión antes de compartir                              |
| QG12 | Aprobaciones y conflictos gestionados                 | registro humano                                          |
| QG13 | Entregables completos y navegables                    | inventario y revisión final                              |
| QG14 | Acciones correctivas cerradas o pendientes explícitos | hallazgos y reauditorías                                 |

Añade gates propios del dominio, p. ej. semántica CI/CD, compilación, revisión de ecuaciones, evaluación pedagógica, referencias bibliográficas. No confundas checks de formato con validación semántica. Revisa cada resultado con evidencia, no por confianza en el modelo.
