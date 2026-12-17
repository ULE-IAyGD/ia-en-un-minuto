# CP02 — Preparación del repositorio — revisión r01

- **Ejecución:** `2026-12-17-github-pages-r01`
- **Inicio y cierre (UTC real):** 2026-12-17T17:39Z–17:42Z (registro).
- **Autor / modelo:** agente de codificación; `vllm-proxy/deepseek-ai/DeepSeek-V4-Flash`.
- **Revisor / tipo:** SELF_REVIEW; revisión independiente pendiente.
- **Baseline y versión revisada:** CP00/CP01.
- **Estado:** PASS_WITH_WARNINGS

## Alcance, exclusiones y criterios

Alcance: revisión de `.gitignore`, exclusión de dependencias, compilaciones, cachés, informes y configuraciones privadas; preservación de documentación, ADR y evidencias; separación de contenidos editoriales públicos, pendientes y privados; propuesta de licencias; revisión de titularidades de imágenes, fuentes, iconos y recursos institucionales. Exclusión: no se aplican licencias, no se eliminan contenidos y no se decide la publicación de branding o vídeos.

Criterios: patrones de `.gitignore` verificables; instalación reproducible conservada; documentación y ADR preservados; propuesta de licencias explícita y no aplicada; materiales privados fuera del repositorio; recursos de terceros identificados.

## Entradas y evidencias consultadas

- `.gitignore`, `package.json`, `package-lock.json`, `.opencode/.gitignore`.
- `docs/decisions/README.md`, ADR-0001…ADR-0003.
- `editorial/README.md`, `docs/editorial/README.md`, `editorial/sources/`, `editorial/reviews/`.
- `docs/architecture/OVERVIEW.md`.
- Inventario de `public/images/branding/`, `public/images/videos/`, `src/assets/fonts/`.
- Prueba de patrones en repositorio temporal `/tmp/ignore-test` (sin commits).

## Aproximación metodológica observable

1. Revisión de los patrones existentes y de las rutas que deben quedar fuera del repositorio.
2. Ampliación de `.gitignore` con dependencias locales de `.opencode`, credenciales, cachés, informes, configuraciones de editor y materiales editoriales privados.
3. Verificación de los patrones en un repositorio Git temporal con rutas representativas, usando `git check-ignore -v`.
4. Elaboración de ADR-0004 con propuesta diferenciada de licencias, sin aplicar `LICENSE` ni cambiar `UNLICENSED`.
5. Clasificación de materiales editoriales en públicos, pendientes de autorización y privados; actualización de las guías editoriales.
6. Documentación de titularidades y condiciones de branding, logos de terceros, fuente de iconos y miniaturas.

## Resultados y verificaciones

| Hallazgo ID | Gravedad | Resultado observado                                                                                                                                                                                                                                        | Evidencia EV / CL | Estado                      |
| ----------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | --------------------------- |
| H-11        | INFO     | `.gitignore` excluye dependencias, `dist/`, `.astro/`, informes, SBOM, credenciales, cachés, configuración local de `.opencode`, `estado_tree.md` y rutas editoriales privadas; mantiene `package.json`, `package-lock.json`, `src/`, `public/` y `docs/`. | EV-0017           | Cerrado                     |
| H-12        | MEDIUM   | Los recursos de branding, logos de terceros, fuente de iconos y miniaturas de YouTube siguen pendientes de validación/autorización; no se eliminan ni se relicencian.                                                                                      | EV-0018, EV-0019  | Abierto (HR-0004/HR-0006)   |
| H-13        | INFO     | No se identificaron materiales privados en `editorial/`; las rutas `editorial/private/`, `editorial/drafts/` y `editorial/internal/` quedan reservadas e ignoradas.                                                                                        | EV-0019           | Cerrado                     |
| H-14        | INFO     | La propuesta de licencias diferencia código, documentación, materiales educativos, branding, terceros y vídeos; no se ha aplicado ninguna licencia.                                                                                                        | EV-0018           | Cerrado (pendiente HR-0005) |

## Decisiones relevantes

- D-0007: mantener `package.json` con `UNLICENSED` y documentar la propuesta en ADR-0004 (USER_DIRECTED / AI_PROPOSED).
- D-0008: ignorar explícitamente `.opencode/package.json`, `.opencode/package-lock.json` y `.opencode/bun.lock` para que la configuración local no se versione (AI_PROPOSED, verificado).
- D-0009: clasificar los materiales editoriales y mantener las fuentes/revisiones de los 10 vídeos como pendientes de autorización, sin eliminarlas (USER_DIRECTED / AI_PROPOSED).
- D-0010: no eliminar branding ni miniaturas; documentar su titularidad y bloquear su publicación hasta autorización (USER_DIRECTED).

## Incertidumbres, riesgos y limitaciones

- No hay repositorio Git real; la verificación de patrones se hizo en un repositorio temporal.
- La licencia de Socicon y de los logos de terceros no se ha verificado documentalmente; requiere revisión.
- La autorización de publicación de branding y vídeos sigue pendiente.
- La clasificación editorial se basa en la inspección actual; pueden aparecer materiales privados en el futuro.

## Revisión independiente o SELF_REVIEW

SELF_REVIEW. Pendiente `process-auditor`.

## Quality Gates

| Gate | Método                                                        | Evidencia                                                                       | Resultado          |
| ---- | ------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------ |
| QG02 | Restricciones y exclusiones respetadas                        | Sin eliminación de contenidos; sin licencias aplicadas; sin operaciones remotas | PASS               |
| QG03 | Rutas y versiones correctas                                   | Patrones verificados; lockfile intacto                                          | PASS_WITH_WARNINGS |
| QG06 | Decisiones y origen documentados                              | D-0007…D-0010                                                                   | PASS               |
| QG23 | Propuesta de licencias documentada, sin asignación definitiva | ADR-0004; `package.json` `UNLICENSED`                                           | PASS_WITH_WARNINGS |

## Acciones correctivas

| ID   | Hallazgo | Corrección                                                                                    | Responsable     | Estado    | Reauditoría |
| ---- | -------- | --------------------------------------------------------------------------------------------- | --------------- | --------- | ----------- |
| A-05 | H-12     | Verificar licencias de Socicon y logos de terceros; obtener autorización de branding y vídeos | Humano / agente | Pendiente | CP06/CP08   |
| A-06 | H-13     | Revisar `editorial/` antes de publicar el repositorio                                         | Humano / agente | Pendiente | CP07/CP08   |

## Cierre y autorización para continuar

CP02 cerrado con PASS_WITH_WARNINGS. Se autoriza el avance a CP03 (adaptación a GitHub Pages). La publicación sigue bloqueada por autorizaciones humanas.
