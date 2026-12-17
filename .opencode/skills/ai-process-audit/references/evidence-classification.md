# Clasificación y trazabilidad de evidencias

| Estado de la afirmación | Definición                                               | Uso                                    |
| ----------------------- | -------------------------------------------------------- | -------------------------------------- |
| VERIFIED                | Evidencia directa y suficiente para el alcance declarado | Hecho acotado                          |
| INFERRED                | Deducción apoyada en evidencia, con supuestos            | Identificar explícitamente             |
| PROPOSED                | Recomendación o diseño todavía no implementado           | Etiquetar como propuesta               |
| HYPOTHETICAL            | Escenario hipotético o simulación                        | No presentar como observado            |
| UNVERIFIED              | Comprobación pendiente, fuente ausente o insuficiente    | No presentar como hecho                |
| CONTRADICTED            | Evidencia fiable contradice la afirmación                | Corregir o retirar; conservar registro |

Identificadores estables: `EV-0001` evidencia, `CL-0001` afirmación, `D-0001` decisión, `H-0001` hallazgo, `A-0001` acción, `HR-0001` revisión humana. Reutiliza referencias, no renumeres entradas históricas.

Tipos de evidencia: código/archivo, diff/commit, fuente primaria oficial, observación de ejecución, prueba automatizada, decisión explícita del usuario, revisión, observación manual. Una salida de IA no constituye prueba independiente; una fuente externa debe respaldar literalmente el alcance de la afirmación. Anota fecha de consulta, versión o commit, y ruta/líneas o URL; evita que la propia documentación generada sea su única fuente. Una afirmación general no se extrapola sin comprobar la aplicabilidad al proyecto.

Ejemplo ficticio: CL-001: «Se ejecuta una prueba de integración». EV-001: `my-repo@<commit>:.github/workflows/test.yml:20-35`, inspección estática. Solo verifica configuración; no demuestra que la prueba haya pasado. Una ejecución requiere evidencia adicional. Etiqueta los ejemplos como ficticios.
