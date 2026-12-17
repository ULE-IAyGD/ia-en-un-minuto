# Trazabilidad de requisitos — IA en la ULE en un minuto

- **Versión:** 0.4 (preparación para publicación; revisión independiente realizada)
- **Fecha:** 2026-12-17
- **Fuente de requisitos:** `PROMPT.md`.
- **Plan asociado:** `PROJECT_PLAN.md`.
- **Estado:** implementación y preparación local completadas; auditoría final generada; revisión independiente realizada con hallazgos REV-01…REV-14 corregidos/documentados en r02; aceptación humana pendiente; publicación bloqueada por autorizaciones.

## Leyenda de estados

| Estado                   | Significado                                                                  |
| ------------------------ | ---------------------------------------------------------------------------- |
| `Cumplido F0`            | Acción o comprobación realizada en la Fase 0, con evidencia registrada.      |
| `Propuesto F0`           | Decisión arquitectónica o de diseño propuesta, pendiente de revisión humana. |
| `Planificado Fn`         | Requisito previsto para la fase indicada; aún no verificado.                 |
| `Pendiente autorización` | Requiere autorización humana o institucional antes de ejecutarse.            |
| `Política`               | Regla transversal aplicable a todas las fases.                               |
| `Bloqueado`              | No puede avanzar hasta resolver una dependencia o gate.                      |

## Estado tras la primera iteración local (2026-12-17)

La primera iteración funcional se ha generado localmente a partir de `PROMPT.md`. Los estados `Planificado` de la tabla principal se revisarán y actualizarán formalmente en la auditoría de la segunda iteración. Estado observable actual:

| Área                             | Estado observable          | Evidencia                                                                                           |
| -------------------------------- | -------------------------- | --------------------------------------------------------------------------------------------------- |
| Infraestructura Astro/TypeScript | Implementada               | `package.json`, `astro.config.ts`, `npm run build` correcto.                                        |
| Contenidos y taxonomías          | Implementados              | 35 borradores: 25 propuestas sin vídeo y 10 vídeos de YouTube; `npm run validate:content` correcto. |
| Catálogo y páginas               | Implementados              | 54 páginas estáticas generadas; 35 tarjetas en demo; pruebas e2e superadas.                         |
| Búsqueda y filtros               | Implementados              | 25 pruebas unitarias; pruebas e2e de búsqueda, filtros y URL.                                       |
| Proveedores y privacidad         | Implementados inicialmente | YouTube/HTML5; 10 identificadores; prueba de ausencia de conexiones externas antes de la acción.    |
| Exclusión de borradores          | Verificada                 | `npm run check:dist` correcto; `search-index.json` vacío en producción.                             |
| Accesibilidad automatizada       | Verificada parcialmente    | 13 pruebas e2e/axe superadas; comprobaciones manuales pendientes.                                   |
| Identidad visual institucional   | Implementada localmente    | Cabecera/pie ULE con recursos locales; sin CDN; axe correcto.                                       |
| CI/seguridad/despliegue          | Configurados localmente    | Workflows y Dependabot; no ejecutados en GitHub porque el repositorio no existe.                    |
| Publicación                      | No realizada               | Sin repositorio remoto, sin Pages y sin autorización.                                               |
| Auditoría de la iteración        | Pendiente                  | Diferida a la segunda iteración por instrucción humana.                                             |

La demo local marca las propuestas sin vídeo como «Saldrá pronto» y muestra «Duración por confirmar». El aviso de generación con IA, incluida la mención a Google Gemini, aparece en el pie y en cada vídeo. Ninguno de los 35 contenidos se publica en producción.

## 1. Contexto, identificación y principios

| ID   | Fuente | Requisito                                                                                                                       | Fase  | Evidencia / artefacto previsto                                | Estado                   |
| ---- | ------ | ------------------------------------------------------------------------------------------------------------------------------- | ----- | ------------------------------------------------------------- | ------------------------ |
| R-01 | §1     | Nombre «IA en la ULE en un minuto», nombre corto «IA en un minuto» y subtítulo «Microformación en inteligencia artificial».     | 1     | `src/config/project.ts`; cabecera y metadatos.                | Planificado F1           |
| R-02 | §1     | Unidad responsable: Área de Inteligencia Artificial y Gobierno del Dato, Universidad de León.                                   | 1     | Configuración centralizada y pie institucional.               | Planificado F1           |
| R-03 | §1     | Referencias institucionales: organización GitHub, web institucional y universidad.                                              | 1     | Configuración y enlaces del sitio.                            | Planificado F1           |
| R-04 | §2     | Valores de identificación del proyecto centralizados para evitar duplicidades.                                                  | 1     | `src/config/project.ts`; importación desde `astro.config.ts`. | Propuesto F0             |
| R-05 | §2     | Comprobar disponibilidad de URLs del repositorio y la web antes de operaciones remotas.                                         | 0, 7  | Comprobación F0 registrada; recheck en F7.                    | Cumplido F0 (recheck F7) |
| R-06 | §3     | Plataforma pública de microformación con vídeos de aproximadamente un minuto y una única idea/concepto/recomendación por vídeo. | 1–5   | Modelo de contenido y guía editorial.                         | Planificado F1–F5        |
| R-07 | §4     | Alineación con los principios del proyecto y evitación de dependencias comerciales innecesarias.                                | Todas | ADR, arquitectura y revisión de dependencias.                 | Política                 |

