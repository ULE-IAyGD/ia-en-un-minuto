# Guía editorial

Esta guía explica cómo incorporar, revisar, publicar, actualizar y archivar un vídeo sin conocimientos avanzados de programación.

## 1. Crear el contenido

1. Copia `editorial/templates/video-template.md` en `src/content/videos/<slug>.md`.
2. Usa un `slug` único en minúsculas, con guiones y sin barras.
3. Completa los metadatos YAML.
4. Redacta las secciones:
   - `## Objetivo de aprendizaje`
   - `## Idea principal`
   - `## Transcripción`
   - `## Referencias`
   - `## Recursos complementarios`

## 2. Metadatos

| Campo             | Obligatorio              | Notas                                                                             |
| ----------------- | ------------------------ | --------------------------------------------------------------------------------- |
| `id`              | Sí                       | Identificador estable y único.                                                    |
| `slug`            | Sí                       | Segmento de URL permanente.                                                       |
| `title`           | Sí                       | Título del vídeo.                                                                 |
| `description`     | Sí                       | Descripción breve.                                                                |
| `provider`        | Sí                       | `youtube` o `html5`.                                                              |
| `videoId`         | Según proveedor          | Solo cuando exista un vídeo real.                                                 |
| `videoUrl`        | Según proveedor          | URL HTTPS o ruta local autorizada.                                                |
| `thumbnail`       | Para publicado/archivado | Ruta local; puede existir en borradores con vídeo real.                           |
| `durationSeconds` | Sí                       | Duración en segundos.                                                             |
| `audiences`       | Sí                       | Uno o varios colectivos existentes.                                               |
| `categories`      | Sí                       | Una o varias categorías existentes.                                               |
| `tags`            | No                       | Etiquetas de búsqueda.                                                            |
| `level`           | Sí                       | `basic`, `intermediate` o `advanced`.                                             |
| `language`        | Sí                       | Inicialmente `es`.                                                                |
| `publicationDate` | Para publicado/archivado | Puede existir en borradores; obligatoria al publicar.                             |
| `lastReviewDate`  | Para publicado/archivado | `null` hasta completar la revisión humana.                                        |
| `featured`        | No                       | Destacado en la página principal.                                                 |
| `status`          | Sí                       | `draft`, `published` o `archived`.                                                |
| `aiAssisted`      | No                       | Indica elaboración asistida por IA.                                               |
| `aiDisclosure`    | No                       | Texto de transparencia; mencionar herramientas como Google Gemini cuando proceda. |
| `relatedVideos`   | No                       | Slugs/IDs de vídeos relacionados.                                                 |
| `guideIds`        | No                       | Guías institucionales existentes.                                                 |

## 3. Estados

- `draft`: propuesta editorial. No se publica en producción; se muestra solo en la demo local. Si no tiene `videoId` ni `videoUrl`, se marca como «Saldrá pronto» y muestra «Duración por confirmar».
- `published`: contenido revisado y autorizado. Aparece en catálogo, inicio y búsqueda.
- `archived`: se conserva la URL permanente con aviso, pero se excluye de catálogo, inicio y búsqueda.

## 4. Materiales de producción

Registra en `editorial/`:

- Identificador del vídeo.
- Fuentes utilizadas.
- Documento de contenido.
- Guion.
- Prompt de generación.
- Herramientas de IA utilizadas, como Google Gemini cuando corresponda.
- Transcripción.
- Miniatura y URL de origen.
- Referencias.
- Metadatos de publicación.
- Registro de revisión humana.

No incorpores al repositorio público materiales confidenciales, datos personales, vídeos de gran tamaño ni contenidos sin autorización.

### 4.1. Clasificación de materiales

| Categoría                 | Ejemplos                                                                                                                    | Tratamiento                                                                                        |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Público seguro            | Plantillas vacías, propuestas genéricas, guías y documentación.                                                             | Versionable tras revisión.                                                                         |
| Pendiente de autorización | Fuentes, revisiones, identificadores y miniaturas de los 10 vídeos, prompts con material de terceros, guiones no revisados. | No publicar como contenido aprobado; revisar antes de hacer público el repositorio.                |
| Privado/local             | Datos personales, fuentes confidenciales, prompts internos, materiales no autorizados y vídeos originales.                  | Mantener en `editorial/private/`, `editorial/drafts/` o `editorial/internal/` (ignoradas por Git). |

Los borradores de `src/content/videos/` son visibles en un repositorio público aunque no se publiquen en la web. No incluyas allí información que no pueda ser pública.

## 5. Revisión humana

Antes de publicar:

1. Verifica las fuentes y las referencias.
2. Revisa el guion y la transcripción.
3. Comprueba la miniatura y los metadatos.
4. Registra la revisión en `editorial/reviews/`.
5. Actualiza el estado a `published` y las fechas.
6. Ejecuta `npm run validate:content`.
7. Ejecuta `npm run build` y `npm run check:dist`.

No se publicará ningún contenido sin revisión humana.

## 6. Actualización y archivado

- Para actualizar, modifica el Markdown, actualiza `lastReviewDate` y registra la revisión.
- Para archivar, cambia `status` a `archived` y conserva la URL permanente.
- No elimines una URL publicada sin valorar antes el impacto en enlaces permanentes.

## 7. Validación y demo

```bash
npm run validate:content
npm run dev
npm run build
npm run check:dist
```

El modo de demostración local muestra los borradores con un aviso visible. Las propuestas sin vídeo se marcan como «Saldrá pronto»; el build de producción no incluye borradores.

## 8. Privacidad y accesibilidad

- No incluyas datos personales ni información confidencial.
- No inventes identificadores de YouTube, fechas, referencias ni enlaces.
- Proporciona transcripción y subtítulos cuando sea posible.
- Usa textos claros y estructura semántica.
- Mantén un aviso visible de generación con IA, incluidas las herramientas utilizadas como Google Gemini.
