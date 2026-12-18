# Contribuciones

Gracias por contribuir a `ia-en-un-minuto`.

## Antes de empezar

- Lee `PROMPT.md`, `AGENTS.md`, `PROJECT_PLAN.md` y `docs/PROJECT_STATUS.md`.
- No publiques datos personales, información confidencial, secretos ni materiales no autorizados.
- El repositorio será público: un borrador versionado sigue siendo visible aunque no aparezca en la web.
- No realices commits, pushes, cambios de visibilidad ni operaciones remotas sin autorización expresa.
- No modifiques otros repositorios de la organización `ULE-IAyGD` sin autorización.

## Flujo de trabajo

1. Crea una rama descriptiva.
2. Realiza cambios pequeños y verificables.
3. Ejecuta las comprobaciones disponibles.
4. Actualiza la documentación, la trazabilidad y el estado del proyecto si procede.
5. Abre una pull request con el contexto y las pruebas realizadas.

## Contenidos

- Un fichero Markdown por vídeo en `src/content/videos/`.
- Los contenidos nuevos deben estar en estado `draft` hasta su revisión humana.
- No inventes vídeos publicados, identificadores de YouTube, fechas, referencias ni enlaces.
- No almacenes vídeos originales de gran tamaño en GitHub.
- Separa los materiales de producción en `editorial/`.
- Revisa la clasificación público/pendiente/privado de `editorial/README.md` antes de incorporar materiales.

## Comprobaciones

```bash
npm ci
npm audit --audit-level=high
npm run format:check
npm run lint
npm run check
npm run validate:content
npm test
npm run build
npm run check:dist
npm run check:links
npm run test:e2e
npm run sbom
```

`npm run build` ejecuta `postbuild`, que retira de `dist/` las miniaturas usadas solo por borradores. `npm run check:dist` comprueba slugs y miniaturas; `npm run check:links` comprueba enlaces, assets, `base` y recursos externos.

## Publicación

La publicación se realiza únicamente mediante `.github/workflows/deploy.yml`, que invoca el CI como gate obligatorio y despliega el artefacto estático en GitHub Pages. Requiere:

- Autorización expresa para crear el repositorio y habilitar Pages.
- Pages con origen **GitHub Actions**.
- Protección de la rama `main` y configuración del entorno `github-pages`.
- Superación de todas las comprobaciones obligatorias.
- Revisión de `docs/deployment/PUBLICATION_CHECKLIST.md`.

No se usan credenciales personales ni tokens almacenados en el repositorio. No se publican borradores, miniaturas de borradores ni materiales pendientes de autorización.

## Privacidad, seguridad y accesibilidad

- No introduzcas analítica externa, cookies no esenciales ni CDN para fuentes o iconos.
- No cargues reproductores externos durante la carga inicial.
- Valida URLs e identificadores; no uses HTML o JavaScript no permitido en Markdown.
- Mantén HTML semántico, navegación por teclado, foco visible, contraste y textos alternativos.
- Documenta las comprobaciones manuales de accesibilidad pendientes.

## Licencias

El proyecto adopta un modelo de licenciamiento diferenciado:

- **Código fuente:** Apache License 2.0 (Apache-2.0).
- **Contenidos educativos propios, documentación y materiales metodológicos:** Creative Commons Reconocimiento 4.0 Internacional (CC BY 4.0), salvo indicación expresa en contrario.
- **Recursos de terceros:** sujetos a sus respectivas licencias y condiciones de utilización.
- **Identidad visual institucional:** los escudos, logotipos, marcas y demás elementos identificativos de la Universidad de León quedan excluidos de las licencias anteriores y su utilización está sujeta a la normativa y las autorizaciones correspondientes.

Al contribuir, aceptas que tu aportación se incorpore bajo la licencia que corresponda según el tipo de material. No apliques licencias abiertas a logotipos, marcas, recursos de terceros o materiales sin titularidad acreditada. La decisión está documentada en `docs/decisions/ADR-0004-licencias-propuestas.md`. El texto de la licencia de código está en `LICENSE` y el aviso de licencia de contenidos en `LICENSE-CONTENT.md`.
