# Despliegue

## GitHub Pages

El proyecto está preparado para publicarse como sitio de proyecto en GitHub Pages:

```ts
site: 'https://ule-iaygd.github.io';
base: '/ia-en-un-minuto/';
```

La web prevista es `https://ule-iaygd.github.io/ia-en-un-minuto/`.

## Estado actual

- El repositorio remoto `ULE-IAyGD/ia-en-un-minuto` no existe en la fecha de la primera iteración.
- GitHub Pages no está habilitado.
- No se ha realizado ninguna operación de escritura sobre GitHub.
- La creación del repositorio, la habilitación de Pages y el primer despliegue requieren autorización expresa.

## Workflows previstos

- `.github/workflows/ci.yml`: instalación reproducible, auditoría npm, formato, lint, tipos, validación de contenidos, pruebas unitarias, build, exclusión de borradores y de sus miniaturas, verificación de enlaces y recursos locales, SBOM, pruebas funcionales/de accesibilidad y publicación de informes como artefactos.
- `.github/workflows/deploy.yml`: ejecuta el CI y despliega en Pages solo tras superar los gates.
- `.github/workflows/security.yml`: auditoría de dependencias, revisión de dependencias en PR y CodeQL.

Las acciones oficiales están pinneadas a SHA completo. El despliegue usa `actions/upload-pages-artifact` y `actions/deploy-pages`. El job `deploy` depende del workflow reutilizable `ci.yml`, por lo que no despliega si falla cualquier comprobación obligatoria.

## Artefacto estático y borradores

- `npm run build` genera `dist/` y ejecuta `postbuild` (`scripts/remove-draft-assets.mjs`), que retira las miniaturas usadas solo por vídeos en `draft`.
- `npm run check:dist` comprueba que no aparecen slugs de borradores ni sus miniaturas en `dist/`.
- `npm run check:links` verifica que los enlaces y recursos locales existen bajo `/ia-en-un-minuto/`, que no hay rutas absolutas fuera de `base`, que no hay recursos externos en HTML/CSS ni iframes estáticos, y que `search-index.json` es válido. La revisión cubre `href`, `src`, `poster`, `srcset`, `imagesrcset`, `data` de `object`, recursos de `<link>` (`stylesheet`, `icon`, `preload`, `preconnect`, etc.) y `url()`/`@import` en CSS.
- Los informes de Playwright se publican como artefactos de GitHub Actions; no se versionan.

## Verificación local del artefacto

```bash
npm ci
npm run build
npm run check:dist
npm run check:links
npm run preview
```

`npm run preview` sirve el artefacto local; la verificación real del dominio de Pages solo puede hacerse tras el despliegue autorizado.

## Flujo de despliegue

1. El workflow se activa con un push a `main` o mediante `workflow_dispatch`.
2. El job `ci` invoca el workflow reutilizable `.github/workflows/ci.yml` (jobs `quality` y `e2e`).
3. Si el CI falla, el job `deploy` no se ejecuta.
4. El job `deploy` descarga el artefacto `dist` generado por el CI, lo prepara con `actions/upload-pages-artifact` y lo publica con `actions/deploy-pages`.
5. El entorno `github-pages` expone la URL publicada.

Permisos:

- Nivel de workflow: `contents: read`.
- Job `deploy`: `contents: read`, `pages: write`, `id-token: write`.
- No se usan credenciales personales; se emplean el token de GitHub y OIDC.
- `concurrency: pages` evita despliegues simultáneos; no se cancela un despliegue en curso.

No se usa `actions/configure-pages` porque el artefacto se construye con `site`/`base` fijados en `src/config/project.ts`; añadir esa acción después del build no cambiaría el artefacto. Las acciones de Pages están pinneadas a SHA completo. El job `deploy` tiene un límite de 10 minutos, alineado con el límite de despliegue de Pages.

Consulta `docs/deployment/PUBLICATION_CHECKLIST.md` para la lista de comprobaciones y las acciones humanas necesarias.

## Configuración necesaria en GitHub

1. Crear el repositorio público `ia-en-un-minuto` en la organización `ULE-IAyGD`.
2. Configurar la descripción, homepage y topics indicados en `PROMPT.md`.
3. Habilitar GitHub Pages con origen **GitHub Actions**.
4. Configurar las comprobaciones obligatorias y la protección de la rama `main`.
5. Revisar los permisos de Actions y las políticas de seguridad.
6. Verificar la existencia del repositorio `.github` de la organización y reutilizar recursos si procede, sin modificarlo.

## Límites de GitHub Pages

- Un sitio por repositorio.
- Tamaño recomendado del repositorio fuente: 1 GB.
- Tamaño máximo del sitio publicado: 1 GB.
- Tiempo máximo de despliegue: 10 minutos.
- Límite blando de 100 GB de ancho de banda al mes.
- Límite blando de 10 builds por hora (no aplica con un workflow propio de Actions).
- GitHub registra la IP de las visitas por seguridad.
- No permite cabeceras HTTP personalizadas (CSP, HSTS, X-Frame-Options, etc.).
- Una CSP, si se aplica, debe hacerse mediante `<meta>` y con limitaciones.
- HTTPS lo gestiona GitHub; no se puede configurar HSTS desde el repositorio.
- No ofrece autenticación ni control de acceso a nivel de sitio.
- El sitio es público por diseño; no debe contener información confidencial ni datos personales.

## Dominio institucional futuro

La configuración permite adoptar un dominio institucional en el futuro. No se añadirá un `CNAME` ni se cambiará `site`/`base` sin autorización y sin actualizar los enlaces internos.

## Rollback

- El despliegue se realiza desde el artefacto generado por el CI.
- Para revertir, se puede volver a desplegar una versión anterior autorizada del repositorio.
- No se publicará un rollback sin revisión humana.
