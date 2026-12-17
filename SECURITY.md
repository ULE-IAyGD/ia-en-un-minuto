# Seguridad

## Comunicación de vulnerabilidades

Cuando el repositorio esté disponible en GitHub, utiliza el canal privado de seguridad del repositorio (Security Advisories) para comunicar vulnerabilidades. No publiques detalles explotables en issues públicos.

No solicites ni compartas tokens, credenciales, datos personales o información confidencial en el repositorio.

## Alcance

- Plataforma estática Astro desplegada en GitHub Pages.
- Contenidos en Markdown/YAML validados con Zod.
- Proveedores audiovisuales autorizados: YouTube y HTML5.
- Sin backend, base de datos, autenticación ni analítica externa.

## Estado de publicación

- El repositorio remoto, GitHub Pages y el despliegue real no están activos.
- CI, CodeQL, dependency review y Dependabot están configurados, pero no se han ejecutado en GitHub.
- El escaneo estático no detectó secretos, `.env`, claves ni certificados.
- Las revisiones manuales de seguridad y privacidad siguen pendientes.

## Medidas previstas

- Validación de contenidos, referencias, URLs e identificadores.
- Prevención de XSS: sin `set:html` con datos no confiables; rechazo o sanitización de HTML/JavaScript en Markdown.
- Lockfile, Dependabot, `npm audit`, SBOM y revisión de dependencias.
- GitHub Actions con permisos mínimos y acciones oficiales pinneadas a SHA.
- Sin secretos ni credenciales en el repositorio.

## Dependencias de compilación

El sitio publicado es estático y no tiene dependencias npm en runtime. Las dependencias de `package.json` son de compilación y pruebas. `npm audit --audit-level=high` no bloquea el CI; las vulnerabilidades moderadas conocidas se documentan en `docs/security/README.md` y se revisan con Dependabot. No se aplica `npm audit fix --force` por el riesgo de cambios mayores incompatibles.

## Limitaciones

- GitHub Pages no permite cabeceras HTTP personalizadas; la CSP, si se aplica, será mediante `<meta>` y con limitaciones.
- GitHub Pages no permite configurar HSTS ni otras cabeceras de seguridad desde el repositorio.
- El sitio no dispone de autenticación ni control de acceso a nivel de sitio.
- Las comprobaciones automatizadas no sustituyen una revisión de seguridad manual.
- Las medidas de privacidad no garantizan por sí mismas el cumplimiento del RGPD.

## Versiones

El proyecto está en preparación. No se ha declarado una política de versiones soportadas hasta la publicación autorizada.
