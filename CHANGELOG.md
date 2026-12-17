# Historial de cambios

## No publicado — preparación para publicación (2026-12-17)

- Auditoría inicial de publicación en `docs/audits/GITHUB_PAGES_INITIAL_AUDIT.md` y expediente de proceso en `docs/audits/github-pages-2026-12-17/`.
- Revisión y ampliación de `.gitignore`: dependencias, compilaciones, cachés, informes, SBOM, credenciales, configuración local de `.opencode` y materiales editoriales privados.
- Propuesta diferenciada de licencias en `docs/decisions/ADR-0004-licencias-propuestas.md`; no se ha aplicado ninguna licencia.
- Clasificación de materiales editoriales públicos, pendientes de autorización y privados en `editorial/README.md` y `docs/editorial/README.md`.
- Exclusión de miniaturas de borradores de `dist/` mediante `postbuild` y verificación ampliada de `check:dist`.
- Verificación de enlaces, assets, `base` y recursos externos en `dist/` con `scripts/check-links.mjs` (`npm run check:links`).
- CI actualizado: auditoría npm, verificación de enlaces, `persist-credentials: false` y publicación de informes de Playwright como artefactos.
- Workflow de despliegue revisado: dependencia del CI, permisos mínimos, acciones oficiales pinneadas, entorno `github-pages` y timeout de 10 minutos.
- Redacción de datos personales y rutas locales en la documentación pública.
- Documentación de seguridad, privacidad, dependencias de compilación y limitaciones de GitHub Pages.
- Actualización de README, CONTRIBUTING, SECURITY, estado, trazabilidad, plantilla de PR y checklist de publicación.
- No se ha creado el repositorio remoto, no se ha habilitado GitHub Pages y no se ha publicado ningún contenido.

## No publicado — primera iteración local

- Inicialización de Astro 7 con TypeScript y salida estática.
- Configuración centralizada del proyecto y rutas base para GitHub Pages.
- Colecciones de contenido y esquemas Zod para vídeos, colectivos, grupos y categorías.
- 35 propuestas editoriales en estado `draft`: 25 propuestas sin vídeo y 10 vídeos de YouTube con identificador, duración y miniatura local.
- Las propuestas sin vídeo se marcan como «Saldrá pronto» en la demo local.
- Aviso de transparencia sobre la generación de vídeos con herramientas de IA, como Google Gemini.
- Cabecera y pie con identidad institucional ULE, recursos gráficos locales y fuente de iconos sociales.
- Páginas de inicio, catálogo, colectivos, temáticas, guías, detalle de vídeo y 404.
- Búsqueda y filtrado locales con estado en la URL.
- Fachada de privacidad y abstracción de proveedores YouTube/HTML5.
- Pruebas unitarias, funcionales y de accesibilidad.
- Workflows de CI, seguridad y despliegue; Dependabot y plantillas de contribución.
- Documentación técnica y editorial inicial.

> Esta versión no se ha publicado. No se ha creado el repositorio remoto ni se ha habilitado GitHub Pages. La revisión independiente del proceso se ha realizado; sus hallazgos se han corregido o documentado en r02 y la aceptación humana sigue pendiente.
