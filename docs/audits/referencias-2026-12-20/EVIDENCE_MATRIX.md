# Matriz de evidencias — 2026-12-20-referencias-r01

## Inventario

| EV-ID   | Tipo       | Localizador (repo, commit, ruta/línea o URL)                   | Método/fecha                                | Resultado observado                                                                                    | Limitación                                                           |
| ------- | ---------- | -------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| EV-0001 | Baseline   | `84c9cb797640a2830cf7c2b5d19cd28f5e17f556`                     | `git rev-parse HEAD` / 2026-12-20T21:06:50Z | Commit base `main` con cambios de referencias de vídeo ya integrados.                                  | No refleja los archivos no versionados de `Catalogos_y_estado_web/`. |
| EV-0002 | Inventario | `src/pages/referencias/index.astro`                            | Lectura estática / 2026-12-20               | Página lineal con 8 publicaciones y el artículo 4 como entrada separada; sin colección ni componentes. | No se ha renderizado aún la nueva versión.                           |
| EV-0003 | Inventario | `src/content.config.ts`, `src/schemas/taxonomy.ts`             | Lectura estática / 2026-12-20               | Convención de colecciones y taxonomías JSON con Zod.                                                   | —                                                                    |
| EV-0004 | Inventario | `src/content/videos/*.md`                                      | Lectura y `grep` / 2026-12-20               | 35 vídeos; las secciones `## Referencias` solo enlazan a IA ULE/YouTube o indican pendiente.           | No hay vínculo editorial con las referencias bibliográficas.         |
| EV-0005 | Inventario | `src/config/project.ts`, `src/utils/url.ts`, `astro.config.ts` | Lectura estática / 2026-12-20               | Sitio estático con `base: '/ia-en-un-minuto/'` y helper `withBase`.                                    | —                                                                    |
| EV-0006 | Estado Git | `git status --short`                                           | Ejecución / 2026-12-20T21:06:50Z            | Tres archivos no versionados preexistentes en `Catalogos_y_estado_web/`.                               | Se excluyen de la tarea.                                             |

## Trazabilidad de las afirmaciones

| CL-ID   | Afirmación                                                                           | Documento/sección | EV-ID            | Estado   | Revisor     | Corrección/pendiente                |
| ------- | ------------------------------------------------------------------------------------ | ----------------- | ---------------- | -------- | ----------- | ----------------------------------- |
| CL-0001 | La página actual de referencias es lineal y no usa modelo de datos.                  | CP00 H-01         | EV-0002          | VERIFIED | SELF_REVIEW | —                                   |
| CL-0002 | El artículo 4 se presenta separado del reglamento principal.                         | CP00 H-02         | EV-0002          | VERIFIED | SELF_REVIEW | Se corregirá en CP02.               |
| CL-0003 | No hay vínculos explícitos entre vídeos y referencias.                               | CP00 H-05/H-10    | EV-0004          | VERIFIED | SELF_REVIEW | Se implementará relación pendiente. |
| CL-0004 | El proyecto usa Astro estático con colecciones Zod y rutas bajo `/ia-en-un-minuto/`. | CP00 H-06/H-07    | EV-0003, EV-0005 | VERIFIED | SELF_REVIEW | —                                   |
