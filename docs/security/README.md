# Seguridad

## Superficie de riesgo

- Contenidos Markdown/YAML y metadatos.
- URLs e identificadores de proveedores audiovisuales.
- Dependencias npm de compilación y acciones de GitHub Actions.
- Despliegue estático en GitHub Pages.

## Medidas

- Esquemas Zod para validar contenidos y referencias.
- Script `npm run validate:content` para unicidad, secciones, ficheros locales, HTML/JS no permitido y datos obligatorios.
- Validación de URLs y lista de proveedores autorizados.
- Evitar `set:html` con datos no confiables.
- Lockfile y `npm ci`.
- Dependabot para npm y GitHub Actions.
- `npm audit`, revisión de dependencias y SBOM con `npm sbom` (CycloneDX).
- CodeQL para JavaScript/TypeScript.
- Permisos mínimos en Actions: `contents: read` por defecto; `pages: write` e `id-token: write` solo en el job de despliegue.
- Acciones oficiales pinneadas a SHA completo.
- `persist-credentials: false` en los checkouts.
- Sin secretos ni credenciales en el repositorio.
- Sin `pull_request_target` ni `workflow_run` con código no confiable.
- Verificación de enlaces, assets y ausencia de recursos externos en `dist/`.

## Dependencias de compilación y runtime

El sitio publicado es HTML, CSS y JavaScript estático: no tiene dependencias npm en runtime ni backend. Las dependencias de `package.json` son `devDependencies` utilizadas para construir y probar el sitio. Por tanto, las vulnerabilidades detectadas afectan a la cadena de compilación y a las herramientas de desarrollo, no a código que se ejecute en el navegador de las visitas. Aun así, se revisan y se documentan porque pueden afectar a la reproducibilidad y a la seguridad del pipeline.

## Dependencias conocidas (2026-12-17)

`npm audit --audit-level=high` no bloquea el CI: no detecta vulnerabilidades altas ni críticas. Detecta cuatro vulnerabilidades moderadas en `astro`, `css-select`, `css-what` y `svgo`, dependencias de compilación o transitivas de Astro. No se aplica `npm audit fix --force` porque la corrección propuesta degrada Astro a 5.15.9, un cambio mayor incompatible con la versión actual. Se revisará una actualización compatible y se mantendrá el seguimiento con Dependabot.

## Proveedores audiovisuales

- YouTube: `https://www.youtube-nocookie.com/embed/<id>`, sin API y sin autoplay; el reproductor solo se carga tras una acción afirmativa.
- HTML5: `<video controls preload="none">`; la URL debe ser HTTPS o una ruta local autorizada. La revisión editorial debe verificar el host y las condiciones del recurso antes de publicar.
- La lista de proveedores autorizados está en `src/providers/registry.ts`; añadir un proveedor requiere un módulo y una revisión de seguridad/privacidad.
- No se establecen conexiones externas durante la carga inicial; las pruebas e2e lo verifican.

## CSP y cabeceras

- GitHub Pages no permite cabeceras HTTP personalizadas. Una CSP, si se aplica, tendría que hacerse mediante `<meta>` y con limitaciones; no se ha añadido una CSP en esta iteración.
- GitHub Pages sirve el sitio por HTTPS, pero no permite configurar HSTS ni otras cabeceras de seguridad desde el repositorio.
- La plataforma es estática: no hay autenticación, sesiones, backend ni API propia que proteger.
- Una CSP por `<meta>` no sustituye una revisión de seguridad ni permite todas las directivas de una CSP por cabecera.

## Datos personales y secretos

- El escaneo estático no detectó secretos, `.env`, claves ni certificados.
- No se documentan identidades de cuentas, rutas personales ni credenciales en la documentación pública.
- El repositorio será público: los borradores versionados son visibles aunque no se publiquen en la web. No deben contener datos personales, información confidencial ni materiales no autorizados.
- Los recursos de branding, las miniaturas y los vídeos están pendientes de autorización de publicación.

## Limitaciones de GitHub Pages

- No permite cabeceras HTTP personalizadas.
- La CSP, si se aplica, será mediante `<meta>` y con limitaciones.
- No sustituye una revisión de seguridad manual.
- El registro de IP de las visitas lo realiza GitHub.
- No hay protección de acceso ni autenticación a nivel de sitio.

## Buenas prácticas

- No introducir secretos en el repositorio, en contenidos ni en prompts.
- Revisar las dependencias y acciones de terceros antes de usarlas.
- No ejecutar código no confiable en workflows con permisos de escritura.
- Documentar las excepciones y riesgos residuales.
- Comunicar vulnerabilidades por el canal privado del repositorio cuando esté disponible.