## 2. Arquitectura tecnológica

| ID   | Fuente  | Requisito                                                                                                                                                                             | Fase  | Evidencia / artefacto previsto                             | Estado                    |
| ---- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ---------------------------------------------------------- | ------------------------- |
| R-08 | §5      | Astro, TypeScript, HTML5, CSS moderno y JavaScript cuando sea necesario.                                                                                                              | 1     | `package.json`, `astro.config.ts`, `tsconfig.json`.        | Propuesto F0              |
| R-09 | §5      | JSON/YAML para contenidos y metadatos.                                                                                                                                                | 1, 5  | Colecciones de contenido y taxonomías.                     | Propuesto F0              |
| R-10 | §5      | GitHub Actions y GitHub Pages para integración y despliegue.                                                                                                                          | 7     | Workflows y configuración de Pages.                        | Planificado F7            |
| R-11 | §5      | Vitest, Playwright, axe-core, ESLint y Prettier.                                                                                                                                      | 1, 6  | Configuraciones y suites de pruebas.                       | Planificado F1–F6         |
| R-12 | §5      | Web completamente estática, sin bases de datos externas, backend obligatorio, autenticación, analítica comercial, API de YouTube obligatoria, CDN externos ni servicios innecesarios. | 1–6   | Arquitectura estática y revisión de dependencias.          | Propuesto F0              |
| R-13 | §5      | Consultar documentación oficial antes de seleccionar versiones y dependencias.                                                                                                        | 0, 1  | Fuentes consultadas en auditoría F0; versiones propuestas. | Cumplido F0 (revisión F1) |
| R-14 | §5, §17 | Fijar versiones exactas, mantener lockfile e instalaciones reproducibles.                                                                                                             | 1, 7  | `package-lock.json`; `npm ci` en CI.                       | Planificado F1            |
| R-15 | §5      | No actualizar dependencias mayores sin revisión y auditoría.                                                                                                                          | Todas | Procedimiento de actualización y auditoría.                | Política                  |

## 3. Identidad visual y página principal

| ID   | Fuente | Requisito                                                                                                                                                                   | Fase  | Evidencia / artefacto previsto                                                                       | Estado                  |
| ---- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ---------------------------------------------------------------------------------------------------- | ----------------------- |
| R-16 | §6     | Identidad institucional moderna, sobria y coherente con la Universidad de León.                                                                                             | 2     | Tokens CSS y componentes institucionales.                                                            | Planificado F2          |
| R-17 | §6     | Utilizar exclusivamente recursos gráficos proporcionados por el responsable del proyecto.                                                                                   | 2     | Inventario de recursos autorizados.                                                                  | Pendiente autorización  |
| R-18 | §6     | No modificar, reinterpretar ni generar nuevas versiones de logotipos sin autorización.                                                                                      | Todas | Política de branding; placeholders neutros si faltan recursos.                                       | Política                |
| R-19 | §6     | Contemplar rutas de branding previstas (`logo-iaygd.svg`, etc.) sin crear logotipos ficticios.                                                                              | 2     | `public/images/branding/` con recursos institucionales copiados; `src/assets/fonts/`; documentación. | Implementado localmente |
| R-20 | §6     | Conservar originales EPS y documentar conversiones a formatos web.                                                                                                          | 2     | Procedimiento documentado en `docs/architecture/` o `docs/editorial/`.                               | Pendiente recursos      |
| R-21 | §6     | Centralizar colores, tipografías, espaciados, bordes, tamaños, contrastes e identidad en variables CSS.                                                                     | 2     | `src/styles/tokens.css`.                                                                             | Planificado F2          |
| R-22 | §6     | Diseño reutilizable en otros proyectos de ULE-IAyGD.                                                                                                                        | 2     | Componentes y tokens desacoplados.                                                                   | Planificado F2          |
| R-23 | §7     | Página principal con cabecera, nombre, descripción, buscador, destacados, últimas incorporaciones, colectivos, temáticas, catálogo, guías, repositorio, organización y pie. | 3     | `src/pages/index.astro` y componentes.                                                               | Planificado F3          |
| R-24 | §7     | Texto inicial de presentación, susceptible de revisión editorial.                                                                                                           | 3     | Contenido configurable en la página principal.                                                       | Planificado F3          |
| R-25 | §7     | Enlace a guías institucionales sin inventar URLs.                                                                                                                           | 3, 7  | Configuración de guías con `null` hasta recibir URLs.                                                | Pendiente autorización  |

## 4. Colectivos y categorías

