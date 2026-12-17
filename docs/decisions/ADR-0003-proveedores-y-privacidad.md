# ADR-0003 — Abstracción de proveedores audiovisuales y fachada de privacidad

- **Estado:** Propuesto (pendiente de revisión humana y aprobación)
- **Fecha:** 2026-12-17
- **Decisores:** responsables del proyecto, privacidad y seguridad; revisión humana pendiente.
- **Relacionado con:** `PROMPT.md` §14, §15, §16, §17; `PROJECT_PLAN.md` §5.9.

## Contexto

La plataforma debe mostrar vídeos alojados en proveedores externos sin establecer conexiones con terceros durante la carga inicial, sin reproducir automáticamente, sin usar la API de YouTube como dependencia obligatoria y permitiendo sustituir el proveedor sin reconstruir la plataforma. También debe ofrecer alternativas accesibles mediante transcripción y enlace externo.

## Decisión

Se propone:

- Una interfaz común `VideoProvider` y un registro de proveedores en `src/providers/`.
- Implementaciones iniciales:
  - YouTube, mediante `https://www.youtube-nocookie.com/embed/<id>` y sin API.
  - Vídeo HTML5, con `<video controls preload="none">`, miniaturas locales y subtítulos cuando existan.
- Un componente común `VideoPlayer.astro` con fachada de privacidad:
  - Miniatura local, título, duración y proveedor.
  - Aviso de privacidad aprobado.
  - Carga del reproductor solo tras una acción afirmativa del usuario.
  - Sin autoplay.
  - Enlace externo al proveedor y acceso a la transcripción.
- Validación estricta de identificadores y URLs; lista de proveedores autorizados.
- Sin conexiones externas durante la carga inicial: ni iframe, ni imagen, ni fuente, ni script, ni API.
- Documentación de las limitaciones de GitHub Pages y de los proveedores; sin afirmar que las medidas garantizan por sí mismas el cumplimiento del RGPD.
- Preparación para añadir PeerTube o un proveedor institucional mediante un nuevo módulo y una entrada en el registro, sin cambios en los componentes de página.

## Alternativas consideradas

| Alternativa                        | Motivo de descarte                                                   |
| ---------------------------------- | -------------------------------------------------------------------- |
| iframe directo de YouTube          | Establece conexión externa en la carga inicial; incumple privacidad. |
| API de YouTube                     | Dependencia obligatoria y conexiones adicionales.                    |
| Librería de embeds de terceros     | Dependencia innecesaria y menor control.                             |
| Vídeo HTML5 con archivos en GitHub | Contradice el límite de tamaño y el alojamiento externo.             |

## Consecuencias

- La reproducción requiere una acción adicional del usuario; se documentará en la interfaz.
- La CSP, si se aplica, debe permitir el marco de `youtube-nocookie.com`; GitHub Pages no permite cabeceras personalizadas.
- Las pruebas e2e deben verificar que no hay peticiones externas antes de la acción y que el proveedor se carga después.
- La disponibilidad y las condiciones de los proveedores externos pueden cambiar.
- El proveedor institucional y PeerTube quedan como implementaciones futuras.

## Decisiones pendientes

- Proveedor audiovisual inicial y canal institucional.
- Texto definitivo del aviso de privacidad y su aprobación.
- CSP y cabeceras de seguridad.
- Analítica (propuesta: ninguna) y cookies.
- Disponibilidad de subtítulos y transcripciones.
- Límites de tamaño y alojamiento de vídeos.

## Referencias

- `PROMPT.md`.
- `PROJECT_PLAN.md`.
- `docs/REQUIREMENTS_TRACEABILITY.md`.
- GitHub Pages: límites y registro de IP.
- GitHub Actions: seguridad y permisos.
