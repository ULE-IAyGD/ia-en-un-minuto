# AGENTS.md — Instrucciones para agentes de IA

Este documento regula el trabajo de cualquier agente de IA en el repositorio `ia-en-un-minuto`. La fuente de verdad funcional es `PROMPT.md`. En caso de conflicto, prevalecen las instrucciones humanas explícitas y, después, `PROMPT.md`.

## 1. Instrucciones transversales

- Para tareas sustanciales, aplica el procedimiento de auditoría de proceso definido en `docs/audits/README.md` antes de modificar entregables. Define alcance, baseline, checkpoints y evidencia de aceptación.
- La skill `ai-process-audit` y el agente `process-auditor` están disponibles en `.opencode/`. La auditoría de la primera iteración se ha diferido a una segunda iteración por instrucción del usuario; cuando se ejecute, usa la skill y el agente, y registra el resultado real.
- Mantén registros locales. No publiques, no leas secretos y no cambies el alcance sin permiso.
- Bloquea el avance ante gates obligatorios fallidos o revisión humana pendiente.
- Informa de decisiones autónomas, resultados no verificados y riesgos residuales.
- Para tareas triviales, aplica controles proporcionales.
- No inventes resultados, evidencias, comandos ejecutados, pruebas superadas ni referencias.

## 2. Estado actual y control de fases

- **Fase actual:** Fase 0 completada y primera iteración funcional local generada a partir de `PROMPT.md` por instrucción humana. La auditoría de esta iteración está pendiente para una segunda iteración.
- **Fases 1–7:** implementación local inicial realizada de forma parcial. No se ha creado el repositorio remoto, no se ha habilitado GitHub Pages y no se ha publicado nada.
- Cualquier nueva fase, operación remota o publicación requiere autorización expresa. No se ha cerrado formalmente ninguna fase con auditoría.
- Cada fase debe cerrarse con una auditoría en `docs/audits/phase-N-audit.md` y actualizar `docs/PROJECT_STATUS.md` y `docs/REQUIREMENTS_TRACEABILITY.md`.
- Las decisiones arquitectónicas se registran como ADR en `docs/decisions/`.

## 3. Operaciones remotas y GitHub

- No realices operaciones de escritura sobre GitHub sin autorización expresa: no crear repositorios, no hacer push, no modificar la organización, no habilitar Pages, no crear releases, no cambiar ajustes.
- Antes de cualquier operación remota autorizada: comprueba autenticación, permisos, existencia del repositorio y de Pages; muestra las operaciones previstas; solicita autorización; registra el resultado.
- No solicites ni almacenes tokens de acceso, credenciales ni secretos en archivos del proyecto.
- No modifiques otros repositorios de la organización `ULE-IAyGD` sin autorización expresa.
- Comprueba si existe el repositorio `.github` de la organización y analiza su reutilización, pero no lo modifiques.
- La organización y el repositorio pueden cambiar de estado: vuelve a comprobar antes de operar.

## 4. Contenido, datos y privacidad

- El repositorio será público. No versiones información confidencial, datos personales, materiales no autorizados ni contenidos pendientes de validación institucional.
- Excluir un borrador de la web no lo hace privado si está versionado en GitHub. Los materiales sensibles deben permanecer fuera del repositorio.
- No inventes vídeos publicados, identificadores de YouTube, fechas, referencias bibliográficas, URLs, autores ni resultados.
- Los contenidos iniciales deben estar en estado `draft` y usar `null` cuando un dato no exista.
- No almacenes vídeos originales de gran tamaño en GitHub.
- No incorpores materiales de producción al repositorio público sin autorización de publicación.
- No incorpores analítica externa, cookies no esenciales ni servicios de terceros innecesarios.
- No afirmes que las medidas de privacidad garantizan por sí mismas el cumplimiento del RGPD.

## 5. Identidad visual

- Utiliza exclusivamente los recursos gráficos proporcionados y autorizados por el responsable del proyecto.
- No crees, modifiques, reinterpretes ni generes nuevas versiones de logotipos institucionales sin autorización.
- Si no hay recursos disponibles, usa placeholders neutros y documenta la limitación; no inventes logotipos.
- Conserva los originales EPS y documenta cualquier conversión a formatos web.
- Centraliza colores, tipografías, espaciados, bordes, tamaños y contrastes en variables CSS.

## 6. Arquitectura y dependencias

- Plataforma completamente estática con Astro y TypeScript.
- Sin backend, base de datos, autenticación ni API de YouTube como dependencia obligatoria.
- Sin CDN externos para fuentes o iconos; usa recursos locales.
- Contenidos en Markdown/YAML mediante colecciones de Astro y esquemas Zod.
- Un fichero Markdown por vídeo; no un único JSON de gran tamaño.
- Taxonomías como datos: añadir colectivos, grupos o categorías no debe requerir modificar componentes.
- Abstracción de proveedores audiovisuales: YouTube y HTML5 inicialmente; PeerTube e infraestructura institucional como futuras implementaciones.
- La sustitución de proveedor no debe requerir reconstruir la plataforma.
- Prioriza soluciones simples, mantenibles, verificables y con dependencias mínimas.
- Fija versiones exactas y mantén `package-lock.json`. No actualices dependencias mayores sin revisión y auditoría.
- No uses acciones de GitHub de terceros sin justificar su necesidad; prioriza acciones oficiales pinneadas a SHA completo.