| ID   | Fuente | Requisito                                                                                                                                     | Fase | Evidencia / artefacto previsto                                  | Estado            |
| ---- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------- | ---- | --------------------------------------------------------------- | ----------------- |
| R-26 | §8     | Colectivos iniciales: docentes, investigadores, estudiantes, personal técnico/de gestión/administración y servicios, comunidad universitaria. | 3    | `src/content/audiences/*.json`.                                 | Planificado F3    |
| R-27 | §8     | Un vídeo puede dirigirse a varios colectivos.                                                                                                 | 3, 5 | Campo `audiences` como array de referencias.                    | Propuesto F0      |
| R-28 | §8     | Cada colectivo debe disponer de una página específica.                                                                                        | 3    | `/colectivos/` y `/colectivos/[audience]/`.                     | Planificado F3    |
| R-29 | §9     | Grupos temáticos y categorías iniciales definidos en el prompt.                                                                               | 3    | `src/content/category-groups/` y `src/content/categories/`.     | Planificado F3    |
| R-30 | §9     | Permitir modificar y ampliar categorías sin modificar componentes.                                                                            | 3, 5 | Taxonomías como datos y referencias validadas.                  | Propuesto F0      |
| R-31 | §9     | Páginas de acceso por temáticas.                                                                                                              | 3    | `/tematicas/`, `/tematicas/[group]/`, `/tematicas/[category]/`. | Planificado F3    |
| R-32 | §9     | Las taxonomías deben ser validables y mantener integridad referencial.                                                                        | 3, 5 | Referencias Zod y script de validación.                         | Planificado F3–F5 |
| R-33 | §9     | La ampliación de taxonomías no debe requerir cambios en componentes de página.                                                                | 3    | Prueba editorial de añadir categoría.                           | Planificado F3    |

## 5. Catálogo, páginas individuales, búsqueda y filtros

| ID   | Fuente   | Requisito                                                                                                                                                                         | Fase | Evidencia / artefacto previsto                               | Estado            |
| ---- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ------------------------------------------------------------ | ----------------- |
| R-34 | §10      | Tarjeta de vídeo con miniatura, título, descripción, duración, colectivos, categorías, etiquetas, nivel y fecha de publicación.                                                   | 3    | `VideoCard.astro`.                                           | Planificado F3    |
| R-35 | §10      | Página individual con reproductor, título, descripción, objetivo, idea principal, transcripción, referencias, material complementario, guías, relacionados, fechas y aviso de IA. | 3–4  | `/videos/[slug]/`.                                           | Planificado F3–F4 |
| R-36 | §10      | URL permanente por vídeo.                                                                                                                                                         | 3    | Ruta estable `/videos/[slug]/`.                              | Planificado F3    |
| R-37 | §10      | Botones para compartir el enlace y acceder al vídeo en el proveedor original.                                                                                                     | 4    | `ShareButton.astro` y enlace externo.                        | Planificado F4    |
| R-38 | §11      | Buscador local sobre títulos, descripciones, objetivos, categorías, etiquetas, colectivos y transcripciones.                                                                      | 3    | `search-index.json` y `src/utils/search.ts`.                 | Planificado F3    |
| R-39 | §11      | Filtros combinables por colectivo, categoría, nivel, duración e idioma.                                                                                                           | 3    | `SearchControls.astro` y lógica de filtros.                  | Planificado F3    |
| R-40 | §11      | Ordenación por fecha, título y duración.                                                                                                                                          | 3    | Lógica de orden y controles accesibles.                      | Planificado F3    |
| R-41 | §11      | Conservar estado de búsqueda y filtrado en la URL cuando sea posible.                                                                                                             | 3    | `URLSearchParams` y `history.replaceState`.                  | Planificado F3    |
| R-42 | §11      | La búsqueda no debe depender de servicios externos.                                                                                                                               | 3    | Índice estático local.                                       | Propuesto F0      |
| R-43 | §10, §11 | Excluir borradores de catálogo, búsqueda e inicio.                                                                                                                                | 3, 5 | Filtro de estado y prueba sobre `dist/`.                     | Planificado F3–F5 |
| R-44 | §10      | Proporcionar alternativa sin JavaScript para el catálogo (mejora progresiva).                                                                                                     | 3    | Catálogo estático completo; documentar límites del buscador. | Planificado F3    |
| R-45 | §10      | Vídeos relacionados y material complementario sin inventar contenidos.                                                                                                            | 4, 5 | Referencias opcionales y secciones Markdown.                 | Planificado F4–F5 |

## 6. Gestión editorial y contenidos

