# Privacidad

## Principios

- Privacidad desde el diseño y por defecto.
- Sin analítica externa.
- Sin cookies no esenciales.
- Sin conexiones externas durante la carga inicial.
- Recursos locales: miniaturas, fuentes e iconos.
- El reproductor externo solo se carga tras una acción afirmativa del usuario.

## Flujos de datos

| Elemento          | Comportamiento                                                                                |
| ----------------- | --------------------------------------------------------------------------------------------- |
| Página y catálogo | HTML estático; sin peticiones a terceros.                                                     |
| Búsqueda          | Índice JSON local; sin servicio externo.                                                      |
| Miniaturas        | Locales.                                                                                      |
| Fuentes e iconos  | Locales o del sistema.                                                                        |
| YouTube           | Fachada; `youtube-nocookie.com` solo después de la acción del usuario; sin API; sin autoplay. |
| Vídeo HTML5       | `preload="none"`; el recurso se carga al reproducir.                                          |
| Analítica         | Ninguna.                                                                                      |
| Cookies           | Ninguna no esencial.                                                                          |

## Miniaturas y recursos de terceros

- Las miniaturas son copias locales descargadas de `https://i.ytimg.com/vi/<ID>/maxresdefault.jpg`; no se solicita esa URL durante la carga inicial.
- Su publicación requiere autorización institucional y revisión de las condiciones de uso de YouTube (PROJ-D-06).
- Los logos institucionales y de terceros, la fuente de iconos sociales y las imágenes de branding son recursos locales; no se cargan desde CDN.
- Los enlaces externos del pie y de las redes sociales son navegación, no recursos incrustados: no establecen conexiones hasta que la persona usuaria los activa.

## Almacenamiento en el navegador

- No se usan cookies no esenciales, `localStorage`, `sessionStorage` ni analítica.
- La búsqueda y los filtros usan parámetros de la URL; no se envía el estado a terceros.
- El reproductor externo solo se carga tras una acción afirmativa y sin autoplay.

## Aviso de privacidad

> Este vídeo está alojado en un servicio externo. Al reproducirlo, se establecerá una conexión con dicho servicio, sujeto a sus propias condiciones y políticas de privacidad.

## Terceros

- YouTube/Google: condiciones y políticas propias.
- GitHub Pages: aloja el sitio y registra la IP de las visitas por seguridad.
- Proveedores institucionales futuros: deberán documentarse y autorizarse.

## Limitaciones

- GitHub Pages no permite cabeceras HTTP personalizadas; la CSP, si se aplica, será mediante `<meta>` y con limitaciones.
- Las medidas técnicas no garantizan por sí mismas el cumplimiento del RGPD.
- Las condiciones de los proveedores externos pueden cambiar.
- Las comprobaciones de red automatizadas no sustituyen una revisión de privacidad manual.

## Buenas prácticas editoriales

- No introducir datos personales en herramientas de IA no autorizadas.
- No publicar información confidencial en el repositorio.
- Documentar las fuentes y la elaboración asistida por IA.
- Mantener un aviso de transparencia sobre la generación con herramientas de IA, como Google Gemini.
- Revisar la política de privacidad antes de publicar.
