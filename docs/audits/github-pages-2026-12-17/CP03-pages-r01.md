# CP03 — Adaptación a GitHub Pages — revisión r01

- **Ejecución:** `2026-12-17-github-pages-r01`
- **Inicio y cierre (UTC real):** 2026-12-17T17:42Z–17:50Z (registro).
- **Autor / modelo:** agente de codificación; `vllm-proxy/deepseek-ai/DeepSeek-V4-Flash`.
- **Revisor / tipo:** SELF_REVIEW; revisión independiente pendiente.
- **Baseline y versión revisada:** CP02.
- **Estado:** PASS_WITH_WARNINGS

## Alcance, exclusiones y criterios

Alcance: revisión de `astro.config.ts`, `site`/`base`, salida estática, rutas absolutas/relativas, imágenes, fuentes, enlaces internos, navegación, buscador, taxonomías y páginas de vídeo; comprobación de que los borradores y sus assets no aparecen en `dist/`; compatibilidad con el entorno local. Exclusión: no se modifica el diseño visual ni los contenidos; no se despliega en Pages.

Criterios: build estático correcto; base `/ia-en-un-minuto/`; todos los enlaces y assets locales válidos; sin rutas absolutas fuera de base; sin recursos externos en HTML/CSS ni iframes estáticos; sin slugs ni miniaturas de borradores en `dist/`; `search-index.json` válido.

## Entradas y evidencias consultadas

- `astro.config.ts`, `src/config/project.ts`, `src/utils/url.ts`.
- Componentes, páginas y layouts que usan `withBase()`.
- `package.json`, `scripts/remove-draft-assets.mjs`, `scripts/check-no-drafts.mjs`, `scripts/check-links.mjs`.
- `dist/` generado con `npm run build`.
- Resultados de `npm run check:dist` y `npm run check:links`.

## Aproximación metodológica observable

1. Verificación de `site: 'https://ule-iaygd.github.io'`, `base: '/ia-en-un-minuto/'`, `output: 'static'` y `trailingSlash: 'always'`.
2. Revisión de que las rutas internas y los assets usan `withBase()`/`import.meta.env.BASE_URL`.
3. Ejecución de `npm run build`; el `postbuild` retira las miniaturas usadas solo por borradores.
4. Ejecución de `npm run check:dist` para slugs y miniaturas de borradores.
5. Implementación y ejecución de `scripts/check-links.mjs` para enlaces, assets, rutas absolutas, recursos externos, iframes y `search-index.json`.
6. Revisión del HTML/CSS generado y del índice de búsqueda.
7. Ejecución de las pruebas e2e/axe existentes para confirmar que el cambio no rompe la interfaz local.

## Resultados y verificaciones

| Hallazgo ID | Gravedad | Resultado observado                                                                                                                   | Evidencia EV / CL | Estado                 |
| ----------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | ---------------------- |
| H-01        | MEDIUM   | Corregido: las 10 miniaturas de borradores se retiran de `dist/images/videos/`; solo permanece `placeholder.svg`.                     | EV-0022, EV-0023  | Cerrado                |
| H-15        | INFO     | `dist/` contiene 54 páginas HTML; todos los enlaces y assets locales existen bajo `/ia-en-un-minuto/`.                                | EV-0024           | Cerrado                |
| H-16        | INFO     | No hay recursos externos en HTML/CSS ni iframes en el HTML estático.                                                                  | EV-0024           | Cerrado                |
| H-17        | INFO     | `dist/search-index.json` es `[]` y válido; no hay páginas de vídeo de borradores.                                                     | EV-0025           | Cerrado                |
| H-18        | LOW      | El script de enlaces trata las anclas generadas por JavaScript como avisos; no se detectaron anclas rotas en el HTML estático actual. | EV-0024           | Cerrado con limitación |

## Decisiones relevantes

- D-0011: usar un `postbuild` (`scripts/remove-draft-assets.mjs`) para retirar miniaturas de borradores del artefacto (AI_PROPOSED).
- D-0012: convertir la verificación de enlaces en un script versionado (`scripts/check-links.mjs`) y ejecutarlo en CI (AI_PROPOSED).
- D-0013: mantener `site`/`base` y `trailingSlash: 'always'`; no añadir `CNAME` ni cambiar el dominio (USER_DIRECTED / EVIDENCE_DRIVEN).

## Incertidumbres, riesgos y limitaciones

- No se ha servido el artefacto bajo el dominio real de Pages; la verificación se hizo sobre `dist/` local.
- El `postbuild` se ejecuta con `npm run build`; si alguien invoca `astro build` directamente, el artefacto puede contener miniaturas de borradores hasta ejecutar `check:dist`. El CI usa `npm run build`.
- Las anclas generadas por JavaScript no se validan plenamente en HTML estático.
- Los enlaces externos no se comprueban (solo se garantiza que no son recursos cargados).

## Revisión independiente o SELF_REVIEW

SELF_REVIEW. Pendiente `process-auditor`.

## Quality Gates

| Gate | Método                                              | Evidencia                               | Resultado          |
| ---- | --------------------------------------------------- | --------------------------------------- | ------------------ |
| QG03 | Rutas y versiones correctas                         | Build, `withBase`, `check:links`        | PASS_WITH_WARNINGS |
| QG09 | Validación técnica definida                         | Build, check:dist, check:links, e2e     | PASS_WITH_WARNINGS |
| QG15 | Build estático reproducible                         | `npm ci` + `npm run build` (54 páginas) | PASS_WITH_WARNINGS |
| QG16 | Sin borradores ni assets en `dist/`                 | `check:dist`; thumbnails retirados      | PASS               |
| QG17 | `site`/`base` correctos y sin enlaces locales rotos | `check:links`                           | PASS_WITH_WARNINGS |

## Acciones correctivas

| ID   | Hallazgo | Corrección                                                             | Responsable | Estado    | Reauditoría |
| ---- | -------- | ---------------------------------------------------------------------- | ----------- | --------- | ----------- |
| A-01 | H-01     | `postbuild` retira miniaturas de borradores; `check:dist` lo verifica  | Agente      | Cerrado   | CP03/CP04   |
| A-07 | H-18     | Mantener el aviso de anclas JS y revisar cuando haya vídeos publicados | Agente      | Pendiente | CP08        |

## Cierre y autorización para continuar

CP03 cerrado con PASS_WITH_WARNINGS. Se autoriza el avance a CP04 (integración continua). La verificación real en Pages sigue pendiente de autorización y despliegue.