| ID   | Fuente   | Requisito                                                                                                                                                                                                      | Fase  | Evidencia / artefacto previsto                                                             | Estado                  |
| ---- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ------------------------------------------------------------------------------------------ | ----------------------- |
| R-46 | §12      | Separar contenidos de la implementación; valorar un Markdown por vídeo con metadatos YAML.                                                                                                                     | 1, 5  | `src/content/videos/*.md`.                                                                 | Propuesto F0            |
| R-47 | §12      | Utilizar capacidades de gestión y validación de contenidos de Astro.                                                                                                                                           | 1, 5  | `src/content.config.ts` y esquemas Zod.                                                    | Propuesto F0            |
| R-48 | §12      | Estados `draft`, `published`, `archived`.                                                                                                                                                                      | 3, 5  | Esquema y filtros de visibilidad.                                                          | Propuesto F0            |
| R-49 | §12      | Los borradores no deben incluirse en la web pública.                                                                                                                                                           | 3, 5  | Filtro de producción y prueba de fugas.                                                    | Planificado F3–F5       |
| R-50 | §12      | Advertir de que excluir un borrador de la web no lo hace privado si está versionado en GitHub.                                                                                                                 | Todas | AGENTS.md, guía editorial y revisión.                                                      | Política                |
| R-51 | §12      | No almacenar información confidencial, datos personales ni contenidos pendientes de autorización.                                                                                                              | Todas | Política editorial y revisión.                                                             | Política                |
| R-52 | §13      | Conservar identificador, fuentes, documento de contenido, guion, prompt, transcripción, miniatura, referencias, metadatos y revisión humana.                                                                   | 5     | Estructura `editorial/` y plantillas.                                                      | Planificado F5          |
| R-53 | §13      | Separar materiales de producción de contenidos publicados.                                                                                                                                                     | 5     | `editorial/` frente a `src/content/videos/`.                                               | Planificado F5          |
| R-54 | §13      | Solo incorporar al repositorio público materiales cuya publicación esté autorizada.                                                                                                                            | Todas | Revisión editorial y política de publicación.                                              | Política                |
| R-55 | §13      | No almacenar vídeos originales de gran tamaño en GitHub.                                                                                                                                                       | Todas | Alojamiento externo; límites documentados.                                                 | Política                |
| R-56 | §24      | Generar al menos 30 propuestas editoriales distribuidas entre colectivos y categorías.                                                                                                                         | 5     | 35 propuestas en `src/content/videos/`: 25 sin vídeo y 10 con YouTube; todas en `draft`.   | Implementado localmente |
| R-57 | §24      | Cubrir uso responsable, docencia, investigación, estudiantes, privacidad, seguridad, protección de datos, pensamiento crítico, IA soberana, modelos locales, pesos abiertos, IA agéntica y supervisión humana. | 5     | Matriz de propuestas y revisión editorial.                                                 | Planificado F5          |
| R-58 | §24      | No inventar vídeos publicados, identificadores, fechas, referencias ni enlaces.                                                                                                                                | Todas | Campos `null` y validación editorial.                                                      | Política                |
| R-59 | §24      | Contenidos iniciales en estado `draft`.                                                                                                                                                                        | 5     | Frontmatter `status: draft`.                                                               | Planificado F5          |
| R-60 | §24      | Modo de demostración local para validar la interfaz sin publicar contenidos ficticios.                                                                                                                         | 3, 5  | Demo solo en desarrollo; prueba de exclusión en producción.                                | Propuesto F0            |
| R-61 | §13, §22 | Documentar la elaboración asistida por IA cuando corresponda.                                                                                                                                                  | 5     | `aiAssisted`/`aiDisclosure`; aviso en pie y por vídeo (Google Gemini); revisión pendiente. | Implementado localmente |
| R-62 | §12      | Validar contenidos, referencias, secciones y ficheros locales antes del build.                                                                                                                                 | 5, 6  | `npm run validate:content` y esquemas Zod.                                                 | Planificado F5–F6       |

## 7. Proveedores audiovisuales y privacidad

| ID   | Fuente | Requisito                                                                                                                          | Fase  | Evidencia / artefacto previsto                                   | Estado            |
| ---- | ------ | ---------------------------------------------------------------------------------------------------------------------------------- | ----- | ---------------------------------------------------------------- | ----------------- |
| R-63 | §14    | Abstracción de proveedores audiovisuales.                                                                                          | 4     | `src/providers/` con interfaz y registro.                        | Propuesto F0      |
| R-64 | §14    | Contemplar YouTube, PeerTube, vídeo HTML5 e infraestructura institucional.                                                         | 4     | Interfaz extensible; implementaciones iniciales YouTube y HTML5. | Propuesto F0      |
| R-65 | §14    | Implementar inicialmente YouTube y vídeo HTML5.                                                                                    | 4     | `youtube.ts` y `html5.ts`.                                       | Planificado F4    |
| R-66 | §14    | Componente común `VideoPlayer`.                                                                                                    | 4     | `VideoPlayer.astro`.                                             | Planificado F4    |
| R-67 | §14    | La sustitución de proveedor no debe requerir reconstruir la plataforma.                                                            | 4     | Prueba con proveedor alternativo; componentes desacoplados.      | Planificado F4    |
| R-68 | §15    | No cargar reproductores externos automáticamente ni establecer conexiones con YouTube en la carga inicial.                         | 4     | Fachada y prueba de red.                                         | Planificado F4    |
| R-69 | §15    | Utilizar miniaturas locales, fuentes e iconos locales; sin analítica externa ni cookies innecesarias; sin reproducción automática. | 2, 4  | Assets locales y política de privacidad.                         | Planificado F2–F4 |
| R-70 | §15    | Informar antes de establecer conexiones con terceros y cargar el reproductor solo tras acción afirmativa.                          | 4     | Aviso y botón de carga accesible.                                | Planificado F4    |
| R-71 | §15    | Usar modo de privacidad mejorada de YouTube (`youtube-nocookie.com`) cuando proceda.                                               | 4     | URL de incrustación validada.                                    | Planificado F4    |
| R-72 | §15    | Proporcionar alternativa mediante transcripción y enlace externo.                                                                  | 4     | Transcripción en página y enlace al proveedor.                   | Planificado F4    |
| R-73 | §15    | Mostrar el aviso de privacidad aprobado en `PROMPT.md`.                                                                            | 4     | Texto en `VideoPlayer`.                                          | Planificado F4    |
| R-74 | §15    | No afirmar que las medidas garantizan por sí mismas el cumplimiento del RGPD.                                                      | Todas | Documentación de privacidad.                                     | Política          |
| R-75 | §15    | Documentar limitaciones de GitHub Pages y de los proveedores audiovisuales.                                                        | 6, 7  | `docs/privacy/` y `docs/deployment/`.                            | Planificado F6–F7 |

