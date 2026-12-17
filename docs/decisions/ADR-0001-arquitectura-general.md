# ADR-0001 — Arquitectura general estática con Astro y GitHub Pages

- **Estado:** Propuesto (pendiente de revisión humana y aprobación)
- **Fecha:** 2026-12-17
- **Decisores:** responsables del proyecto y revisión humana pendiente.
- **Relacionado con:** `PROMPT.md` §5, §18, §20, §21, §27; `PROJECT_PLAN.md` §5.

## Contexto

El proyecto requiere una plataforma pública de microformación, completamente estática, accesible, mantenible y con dependencias mínimas. Debe alojar contenidos estructurados, permitir búsqueda y filtrado locales, abstraer proveedores audiovisuales, aplicar privacidad desde el diseño y desplegarse en GitHub Pages sin backend, base de datos ni autenticación.

## Decisión

Se propone:

- Astro 7.5.x con salida estática y TypeScript 6.0.x.
- Contenidos en Markdown/YAML mediante colecciones de Astro y esquemas Zod.
- Generación estática de páginas y de un índice de búsqueda local.
- Interactividad mínima con TypeScript nativo, sin framework de UI.
- Configuración centralizada en `src/config/project.ts`; `astro.config.ts` importa `site` y `base`.
- Despliegue en GitHub Pages como sitio de proyecto:
  - `site: 'https://ule-iaygd.github.io'`
  - `base: '/ia-en-un-minuto/'`
- GitHub Actions con acciones oficiales pinneadas a SHA, permisos mínimos y gates de calidad, seguridad y accesibilidad.
- Sin backend, base de datos, autenticación, analítica externa, cookies no esenciales ni CDN externos.

## Alternativas consideradas

| Alternativa                      | Motivo de descarte                                                                    |
| -------------------------------- | ------------------------------------------------------------------------------------- |
| Eleventy                         | Menor integración con validación de contenidos y TypeScript para el modelo propuesto. |
| Hugo                             | Menos alineado con TypeScript y la validación Zod.                                    |
| Next.js con exportación estática | Mayor complejidad y dependencias para un sitio de contenido.                          |
| HTML/CSS/JS artesanal            | Mayor coste de mantenimiento y validación editorial.                                  |
| CMS headless o base de datos     | Introduce servicios externos o backend; contradice los requisitos.                    |

## Consecuencias

- Node `>=22.23.4`; CI con Node 24.
- Dependencia del ecosistema Astro/Vite; se fijan versiones exactas y lockfile.
- TypeScript 6.0.x por compatibilidad con `@astrojs/check`; revisar antes de actualizar a 7.
- GitHub Pages impone límites y no permite cabeceras HTTP personalizadas; se documentarán.
- La búsqueda local debe dimensionarse para el volumen previsto y documentar sus límites.
- El sitio no tendrá renderizado en servidor ni funciones dinámicas de backend.

## Decisiones pendientes

- Autorización para iniciar la Fase 1.
- Autorización para crear el repositorio y habilitar Pages.
- Licencias.
- Dominio institucional futuro.
- CSP y cabeceras de seguridad.
- Uso de acciones de terceros, si se propone alguna.

## Referencias

- `PROMPT.md`.
- `PROJECT_PLAN.md`.
- `docs/REQUIREMENTS_TRACEABILITY.md`.
- Astro: colecciones de contenido y despliegue en GitHub Pages.
- GitHub Pages: límites y funcionamiento.
- GitHub Actions: endurecimiento de seguridad.
