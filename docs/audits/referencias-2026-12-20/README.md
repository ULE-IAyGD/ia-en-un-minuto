# Ejecución de auditoría — rediseño de la biblioteca de fuentes y referencias

- **Run ID:** `2026-12-20-referencias-r01`
- **Fecha de apertura:** 2026-12-20T21:06:50Z
- **Modelo/agente conocido:** `opencode/deepseek-v4.1-flash-free` (agente de codificación en entorno local)
- **Alcance:** rediseño local de la página `/referencias/`, modelo de datos de referencias, tarjetas reutilizables, búsqueda/filtros, trazabilidad con vídeos, documentación y auditoría de la tarea.
- **Fuente de requisitos:** mensaje humano de la tarea, `AGENTS.md`, `PROMPT.md`, `docs/audits/README.md` y la skill `ai-process-audit`.
- **Baseline:** commit `84c9cb797640a2830cf7c2b5d19cd28f5e17f556` (`main`); Node `v22.23.5`; npm `10.9.9`; Astro `7.5.2`; TypeScript `6.0.3`; Playwright `1.66.0`.
- **Cambios preexistentes:** tres archivos no versionados en `Catalogos_y_estado_web/` (`03_CATALOGO.md`, `03_CATALOGO_Reflexiones.md`, `Resumen_videos.md`); no se modifican ni se incluyen en esta entrega.
- **Autorización:** el usuario solicita implementar el rediseño en el código fuente local y actualizar la documentación. No se solicitan commits, pushes, operaciones remotas ni publicación.
- **Exclusiones:** no se modifica `dist/` manualmente; no se eliminan contenidos bibliográficos existentes; no se inventan autores, fechas, DOI, publicaciones, enlaces ni relaciones; no se modifican cabecera, navegación, pie ni otras secciones del portal salvo la integración mínima de «Fuentes de este episodio» en el detalle de vídeo.
- **Registros:** este directorio contiene checkpoints, decisiones, interacciones, evidencias, supervisión humana y gates.

## Convención de identificadores

- `RUN-D-xxxx`: decisiones de la ejecución (`AI_DECISION_LOG.md`).
- `H-xxxx`: hallazgos.
- `EV-xxxx`: evidencias.
- `CL-xxxx`: afirmaciones trazadas.
- `A-xxxx`: acciones correctivas.
- `HR-xxxx`: supervisión humana.
- `REV-xxxx`: hallazgos de la revisión independiente.

## Criterios de aceptación

1. Página `/referencias/` con cabecera diferenciada, categorías ampliables, indicadores dinámicos y tarjetas bibliográficas reutilizables.
2. Modelo de datos estructurado con identificadores estables, validación Zod y sin duplicar referencias.
3. Búsqueda por título, autoría, institución, descripción y etiquetas; filtros por categoría, tipo, año y temática; orden por fecha y título; contador y restablecimiento; panel lateral y desplegable móvil; contenido visible sin JavaScript.
4. Relación bidireccional entre vídeos y referencias implementada; vínculos editoriales solo cuando existan datos verificados.
5. Sección «Sobre nuestras fuentes» con el texto solicitado.
6. Accesibilidad WCAG 2.2 AA, rutas compatibles con GitHub Pages y sin servicios externos innecesarios.
7. Documentación de mantenimiento y auditoría con evidencias reales.

## Cronología

| Fecha/hora UTC       | Hito                                                                    |
| -------------------- | ----------------------------------------------------------------------- |
| 2026-12-20T21:06:50Z | Baseline e inventario inicial; lectura de arquitectura y página actual. |
| 2026-12-20T21:06:50Z | Apertura del expediente y planificación.                                |

## Checkpoints

| CP   | Tema                         | Registro               |
| ---- | ---------------------------- | ---------------------- |
| CP00 | Baseline e inventario        | `CP00-baseline-r01.md` |
| CP01 | Plan y criterios             | `CP01-plan-r01.md`     |
| CP02 | Modelo de datos y validación | Pendiente              |
| CP03 | Página, tarjetas y filtros   | Pendiente              |
| CP04 | Trazabilidad con vídeos      | Pendiente              |
| CP05 | Documentación                | Pendiente              |
| CP06 | Verificación técnica         | Pendiente              |
| CP07 | Revisión independiente       | Pendiente              |
| CP08 | Cierre y auditoría final     | Pendiente              |

## Limitaciones conocidas

- No existen relaciones editoriales verificadas entre las referencias actuales y los vídeos; se implementará la capacidad y se mostrará el estado pendiente sin inventar vínculos.
- Varios campos de las referencias existentes no constan en la página previa (por ejemplo, año de DigComp o autoría de HBR); permanecerán vacíos o en `null` y se documentarán como pendientes de verificación.
- Las comprobaciones automatizadas no sustituyen la revisión manual de accesibilidad, contenido ni enlaces editoriales.