## 8. Accesibilidad

| ID   | Fuente | Requisito                                                                                                     | Fase    | Evidencia / artefacto previsto              | Estado            |
| ---- | ------ | ------------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------- | ----------------- |
| R-76 | §16    | Referencia WCAG 2.2 AA y requisitos aplicables al sector público.                                             | 2, 6    | Checklist y documentación de accesibilidad. | Planificado F2–F6 |
| R-77 | §16    | Navegación por teclado, contraste, foco visible, HTML semántico y textos alternativos.                        | 2       | Componentes base y tokens.                  | Planificado F2    |
| R-78 | §16    | Transcripciones, subtítulos, diseño adaptable, compatibilidad con lectores de pantalla y movimiento reducido. | 2, 4, 6 | Componentes y pruebas.                      | Planificado F2–F6 |
| R-79 | §16    | Pruebas automatizadas y documentación de comprobaciones manuales pendientes.                                  | 6       | Playwright + axe; checklist manual.         | Planificado F6    |
| R-80 | §16    | No introducir barreras de accesibilidad en componentes interactivos.                                          | Todas   | Revisión de componentes y pruebas.          | Política          |

## 9. Seguridad y cadena de suministro

| ID   | Fuente  | Requisito                                                                                          | Fase    | Evidencia / artefacto previsto                            | Estado            |
| ---- | ------- | -------------------------------------------------------------------------------------------------- | ------- | --------------------------------------------------------- | ----------------- |
| R-81 | §17     | Validación de contenidos y prevención de XSS.                                                      | 1, 5, 6 | Zod, validación editorial, sanitización/rechazo de HTML.  | Planificado F1–F6 |
| R-82 | §17     | Validación de URLs y lista de proveedores autorizados.                                             | 4, 6    | `src/utils/url.ts` y registro de proveedores.             | Planificado F4–F6 |
| R-83 | §17     | Gestión segura de dependencias, lockfiles y Dependabot.                                            | 1, 7    | `package-lock.json`, `dependabot.yml`.                    | Planificado F1–F7 |
| R-84 | §17     | Análisis de composición del software y generación de SBOM.                                         | 6, 7    | `npm sbom` (CycloneDX/SPDX) y artefacto CI.               | Planificado F6–F7 |
| R-85 | §17     | Permisos mínimos en GitHub Actions.                                                                | 7       | `permissions` en workflows; `contents: read` por defecto. | Planificado F7    |
| R-86 | §17     | Ausencia de secretos y credenciales.                                                               | Todas   | Revisión, escaneo y política.                             | Política          |
| R-87 | §17     | Revisión de dependencias y acciones de terceros; no usar acciones de terceros sin justificar.      | 1, 7    | Inventario de acciones y ADR si procede.                  | Política          |
| R-88 | §17, §9 | No usar `pull_request_target` ni `workflow_run` con código no confiable sin revisión de seguridad. | 7       | Workflows revisados.                                      | Planificado F7    |
| R-89 | §17     | Documentar limitaciones de seguridad de GitHub Pages.                                              | 6, 7    | `docs/security/` y `docs/deployment/`.                    | Planificado F6–F7 |

## 10. Repositorio, GitHub y CI/CD

