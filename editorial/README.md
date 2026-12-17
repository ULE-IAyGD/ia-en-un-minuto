# Materiales editoriales

Este directorio separa los materiales de producción de los contenidos publicados en `src/content/videos/`.

## Estructura

```text
editorial/
├── templates/   Plantillas de contenido y revisión
├── sources/     Fuentes y referencias autorizadas
├── scripts/     Guiones de los vídeos
├── prompts/     Prompts de generación asistida por IA
└── reviews/     Registros de revisión humana
```

## Reglas

- El repositorio será público: no incorpores datos personales, información confidencial ni materiales no autorizados.
- No almacenes vídeos originales de gran tamaño en GitHub.
- Solo se incorporarán al repositorio público materiales cuya publicación esté autorizada.
- Los contenidos nuevos deben estar en estado `draft` hasta su revisión humana.
- Documenta la elaboración asistida por IA cuando corresponda, incluidas las herramientas utilizadas como Google Gemini.
- No inventes identificadores de YouTube, fechas, referencias ni enlaces.
- Mantén un aviso visible de transparencia sobre la generación con IA.

## Clasificación pública, pendiente y privada

| Categoría                 | Ejemplos                                                                                                                                | Tratamiento                                                                                                               |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Público seguro            | Plantillas vacías, propuestas genéricas sin datos personales, guías editoriales, documentación.                                         | Puede versionarse tras revisión.                                                                                          |
| Pendiente de autorización | Fuentes y revisiones de los 10 vídeos de YouTube, identificadores, miniaturas, prompts con material de terceros, guiones no revisados.  | No publicar en la web ni presentar como contenido aprobado; revisar antes de hacer público el repositorio.                |
| Privado/local             | Datos personales, fuentes confidenciales, prompts con información interna, materiales no autorizados, vídeos originales de gran tamaño. | Mantener fuera del repositorio, en `editorial/private/`, `editorial/drafts/` o `editorial/internal/` (ignoradas por Git). |

Los borradores versionados en `src/content/videos/` son visibles en un repositorio público aunque no se publiquen en la web. No incorpores allí información que no pueda ser pública. Las fuentes y revisiones actuales de los 10 vídeos están pendientes de autorización de publicación (PROJ-D-06); deben revisarse antes de publicar el repositorio.

## Procedimiento rápido

1. Copia `templates/video-template.md` en `src/content/videos/<slug>.md`.
2. Completa los metadatos YAML y las secciones de contenido.
3. Registra las fuentes, el guion, el prompt, las herramientas de IA utilizadas y la revisión en este directorio.
4. Ejecuta `npm run validate:content`.
5. Revisa el contenido humanamente y actualiza el estado a `published` solo cuando esté completo y autorizado.
6. Ejecuta `npm run build` y `npm run check:dist`.

Consulta `docs/editorial/README.md` para la guía completa.
