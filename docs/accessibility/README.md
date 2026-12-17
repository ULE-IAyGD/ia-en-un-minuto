# Accesibilidad

Referencia: WCAG 2.2 AA y requisitos aplicables al sector público.

## Implementado

- HTML semántico, `lang="es"`, un `h1` por página y jerarquía de encabezados.
- Enlace de salto al contenido.
- Navegación por teclado y foco visible.
- Contraste mediante variables CSS.
- Textos alternativos y miniaturas decorativas cuando el título adyacente describe el contenido.
- Enlace externo y sección de transcripción pendiente de revisión humana como alternativa al reproductor.
- Formularios con etiquetas explícitas.
- Recuento de resultados con `aria-live`.
- Diseño adaptable.
- `prefers-reduced-motion`.
- Estados de borrador, «Saldrá pronto», archivado, avisos de privacidad y aviso de generación con IA visibles.

## Pruebas automatizadas

- Playwright para navegación, búsqueda, filtros, estado en URL, fachada del reproductor y diseño adaptable.
- axe-core/Playwright en inicio, catálogo, colectivos, temáticas y página de vídeo.
- Las pruebas filtran violaciones de impacto `serious` y `critical`.

## Comprobaciones manuales pendientes

- [ ] Recorrido completo con lector de pantalla (NVDA/VoiceOver).
- [ ] Contraste real en todos los estados y tamaños.
- [ ] Navegación por teclado en el reproductor cargado.
- [ ] Subtítulos y sincronización cuando existan vídeos reales.
- [ ] Transcripciones completas y revisadas.
- [ ] Zoom al 200 % y reflow.
- [ ] Preferencias de movimiento reducido en navegadores reales.
- [ ] Pruebas con personas usuarias.

## Limitaciones

- La búsqueda dinámica requiere JavaScript; sin JavaScript se muestra el catálogo completo, pero no se filtran resultados.
- El reproductor externo depende del proveedor y de sus controles de accesibilidad.
- Las pruebas automatizadas no cubren todos los criterios WCAG.