| ID    | Fuente | Requisito                                                                                                                                                                   | Fase  | Evidencia / artefacto previsto                                    | Estado                      |
| ----- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ----------------------------------------------------------------- | --------------------------- |
| R-90  | §18    | Estructura de repositorio equivalente a la propuesta, justificando desviaciones.                                                                                            | 1     | `PROJECT_PLAN.md` §5.13.                                          | Propuesto F0                |
| R-91  | §19    | Preparado para convivir con otros repositorios públicos de ULE-IAyGD.                                                                                                       | 7     | Configuración y documentación.                                    | Planificado F7              |
| R-92  | §19    | Comprobar si existe el repositorio `.github` de la organización y analizar su reutilización; no modificarlo.                                                                | 0, 7  | Comprobación F0: no existe; recheck F7.                           | Cumplido F0 (recheck F7)    |
| R-93  | §19    | README con identidad, descripción, web, organización, web institucional, estado CI/CD, instalación, instrucciones editoriales, contribuciones y licencias.                  | 7     | `README.md`.                                                      | Planificado F7              |
| R-94  | §20    | Configuración prevista del repositorio: nombre, visibilidad pública, descripción, homepage y topics.                                                                        | 7     | Documento de configuración; aplicación pendiente de autorización. | Pendiente autorización      |
| R-95  | §20    | Publicación mediante GitHub Pages y configuración correcta de `site` y `base`.                                                                                              | 1, 7  | `astro.config.ts`; Pages configurado en F7.                       | Propuesto F0 / Pendiente F7 |
| R-96  | §20    | Contemplar dominio institucional personalizado futuro sin asumirlo.                                                                                                         | 7+    | Documentación de despliegue.                                      | Planificado F7              |
| R-97  | §20    | No asumir permisos para crear repositorios en la organización.                                                                                                              | Todas | Comprobación de permisos y autorización.                          | Política                    |
| R-98  | §20    | Antes de operaciones remotas: comprobar autenticación, permisos, existencia, mostrar operaciones y solicitar autorización.                                                  | 7     | Registro de comprobaciones y autorización.                        | Planificado F7              |
| R-99  | §20    | No solicitar ni almacenar tokens en archivos del proyecto.                                                                                                                  | Todas | Política y revisión.                                              | Política                    |
| R-100 | §21    | CI con instalación reproducible, validación de contenidos, tipos, análisis estático, pruebas unitarias, funcionales, accesibilidad, dependencias, SBOM, build y despliegue. | 7     | `ci.yml`, `deploy.yml`, `security.yml`.                           | Planificado F7              |
| R-101 | §21    | Despliegue solo después de superar comprobaciones obligatorias.                                                                                                             | 7     | Dependencias de jobs y gates.                                     | Planificado F7              |
| R-102 | §21    | Permisos mínimos y acciones oficiales pinneadas a SHA.                                                                                                                      | 7     | Workflows con SHA y permisos por job.                             | Planificado F7              |

## 11. Licencias y documentación

| ID    | Fuente | Requisito                                                                                                                                                      | Fase  | Evidencia / artefacto previsto             | Estado                 |
| ----- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ------------------------------------------ | ---------------------- |
| R-103 | §22    | Diferenciar licencias de código, documentación, materiales educativos, guiones, prompts, transcripciones, recursos gráficos, vídeos e identidad institucional. | 0, 8  | `docs/decisions/` y política de licencias. | Pendiente autorización |
| R-104 | §22    | Analizar MIT/Apache-2.0 para código y CC BY 4.0/CC BY-SA 4.0 para materiales educativos.                                                                       | 0, 8  | Documento de opciones.                     | Pendiente autorización |
| R-105 | §22    | No aplicar automáticamente licencias abiertas a logotipos, marcas, recursos de terceros o materiales sin titularidad acreditada.                               | Todas | Política de licencias.                     | Política               |
| R-106 | §22    | Documentar decisiones de licencias en `docs/decisions/`.                                                                                                       | 0+    | ADR o documento de decisión pendiente.     | Planificado            |
| R-107 | §23    | Documentación en español.                                                                                                                                      | Todas | Todos los documentos.                      | Política               |
| R-108 | §23    | Documentación técnica: arquitectura, instalación, desarrollo, validación, pruebas, seguridad, privacidad, accesibilidad, despliegue y mantenimiento.           | 1–8   | `docs/` técnicos.                          | Planificado F1–F8      |
| R-109 | §23    | Documentación editorial: creación de vídeo, fuentes, guion, transcripción, metadatos, revisión, publicación, actualización y archivado.                        | 5     | `docs/editorial/` y `editorial/README.md`. | Planificado F5         |
| R-110 | §23    | Guía rápida para incorporar vídeos sin conocimientos avanzados de programación.                                                                                | 5     | Guía editorial.                            | Planificado F5         |

## 12. Contenidos iniciales, auditoría y fases

