# CP00 — Baseline e inventario — revisión r01

- **Ejecución:** `2026-12-20-referencias-r01`
- **Inicio y cierre (UTC real):** 2026-12-20T21:06:50Z
- **Autor / modelo:** agente de codificación; `opencode/deepseek-v4.1-flash-free`
- **Revisor / tipo:** SELF_REVIEW inicial; revisión independiente pendiente.
- **Baseline y versión revisada:** commit `84c9cb797640a2830cf7c2b5d19cd28f5e17f556`; Node v22.23.5; npm 10.9.9.
- **Estado:** PASS_WITH_WARNINGS

## Alcance, exclusiones y criterios

Alcance: analizar arquitectura Astro, layout, componentes, estilos, fuentes de datos, relaciones entre vídeos, temáticas, colectivos, guías y referencias; detectar duplicidades en las referencias actuales.

Exclusiones: no modificar `dist/`, no eliminar contenido bibliográfico, no inventar datos, no hacer operaciones remotas ni commits.

## Entradas y evidencias consultadas

- `AGENTS.md`, `PROMPT.md`, `docs/audits/README.md`, `docs/decisions/README.md`.
- `package.json`, `astro.config.ts`, `tsconfig.json`, `playwright.config.ts`, `vitest.config.ts`.
- `src/layouts/BaseLayout.astro`, `src/styles/tokens.css`, `src/styles/global.css`.
- `src/pages/referencias/index.astro`.
- `src/content.config.ts`, `src/schemas/*.ts`, `src/content/*.json`, `src/content/videos/*.md`.
- `src/utils/content.ts`, `src/utils/search.ts`, `src/scripts/search.ts`.
- `src/pages/videos/[slug].astro`, `src/components/*.astro`.
- `tests/unit/*.test.ts`, `tests/e2e/site.spec.ts`, `tests/a11y/axe.spec.ts`.
- `scripts/validate-content.mjs`, `scripts/check-links.mjs`, `scripts/check-no-drafts.mjs`.
- `git status --short`, `git rev-parse HEAD`, `node -v`, `npm -v`.

## Aproximación metodológica observable

1. Inventario estático de `src/`, `tests/`, `scripts/` y `docs/`.
2. Lectura de la página actual de referencias y de su contenido bibliográfico.
3. Revisión de colecciones y esquemas Zod existentes.
4. Revisión del detalle de vídeo y de las secciones `## Referencias` de los 35 contenidos.
5. Búsqueda de relaciones o menciones de las referencias en vídeos, guías, taxonomías y editorial.
6. Registro de duplicidades, campos ausentes y decisiones pendientes.

## Resultados y verificaciones

| Hallazgo ID | Gravedad | Resultado observado                                                                                                                                               | Evidencia                                                 | Estado               |
| ----------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | -------------------- |
| H-01        | INFO     | La página actual es HTML estático lineal en `src/pages/referencias/index.astro`, sin colección de datos ni componente de tarjeta.                                 | `src/pages/referencias/index.astro`                       | Abierto              |
| H-02        | MEDIUM   | El «Artículo 4 del Reglamento Europeo de IA» aparece como entrada separada del reglamento, aunque pertenece a la misma norma.                                     | `src/pages/referencias/index.astro:31-36`                 | Abierto              |
| H-03        | INFO     | Existen 8 publicaciones distintas y 1 apartado interno (artículo 4).                                                                                              | `src/pages/referencias/index.astro`                       | Abierto              |
| H-04        | MEDIUM   | No existen datos estructurados de referencias, categorías bibliográficas ni vínculos editoriales con vídeos.                                                      | `src/content.config.ts`; búsqueda en `src/content/videos` | Abierto              |
| H-05        | INFO     | Las secciones `## Referencias` de los vídeos solo contienen enlaces institucionales y a YouTube, o «Pendiente». No citan las referencias bibliográficas actuales. | `src/content/videos/*.md`                                 | Abierto              |
| H-06        | INFO     | La arquitectura utiliza Astro 7.5.2, colecciones Zod y datos JSON para taxonomías; se reutilizarán esas convenciones.                                             | `src/content.config.ts`, `src/schemas/taxonomy.ts`        | Cerrado              |
| H-07        | INFO     | El sitio usa rutas con `base: '/ia-en-un-minuto/'` y utilidades `withBase`; las rutas nuevas deben respetarla.                                                    | `src/config/project.ts`, `src/utils/url.ts`               | Cerrado              |
| H-08        | LOW      | Faltan datos verificados de año/autores en varias referencias (DigComp, HBR) y no hay DOI/enlace para la mayoría.                                                 | Página previa de referencias                              | Abierto (documentar) |
| H-09        | INFO     | Los archivos no versionados de `Catalogos_y_estado_web/` son cambios preexistentes y quedan excluidos.                                                            | `git status --short`                                      | Cerrado              |
| H-10        | MEDIUM   | La relación entre vídeos y referencias no puede establecerse sin inventar datos; se implementará el modelo bidireccional y se dejará pendiente.                   | `src/content/videos/*.md`, página previa                  | Abierto (diseño)     |

## Decisiones relevantes

- D-0001: centralizar referencias y categorías como colecciones de datos JSON con validación Zod (AI_PROPOSED, alineado con taxonomías existentes).
- D-0002: no duplicar el artículo 4; representarlo como parte relacionada de la referencia principal del Reglamento (AI_PROPOSED, responde a requisito y H-02).
- D-0003: no asignar `relatedVideos` sin evidencia editorial; mostrar estado pendiente (USER_DIRECTED / AI_PROPOSED).

## Incertidumbres, riesgos y limitaciones

- El contenido bibliográfico previo es escaso; los campos no documentados no se rellenarán con suposiciones.
- La página actual no enlaza la mayoría de documentos originales; no se añadirán URLs no verificadas.
- Las pruebas e2e existentes no cubren referencias; se añadirán pruebas específicas.

## Revisión independiente o SELF_REVIEW

SELF_REVIEW inicial. Se solicitará revisión independiente a `process-auditor` al finalizar.

## Quality Gates

| Gate | Método                                  | Evidencia                                | Resultado |
| ---- | --------------------------------------- | ---------------------------------------- | --------- |
| QG01 | Inventario y baseline documentados      | Este registro y `README.md`              | PASS      |
| QG02 | Restricciones y exclusiones respetadas  | Sin cambios en entregables al abrir CP00 | PASS      |
| QG11 | Privacidad y seguridad de los registros | Sin secretos ni datos personales         | PASS      |

## Cierre y autorización para continuar

CP00 cerrado con PASS_WITH_WARNINGS. Se autoriza el avance a CP01.
