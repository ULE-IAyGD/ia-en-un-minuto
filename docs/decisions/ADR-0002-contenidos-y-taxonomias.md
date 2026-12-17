# ADR-0002 — Contenidos en Markdown, colecciones y taxonomías extensibles

- **Estado:** Propuesto (pendiente de revisión humana y aprobación)
- **Fecha:** 2026-12-17
- **Decisores:** responsables del proyecto y revisión editorial pendiente.
- **Relacionado con:** `PROMPT.md` §8, §9, §10, §12, §13, §24; `PROJECT_PLAN.md` §5.6, §5.15.

## Contexto

El proyecto necesita separar los contenidos de la implementación, permitir la incorporación de vídeos sin conocimientos avanzados de programación, validar metadatos y taxonomías, excluir borradores de la web pública y mantener un repositorio público sin materiales confidenciales.

## Decisión

Se propone:

- Un fichero Markdown por vídeo en `src/content/videos/`, con frontmatter YAML.
- Colecciones de Astro con loader `glob()` y esquemas Zod en `src/content.config.ts`.
- Colecciones de taxonomías independientes:
  - `src/content/audiences/` para colectivos.
  - `src/content/category-groups/` para grupos temáticos.
  - `src/content/categories/` para categorías.
- Referencias entre colecciones para validar integridad (vídeo→colectivos/categorías; categoría→grupo).
- Estados `draft`, `published`, `archived`.
- Los borradores se excluyen del build de producción y solo se muestran en un modo de demostración local.
- Los vídeos archivados conservan su URL permanente con aviso, pero se excluyen de catálogo, inicio y búsqueda (política pendiente de confirmación).
- Campos obligatorios para publicados: fechas, miniatura, proveedor, datos audiovisuales, secciones de contenido y revisión.
- Script editorial de validación para unicidad de `id`/`slug`, referencias, secciones obligatorias, ficheros locales, HTML/JS no permitido y ausencia de datos inventados.
- Materiales de producción en `editorial/`, separados de los contenidos publicados.

## Alternativas consideradas

| Alternativa                | Motivo de descarte                                            |
| -------------------------- | ------------------------------------------------------------- |
| Único JSON de gran tamaño  | Difícil de revisar, mantener y validar; riesgo de conflictos. |
| CMS headless               | Dependencia externa y posible backend; no necesario.          |
| Base de datos              | Contradice la web estática.                                   |
| HTML incrustado en páginas | Dificulta la validación y la gestión editorial.               |

## Consecuencias

- El repositorio público contendrá borradores; deben ser contenidos seguros y no confidenciales.
- La validación de contenidos es responsabilidad compartida entre esquemas Zod, script editorial y revisión humana.
- Añadir taxonomías requiere añadir datos, no modificar componentes.
- El esquema puede evolucionar; los cambios requerirán migración de contenidos y auditoría.
- Los vídeos no se almacenan en GitHub; se usan proveedores externos autorizados.
- El modo de demostración debe impedir fugas de borradores en producción mediante pruebas automatizadas.

## Decisiones pendientes

- Política de vídeos archivados.
- Política de transparencia sobre elaboración con IA.
- Campos definitivos del esquema y secciones obligatorias.
- Alcance de idiomas.
- Límites de tamaño y alojamiento de vídeos.
- Roles de revisión y aprobación editorial.

## Referencias

- `PROMPT.md`.
- `PROJECT_PLAN.md`.
- `docs/REQUIREMENTS_TRACEABILITY.md`.
- Astro: colecciones de contenido y esquemas Zod.