| ID    | Fuente | Requisito                                                                                                                                                                                                            | Fase  | Evidencia / artefacto previsto                                                                                  | Estado                                              |
| ----- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| R-111 | §25    | Utilizar `ai-process-audit` y `process-auditor` si están disponibles; si no, procedimiento equivalente.                                                                                                              | 0+    | `.opencode/skills/ai-process-audit/`, `.opencode/agents/process-auditor.md`; informe de revisión independiente. | Cumplido (revisión independiente realizada en CP09) |
| R-112 | §25    | Auditoría por fase con objetivos, aproximación, alternativas, decisiones, justificación, fuentes, supuestos, archivos, pruebas, evidencias, problemas, correcciones, riesgos, limitaciones e intervenciones humanas. | Todas | `docs/audits/phase-N-audit.md`.                                                                                 | Cumplido F0 / Planificado F1–F8                     |
| R-113 | §25    | Registrar decisiones arquitectónicas mediante ADR.                                                                                                                                                                   | 0+    | `docs/decisions/ADR-0001…0003`.                                                                                 | Cumplido F0                                         |
| R-114 | §25    | No inventar resultados ni evidencias; documentar decisiones observables sin razonamientos internos privados.                                                                                                         | Todas | Auditorías y documentos.                                                                                        | Política                                            |
| R-115 | §26    | Fase 0: análisis y planificación.                                                                                                                                                                                    | 0     | Este documento y auditoría F0.                                                                                  | Cumplido F0                                         |
| R-116 | §26    | Fase 1: infraestructura.                                                                                                                                                                                             | 1     | Plan F1.                                                                                                        | Pendiente autorización                              |
| R-117 | §26    | Fase 2: identidad visual.                                                                                                                                                                                            | 2     | Plan F2.                                                                                                        | Planificado                                         |
| R-118 | §26    | Fase 3: catálogo.                                                                                                                                                                                                    | 3     | Plan F3.                                                                                                        | Planificado                                         |
| R-119 | §26    | Fase 4: reproducción audiovisual.                                                                                                                                                                                    | 4     | Plan F4.                                                                                                        | Planificado                                         |
| R-120 | §26    | Fase 5: gestión editorial.                                                                                                                                                                                           | 5     | Plan F5.                                                                                                        | Planificado                                         |
| R-121 | §26    | Fase 6: calidad y seguridad.                                                                                                                                                                                         | 6     | Plan F6.                                                                                                        | Planificado                                         |
| R-122 | §26    | Fase 7: integración con GitHub.                                                                                                                                                                                      | 7     | Plan F7.                                                                                                        | Pendiente autorización                              |
| R-123 | §26    | Fase 8: auditoría final.                                                                                                                                                                                             | 8     | Plan F8.                                                                                                        | Planificado                                         |
| R-124 | §28    | No comenzar la implementación hasta recibir autorización.                                                                                                                                                            | 0–1   | Estado del proyecto y gate F0.                                                                                  | Cumplido F0                                         |
| R-125 | §28    | No crear el repositorio remoto, no publicar contenidos ni escribir en la organización sin autorización expresa.                                                                                                      | Todas | Registro de no operaciones remotas en F0.                                                                       | Cumplido F0 / Política                              |

## 13. Criterios de aceptación

| ID    | Criterio                                             | Requisitos relacionados | Fase de verificación | Evidencia prevista                                | Estado      |
| ----- | ---------------------------------------------------- | ----------------------- | -------------------- | ------------------------------------------------- | ----------- |
| AC-01 | Compila correctamente.                               | R-08, R-14              | 1                    | `npm run build` en CI.                            | Planificado |
| AC-02 | Funciona localmente.                                 | R-08                    | 1                    | `npm run dev` y e2e locales.                      | Planificado |
| AC-03 | Compatible con GitHub Pages.                         | R-10, R-95              | 7                    | Despliegue en Pages.                              | Planificado |
| AC-04 | Rutas de la organización correctas.                  | R-04, R-95              | 7                    | Enlaces/assets con `base`.                        | Planificado |
| AC-05 | Permite incorporar vídeos sin modificar componentes. | R-30, R-46, R-47        | 3–5                  | Prueba editorial con Markdown.                    | Planificado |
| AC-06 | Dispone de búsqueda y filtros.                       | R-38–R-42               | 3                    | Unitarias y e2e.                                  | Planificado |
| AC-07 | Proporciona URLs permanentes.                        | R-36                    | 3                    | Rutas estables.                                   | Planificado |
| AC-08 | Excluye borradores de la web pública.                | R-43, R-49              | 3–5                  | Prueba de `dist/`.                                | Planificado |
| AC-09 | Evita conexiones audiovisuales externas prematuras.  | R-68–R-71               | 4                    | Prueba de red inicial.                            | Planificado |
| AC-10 | No contiene credenciales.                            | R-86, R-99              | 1–8                  | Revisión/escaneo.                                 | Planificado |
| AC-11 | Dispone de documentación técnica y editorial.        | R-108–R-110             | 1–8                  | `docs/` completo.                                 | Planificado |
| AC-12 | Dispone de pruebas automatizadas.                    | R-11, R-79              | 1–6                  | Vitest, Playwright, axe.                          | Planificado |
| AC-13 | Documenta sus limitaciones.                          | R-75, R-89              | 6–8                  | Docs de privacidad/seguridad/accesibilidad/Pages. | Planificado |
| AC-14 | Permite cambiar de proveedor audiovisual.            | R-63–R-67               | 4                    | Interfaz/registro y prueba.                       | Planificado |
| AC-15 | Puede mantenerse por otras personas.                 | R-107–R-110, R-112      | 1–8                  | Guías, ADR, auditorías.                           | Planificado |
| AC-16 | Preparado para el ecosistema público ULE-IAyGD.      | R-91–R-93               | 7–8                  | README y configuración.                           | Planificado |

## 14. Observaciones de la Fase 0

- La organización `ULE-IAyGD` existe, pero no dispone de repositorios públicos ni privados visibles en la fecha de comprobación (2026-12-17). No existe el repositorio `.github` de organización.
- El repositorio previsto y la web prevista devuelven `404`. No se ha creado nada.
- Se comprobó una sesión autenticada con permisos suficientes en la organización en modo de solo lectura. No se ha realizado ninguna operación de escritura y no se documenta la identidad de la cuenta.
- La versión más reciente de TypeScript (7.0.2) no es compatible con `@astrojs/check@0.9.12` según sus dependencias declaradas; se propone TypeScript 6.0.3.
- La skill `ai-process-audit` y el agente `process-auditor` están disponibles en `.opencode/`; la revisión independiente de esta ejecución se ha realizado y su informe está en `docs/audits/github-pages-2026-12-17/process-auditor-review.md`.
- Los estados `Propuesto F0` y `Planificado` no constituyen evidencia de implementación. La implementación local y la preparación para publicación se han realizado; su estado actualizado se registra en §15.

