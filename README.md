# IA en la ULE en un minuto

**Microformación en inteligencia artificial** · Área de Inteligencia Artificial y Gobierno del Dato · Universidad de León.

[![CI](https://github.com/ULE-IAyGD/ia-en-un-minuto/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ULE-IAyGD/ia-en-un-minuto/actions/workflows/ci.yml)
[![Deploy](https://github.com/ULE-IAyGD/ia-en-un-minuto/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/ULE-IAyGD/ia-en-un-minuto/actions/workflows/deploy.yml)

Plataforma abierta de microformación basada en píldoras formativas de aproximadamente un minuto. Cada vídeo aborda una idea, concepto, recomendación o buena práctica para favorecer un uso crítico, responsable, seguro y autónomo de la inteligencia artificial.

## Estado de publicación

- **Web publicada:** no. El repositorio remoto, GitHub Pages y el despliegue real siguen pendientes de autorización.
- **Integración continua:** configurada en `.github/workflows/ci.yml`; pendiente del primer run en GitHub.
- **Despliegue:** configurado en `.github/workflows/deploy.yml`; depende del CI y de la habilitación de Pages con origen **GitHub Actions**.
- **Contenidos:** 35 propuestas editoriales en estado `draft` (25 propuestas sin vídeo y 10 vídeos de YouTube con identificador, duración y miniatura local). Ningún contenido se publica en producción.
- **Auditoría:** inicial y final en `docs/audits/`; revisión independiente realizada (`process-auditor-review.md`), hallazgos REV-01…REV-14 corregidos/documentados en r02; aceptación humana pendiente.
- **Licencias:** código Apache-2.0; contenidos educativos, documentación y materiales metodológicos CC BY 4.0; branding institucional y recursos de terceros excluidos. Ver `docs/decisions/ADR-0004-licencias-propuestas.md`.

Las insignias de CI y despliegue se activarán cuando exista el repositorio remoto. Hasta entonces, el estado real es el descrito en este apartado.

## Enlaces institucionales

- Organización: <https://github.com/ULE-IAyGD>
- Repositorio previsto: <https://github.com/ULE-IAyGD/ia-en-un-minuto>
- Web prevista: <https://ule-iaygd.github.io/ia-en-un-minuto/>
- Web institucional: <https://ia.unileon.es/>

## Requisitos

- Node.js `>=22.23.4` (probado con Node 22.23.5; CI con Node 24).
- npm `>=9.6.5`.

## Desarrollo local

```bash
npm ci
npm run dev
```

El servidor de desarrollo muestra un modo de demostración con los borradores y un aviso visible. Las propuestas sin vídeo se marcan como «Saldrá pronto». El build de producción excluye los borradores y sus miniaturas.

Comandos disponibles:

```bash
npm run dev
npm run build          # incluye postbuild: retira miniaturas de borradores de dist/
npm run preview
npm run check
npm run lint
npm run format
npm run format:check
npm run validate:content
npm run check:dist     # slugs y miniaturas de borradores fuera de dist/
npm run check:links    # enlaces, assets, base y recursos externos en dist/
npm test
npm run test:e2e
npm run sbom
```

## Estructura

```text
src/
├── components/       Componentes de interfaz
├── layouts/          Layout base
├── pages/            Rutas estáticas
├── content/          Vídeos y taxonomías
├── content.config.ts Colecciones y esquemas
├── config/           Identidad, navegación y guías
├── providers/        Abstracción audiovisual (YouTube y HTML5)
├── schemas/          Esquemas Zod
├── scripts/          Interactividad de cliente
├── utils/            Contenido, búsqueda, URLs y formato
└── styles/           Variables y estilos globales

scripts/              Validación, exclusión de borradores, enlaces y postbuild
tests/                Unitarias, funcionales y accesibilidad
editorial/            Materiales de producción separados del contenido publicado
docs/                 Arquitectura, despliegue, seguridad, privacidad, accesibilidad, ADR y auditorías
.github/              CI, despliegue, seguridad, Dependabot y plantillas
```

## Contenidos

- Un fichero Markdown por vídeo en `src/content/videos/`.
- Metadatos YAML validados con esquemas Zod.
- Taxonomías en `src/content/audiences.json`, `src/content/category-groups.json` y `src/content/categories.json`.
- Estados `draft`, `published` y `archived`.
- Los borradores no se publican en producción; la demo local los muestra con avisos.
- Los materiales de producción se separan en `editorial/`.
- El repositorio es público: no deben versionarse datos personales, información confidencial ni materiales no autorizados.
- Los vídeos se han generado con diferentes herramientas de inteligencia artificial, como Google Gemini; el sitio muestra un aviso de transparencia en el pie y en cada vídeo.
- La cabecera y el pie siguen la identidad del portal institucional ULE, con recursos gráficos locales y sin CDN externos. La validación institucional del branding sigue pendiente.

Consulta `docs/editorial/README.md` y `editorial/README.md` para el procedimiento editorial.

## Publicación en GitHub Pages

La configuración prevista es:

```ts
site: 'https://ule-iaygd.github.io';
base: '/ia-en-un-minuto/';
```

El despliegue se realiza como sitio de proyecto:

1. Crear el repositorio público `ULE-IAyGD/ia-en-un-minuto`.
2. Configurar descripción, homepage y topics según `PROMPT.md` §20.
3. Habilitar GitHub Pages con origen **GitHub Actions**.
4. Proteger la rama `main` y configurar el entorno `github-pages`.
5. Ejecutar el workflow `deploy.yml` desde `main` o mediante `workflow_dispatch`, tras autorización expresa.

El workflow de despliegue invoca el CI como gate obligatorio; no publica si falla la instalación, la auditoría npm, el formato, el lint, los tipos, la validación de contenidos, las pruebas, el build, la comprobación de borradores o de enlaces, el SBOM o las pruebas de accesibilidad.

Consulta `docs/deployment/README.md` y `docs/deployment/PUBLICATION_CHECKLIST.md`.

## Privacidad

- Sin analítica externa ni cookies no esenciales.
- Sin conexiones con YouTube durante la carga inicial.
- Miniaturas, fuentes e iconos locales.
- El reproductor externo solo se carga tras una acción afirmativa del usuario.
- YouTube se incrusta mediante `youtube-nocookie.com` y sin autoplay.
- Se ofrece enlace externo y una sección de transcripción pendiente de revisión humana como alternativas.
- Las medidas de privacidad no garantizan por sí mismas el cumplimiento del RGPD.

Consulta `docs/privacy/README.md`.

## Accesibilidad

Referencia WCAG 2.2 AA. El proyecto incluye HTML semántico, enlace de salto, navegación por teclado, foco visible, contraste, textos alternativos, diseño adaptable, movimiento reducido y pruebas automatizadas con axe-core/Playwright. Las comprobaciones manuales pendientes se documentan en `docs/accessibility/README.md`.

## Seguridad

- Validación de contenidos, referencias, URLs y proveedores.
- Sin secretos ni credenciales en el repositorio.
- Lockfile, Dependabot, `npm audit`, SBOM y CodeQL.
- GitHub Actions con permisos mínimos, `persist-credentials: false` y acciones oficiales pinneadas a SHA.
- GitHub Pages no permite cabeceras HTTP personalizadas; sus limitaciones se documentan.
- El sitio publicado es estático y no tiene dependencias npm en runtime.

Consulta `docs/security/README.md` y `SECURITY.md`.

## Licencias

El proyecto **IA en la ULE en un minuto** constituye una iniciativa del Área de Inteligencia Artificial y Gobierno del Dato de la Universidad de León orientada a la divulgación, la formación y la transferencia de conocimiento en inteligencia artificial.

Con el objetivo de fomentar la colaboración, la reutilización de recursos y la soberanía digital, el proyecto adopta un modelo de licenciamiento diferenciado:

- **Código fuente:** Apache License 2.0 (Apache-2.0).
- **Contenidos educativos propios, documentación y materiales metodológicos:** Creative Commons Reconocimiento 4.0 Internacional (CC BY 4.0), salvo indicación expresa en contrario.
- **Recursos de terceros:** sujetos a sus respectivas licencias y condiciones de utilización.
- **Identidad visual institucional:** los escudos, logotipos, marcas y demás elementos identificativos de la Universidad de León quedan excluidos de las licencias anteriores y su utilización está sujeta a la normativa y las autorizaciones correspondientes.

La reutilización del proyecto no implica respaldo, reconocimiento institucional ni vinculación oficial con la Universidad de León.

Se fomenta especialmente la reutilización y adaptación de esta iniciativa por parte de otras universidades, centros educativos, organismos públicos y entidades interesadas en promover el conocimiento y el uso responsable de la inteligencia artificial.

La decisión se documenta en `docs/decisions/ADR-0004-licencias-propuestas.md`. Consulta también `docs/decisions/` y `PROJECT_PLAN.md`. El texto de la licencia de código está en `LICENSE` y el aviso de licencia de contenidos en `LICENSE-CONTENT.md`.

## Contribuciones

Consulta `CONTRIBUTING.md` y `AGENTS.md`. No se aceptarán contribuciones con datos personales, información confidencial, secretos o contenidos no autorizados.

## Auditoría y estado

- `PROJECT_PLAN.md`: arquitectura y plan de ejecución.
- `docs/PROJECT_STATUS.md`: estado del proyecto.
- `docs/REQUIREMENTS_TRACEABILITY.md`: trazabilidad requisito→fase→evidencia.
- `docs/audits/GITHUB_PAGES_INITIAL_AUDIT.md`: auditoría inicial de publicación.
- `docs/audits/GITHUB_PAGES_FINAL_AUDIT.md`: auditoría final de publicación.
- `docs/audits/github-pages-2026-12-17/`: checkpoints, decisiones, evidencias y gates.
- `docs/decisions/`: decisiones arquitectónicas (ADR).
- `docs/deployment/PUBLICATION_CHECKLIST.md`: checklist de publicación y acciones humanas.