## 7. Privacidad audiovisual

- No cargues reproductores externos automáticamente.
- No establezcas conexiones con YouTube durante la carga inicial.
- Usa miniaturas locales.
- No incorpores analítica externa ni cookies innecesarias.
- No reproduzcas vídeos automáticamente.
- Informa antes de establecer conexiones con terceros.
- Carga el reproductor únicamente después de una acción afirmativa del usuario.
- Usa el modo de privacidad mejorada de YouTube (`youtube-nocookie.com`) cuando proceda.
- Proporciona alternativa mediante transcripción y enlace externo.
- Muestra el aviso de privacidad aprobado en `PROMPT.md`.
- Documenta las limitaciones de GitHub Pages y de los proveedores audiovisuales.

## 8. Accesibilidad

- Referencia: WCAG 2.2 AA y requisitos aplicables al sector público.
- HTML semántico, navegación por teclado, foco visible, contraste adecuado, textos alternativos, transcripciones, subtítulos, diseño adaptable, compatibilidad con lectores de pantalla y preferencias de movimiento reducido.
- No introduzcas barreras de accesibilidad en componentes interactivos.
- Añade pruebas automatizadas con axe-core/Playwright y documenta las comprobaciones manuales pendientes.

## 9. Seguridad y cadena de suministro

- Valida contenidos, URLs e identificadores; aplica listas de proveedores autorizados.
- Evita XSS: no uses `set:html` con datos no confiables; rechaza HTML/JavaScript no permitido en Markdown o sanitízalo.
- Mantén lockfile, Dependabot, `npm audit`, SBOM y revisión de dependencias.
- Usa permisos mínimos en GitHub Actions; `contents: read` por defecto y permisos de escritura solo en el job de despliegue autorizado.
- No uses `pull_request_target` ni `workflow_run` con código no confiable sin revisión de seguridad.
- No introduzcas secretos ni credenciales.
- Documenta las limitaciones de seguridad de GitHub Pages (sin cabeceras HTTP personalizadas).

## 10. Gestión editorial

- Separa los materiales de producción de los contenidos publicados.
- Usa la estructura `editorial/` para plantillas, fuentes, guiones, prompts y revisiones.
- Registra el identificador, las fuentes, el documento de contenido, el guion, el prompt, la transcripción, la miniatura, las referencias, los metadatos y la revisión humana.
- Documenta la elaboración asistida por IA cuando corresponda.
- No publiques borradores ni contenidos sin revisión humana.
- Mantén una guía rápida para incorporar vídeos sin conocimientos avanzados de programación.

## 11. Calidad y verificación

Antes de afirmar que una tarea está completada:

- Ejecuta las comprobaciones disponibles: formato, lint, tipos, validación de contenidos, pruebas unitarias, pruebas funcionales, accesibilidad y build.
- Revisa que no haya secretos, conexiones externas prematuras ni borradores en la salida de producción.
- Actualiza la documentación, la trazabilidad, el estado del proyecto y la auditoría de la fase.
- No afirmes que algo pasa si no has ejecutado la comprobación; indica claramente los resultados no verificados y las limitaciones.

Comandos previstos (se crearán en la Fase 1):

```bash
npm ci
npm run dev
npm run check
npm run lint
npm run format:check
npm run validate:content
npm test
npm run test:e2e
npm run build
npm run sbom
```

## 12. Documentación y auditoría

- Documenta en español.
- Mantén separadas la documentación técnica y la editorial.
- Cada fase debe generar una auditoría con: objetivos, aproximación, alternativas, decisiones, justificación, fuentes, supuestos, archivos creados/modificados, pruebas ejecutadas, evidencias, problemas, correcciones, riesgos, limitaciones e intervenciones humanas necesarias.
- Registra las decisiones arquitectónicas mediante ADR.
- No solicites ni documentes razonamientos internos privados del modelo; documenta decisiones y evidencias observables.

## 13. Escalado y bloqueo

Detente y solicita intervención humana cuando:

- Falte autorización para una fase, operación remota o publicación.
- Un gate obligatorio falle.
- Haya dudas sobre licencias, branding, privacidad o seguridad.
- Se pretenda cambiar el alcance.
- No sea posible verificar un resultado con evidencia real.

## 14. Referencias

- `PROMPT.md`: requisitos y fases.
- `PROJECT_PLAN.md`: arquitectura y plan de ejecución.
- `docs/REQUIREMENTS_TRACEABILITY.md`: trazabilidad requisito→fase→evidencia.
- `docs/PROJECT_STATUS.md`: estado actual.
- `docs/audits/README.md`: procedimiento de auditoría equivalente.
- `docs/decisions/README.md`: proceso ADR.