## 15. Actualización tras la preparación para publicación (2026-12-17)

Esta sección actualiza el estado de los requisitos verificados localmente. No sustituye las filas históricas de la tabla principal; las complementa con evidencias de la ejecución `2026-12-17-github-pages-r01`. La publicación sigue bloqueada por autorizaciones humanas e institucionales.

| Área / requisito                            | Estado actualizado                                            | Evidencia                                                  |
| ------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------------------------- |
| R-10, R-95, R-100–R-102 (CI/CD y Pages)     | Preparado localmente; CI y despliegue no ejecutados en GitHub | `.github/workflows/ci.yml`, `deploy.yml`; EV-0026, EV-0030 |
| R-14 (instalación reproducible)             | Verificado localmente                                         | `npm ci`; EV-0007                                          |
| R-38–R-41 (búsqueda y filtros)              | Verificado localmente                                         | 25 unitarias, 13 e2e/axe; EV-0009, EV-0012                 |
| R-43, R-49 (exclusión de borradores)        | Verificado localmente, incluidas miniaturas                   | `postbuild`, `check:dist`; EV-0022, EV-0023                |
| R-68–R-71 (privacidad audiovisual)          | Verificado localmente en Chromium                             | e2e de red; EV-0012, EV-0014                               |
| R-79 (accesibilidad automatizada)           | Verificado localmente; revisión manual pendiente              | 5 axe; EV-0012                                             |
| R-83–R-85 (cadena de suministro y permisos) | Configurado localmente; no ejecutado en GitHub                | Dependabot, CodeQL, SHA; EV-0006, EV-0036                  |
| R-86 (ausencia de secretos)                 | Verificado estáticamente                                      | EV-0003                                                    |
| R-94 (configuración del repositorio)        | Pendiente de autorización                                     | `docs/deployment/README.md`; HR-0003                       |
| R-98 (operaciones remotas)                  | No realizadas                                                 | EV-0005; HR-0002                                           |
| R-103–R-106 (licencias)                     | Propuesta documentada; no aplicada                            | ADR-0004; EV-0018                                          |
| AC-01 (compila)                             | Verificado localmente                                         | 54 páginas; EV-0010                                        |
| AC-02 (funciona localmente)                 | Verificado localmente                                         | e2e; EV-0012                                               |
| AC-03 (compatible con Pages)                | Preparado localmente; pendiente despliegue                    | EV-0021, EV-0024                                           |
| AC-04 (rutas de la organización)            | Verificado localmente                                         | `check:links`; EV-0024                                     |
| AC-05 (añadir vídeos sin componentes)       | Verificado localmente con 35 Markdown                         | `validate:content`; EV-0008                                |
| AC-06 (búsqueda y filtros)                  | Verificado localmente                                         | EV-0009, EV-0012                                           |
| AC-07 (URLs permanentes)                    | Preparado; sin vídeos publicados                              | Rutas `/videos/[slug]/`; EV-0010                           |
| AC-08 (excluye borradores)                  | Verificado localmente                                         | `check:dist`; EV-0023                                      |
| AC-09 (sin conexiones prematuras)           | Verificado localmente                                         | e2e; EV-0012, EV-0014                                      |
| AC-10 (sin credenciales)                    | Verificado estáticamente                                      | EV-0003                                                    |
| AC-11 (documentación técnica y editorial)   | Implementado localmente                                       | `docs/`, `editorial/`; EV-0037                             |
| AC-12 (pruebas automatizadas)               | Verificado localmente                                         | 25 unitarias, 13 e2e/axe; EV-0009, EV-0012                 |
| AC-13 (limitaciones documentadas)           | Implementado localmente                                       | Docs de privacidad/seguridad/accesibilidad/Pages; EV-0037  |
| AC-14 (cambio de proveedor)                 | Implementado localmente                                       | Registro de proveedores; EV-0035                           |
| AC-15 (mantenibilidad)                      | Implementado localmente                                       | Docs, ADR y auditorías                                     |
| AC-16 (ecosistema ULE-IAyGD)                | Preparado localmente; repositorio y Pages pendientes          | README, configuración; EV-0005                             |

### 15.1. Requisitos que siguen bloqueados o pendientes

- Autorización de branding, licencias, vídeos, transcripciones y guías.
- Creación del repositorio remoto y activación de Pages.
- Inicialización de Git y primer commit.
- Aceptación humana de la revisión independiente y de las correcciones r02 (revisión ya realizada).
- Revisión manual de accesibilidad, privacidad y seguridad.
- CSP y cabeceras de seguridad en Pages.
- Política de hosts para vídeo HTML5.
