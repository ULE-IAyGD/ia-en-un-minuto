# IA en la ULE en un minuto

## 1. Contexto institucional

Desarrollar una plataforma web abierta de microformación en inteligencia artificial promovida por el Área de Inteligencia Artificial y Gobierno del Dato de la Universidad de León.

La iniciativa se denominará:

**IA en la ULE en un minuto**

Su identidad visual abreviada será:

**IA en un minuto**

Subtítulo:

**Microformación en inteligencia artificial**

La plataforma formará parte del ecosistema de recursos abiertos que está desarrollando el Área de Inteligencia Artificial y Gobierno del Dato de la Universidad de León.

Referencias institucionales:

- Organización de GitHub: https://github.com/ULE-IAyGD
- Web institucional: https://ia.unileon.es/
- Institución: Universidad de León.
- Unidad responsable: Área de Inteligencia Artificial y Gobierno del Dato.

## 2. Identificación del proyecto

Utilizar los siguientes valores:

```yaml
project:
  name: IA en la ULE en un minuto
  short_name: IA en un minuto
  repository: ia-en-un-minuto
  organization: ULE-IAyGD
  repository_url: https://github.com/ULE-IAyGD/ia-en-un-minuto
  website_url: https://ule-iaygd.github.io/ia-en-un-minuto/
  institutional_url: https://ia.unileon.es/
  language: es
  visibility: public
```

Centralizar esta información en un fichero de configuración para evitar duplicidades.

Las URLs del repositorio y de la web son las previstas para el proyecto. Comprobar su disponibilidad antes de realizar operaciones remotas.

## 3. Objetivo

Diseñar, implementar, documentar y validar una plataforma pública de microformación que permita difundir vídeos educativos de aproximadamente un minuto sobre inteligencia artificial.

Cada vídeo deberá centrarse preferentemente en:

- Una única idea.
- Un único concepto.
- Una recomendación concreta.
- Una buena práctica.
- Un riesgo.
- Una reflexión.
- Una herramienta o procedimiento específico.

La plataforma no debe concebirse únicamente como una galería audiovisual, sino como un recurso educativo abierto, estructurado, reutilizable y mantenible.

## 4. Principios del proyecto

El desarrollo deberá estar alineado con los siguientes principios:

- IA para las personas.
- Conocimiento abierto.
- Soberanía digital.
- Independencia tecnológica.
- Privacidad desde el diseño.
- Seguridad desde el diseño.
- Accesibilidad.
- Transparencia.
- Reutilización.
- Supervisión humana.
- Pensamiento crítico.
- Responsabilidad institucional.
- Simplicidad y sostenibilidad tecnológica.

Evitar dependencias innecesarias de servicios comerciales.

## 5. Arquitectura tecnológica

Utilizar preferentemente:

- Astro.
- TypeScript.
- HTML5.
- CSS moderno.
- JavaScript cuando sea necesario.
- JSON o YAML para los contenidos.
- GitHub Actions.
- GitHub Pages.
- Vitest.
- Playwright.
- axe-core.
- ESLint.
- Prettier.

La plataforma deberá funcionar como una web completamente estática.

No utilizar:

- Bases de datos externas.
- Backend obligatorio.
- Servicios de autenticación.
- Plataformas comerciales de analítica.
- API de YouTube como dependencia obligatoria.
- CDN externos para fuentes o iconos.
- Servicios externos innecesarios.

Consultar la documentación oficial antes de seleccionar las versiones y dependencias.

## 6. Identidad visual

Diseñar una identidad institucional, moderna, sobria y coherente con la Universidad de León.

La plataforma deberá utilizar los recursos gráficos proporcionados por el responsable del proyecto.

Se facilitará un logotipo del Área de Inteligencia Artificial y Gobierno del Dato basado en una propuesta de adaptación del blasón universitario con un león digital.

No modificar, reinterpretar ni generar nuevas versiones del logotipo sin autorización.

Contemplar recursos en:

```text
public/images/branding/
├── logo-iaygd.svg
├── logo-iaygd.png
├── logo-iaygd-dark.svg
├── logo-iaygd-icon.svg
├── logo-ule.svg
└── favicon.svg
```

Estos nombres representan recursos previstos. No crear logotipos institucionales ficticios si todavía no se han proporcionado los originales.

La utilización de cualquier adaptación del blasón institucional estará condicionada a su validación por la Universidad.

Si se proporcionan recursos en formato EPS, conservar los originales y generar versiones adecuadas para la web mediante un procedimiento documentado.

Utilizar variables CSS centralizadas para definir:

- Colores.
- Tipografías.
- Espaciados.
- Bordes.
- Tamaños.
- Contrastes.
- Identidad visual.

El diseño deberá poder reutilizarse posteriormente en otros proyectos de la organización ULE-IAyGD.

## 7. Página principal

La página principal deberá presentar claramente la iniciativa.

Incluir:

- Cabecera institucional.
- Nombre de la iniciativa.
- Descripción breve.
- Buscador.
- Vídeos destacados.
- Últimas incorporaciones.
- Acceso por colectivos.
- Acceso por temáticas.
- Enlace al catálogo completo.
- Enlace a las guías institucionales.
- Enlace al repositorio público.
- Enlace a la organización ULE-IAyGD.
- Pie de página institucional.

Utilizar inicialmente el siguiente texto de presentación, susceptible de revisión editorial:

> IA en la ULE en un minuto es una iniciativa del Área de Inteligencia Artificial y Gobierno del Dato de la Universidad de León orientada a acercar la inteligencia artificial a la comunidad universitaria mediante pequeñas píldoras formativas. Cada vídeo aborda una idea, concepto, recomendación o buena práctica, favoreciendo un uso crítico, responsable, seguro y autónomo de estas tecnologías.

## 8. Colectivos destinatarios

Definir inicialmente los siguientes colectivos:

- Docentes.
- Investigadores.
- Estudiantes.
- Personal técnico, de gestión y de administración y servicios.
- Comunidad universitaria.

Un mismo vídeo podrá estar dirigido a varios colectivos.

Cada colectivo deberá disponer de una página específica.

## 9. Categorías temáticas

Definir inicialmente:

### Fundamentos

- Inteligencia artificial.
- Inteligencia artificial generativa.
- Modelos de lenguaje.
- Capacidades y limitaciones.

### Uso de la inteligencia artificial

- Ingeniería de prompts.
- Herramientas.
- Productividad.
- Automatización.
- Pensamiento crítico.
- Verificación de información.

### Inteligencia artificial en la Universidad

- Docencia.
- Investigación.
- Aprendizaje.
- Gestión universitaria.
- Evaluación.
- Integridad académica.

### Seguridad y gobernanza

- Seguridad.
- Privacidad.
- Protección de datos.
- Ética.
- Regulación.
- Reglamento Europeo de Inteligencia Artificial.
- Transparencia.
- Supervisión humana.
- Gobierno del dato.

### Soberanía digital

- IA soberana.
- Modelos locales.
- Modelos de pesos abiertos.
- Infraestructuras propias.
- Independencia tecnológica.

### Inteligencia artificial agéntica

- Agentes de inteligencia artificial.
- Sistemas multiagente.
- Herramientas y permisos.
- Automatización mediante agentes.
- Riesgos de la autonomía.
- Supervisión humana.
- Seguridad de agentes.

Permitir modificar y ampliar las categorías sin modificar los componentes de la aplicación.

## 10. Catálogo audiovisual

Cada vídeo deberá disponer de una tarjeta con:

- Miniatura.
- Título.
- Descripción breve.
- Duración.
- Colectivos.
- Categorías.
- Etiquetas.
- Nivel.
- Fecha de publicación.

Cada vídeo tendrá una página individual con URL permanente.

La página individual deberá incluir:

- Reproductor.
- Título.
- Descripción.
- Objetivo de aprendizaje.
- Idea principal.
- Transcripción.
- Referencias.
- Material complementario.
- Enlaces a guías institucionales.
- Vídeos relacionados.
- Fecha de publicación.
- Fecha de última revisión.
- Información sobre la elaboración mediante IA, cuando corresponda.

Incluir botones para compartir el enlace y acceder directamente al vídeo en su proveedor original.

## 11. Buscador y filtros

Implementar un buscador local que permita buscar sobre:

- Títulos.
- Descripciones.
- Objetivos de aprendizaje.
- Categorías.
- Etiquetas.
- Colectivos.
- Transcripciones.

Permitir combinar filtros por:

- Colectivo.
- Categoría.
- Nivel.
- Duración.
- Idioma.

Permitir ordenar por fecha, título y duración.

Conservar, cuando sea posible, el estado de búsqueda y filtrado mediante parámetros de la URL.

## 12. Gestión editorial de contenidos

Separar los contenidos de la implementación de la plataforma.

En lugar de utilizar un único fichero JSON de gran tamaño, valorar preferentemente un fichero Markdown por vídeo con metadatos YAML.

Ejemplo:

```markdown
---
id: ia-privacidad-001
slug: que-datos-no-debemos-compartir
title: ¿Qué datos no debemos compartir con una IA?
description: Recomendaciones básicas para proteger los datos personales.
provider: youtube
videoId: null
durationSeconds: 60
audiences:
  - docentes
  - investigadores
  - estudiantes
categories:
  - privacidad
  - proteccion-de-datos
tags:
  - RGPD
  - datos-personales
level: basic
language: es
publicationDate: null
lastReviewDate: null
featured: false
status: draft
thumbnail: null
aiAssisted: true
---

## Objetivo de aprendizaje

Identificar información que no debe compartirse con servicios externos de inteligencia artificial.

## Idea principal

No introducir información personal o confidencial en servicios no autorizados.

## Transcripción

Pendiente.

## Referencias

Pendiente.

## Recursos complementarios

Pendiente.
```

Utilizar las capacidades de gestión y validación de contenidos de Astro cuando resulten adecuadas.

Cada vídeo deberá tener un estado:

- `draft`
- `published`
- `archived`

Los borradores no deberán incluirse en la web pública.

Tener en cuenta que el repositorio será público: excluir un borrador de la web no implica que su contenido sea privado si se encuentra versionado en GitHub.

No almacenar información confidencial, datos personales ni contenidos pendientes de autorización en el repositorio público.

## 13. Integración con el proceso de generación de vídeos

Los vídeos podrán elaborarse mediante herramientas como NotebookLM u otras aplicaciones de inteligencia artificial.

Contemplar un proceso editorial que permita conservar:

- Identificador del vídeo.
- Fuentes utilizadas.
- Documento de contenido.
- Guion.
- Prompt de generación.
- Transcripción.
- Miniatura.
- Referencias.
- Metadatos de publicación.
- Registro de revisión humana.

Separar los materiales de producción de los contenidos publicados.

Proponer una estructura equivalente a:

```text
editorial/
├── templates/
├── sources/
├── scripts/
├── prompts/
├── reviews/
└── README.md
```

Solo deberán incorporarse al repositorio público los materiales cuya publicación esté autorizada.

No almacenar vídeos originales de gran tamaño en GitHub.

## 14. Proveedores audiovisuales

Implementar una abstracción que permita utilizar diferentes proveedores.

Contemplar:

- YouTube.
- PeerTube.
- Vídeo HTML5.
- Infraestructura audiovisual institucional.

Implementar inicialmente:

- YouTube.
- Vídeo HTML5.

Crear un componente común `VideoPlayer`.

La sustitución del proveedor audiovisual no deberá requerir reconstruir la plataforma.

## 15. Privacidad

Aplicar privacidad desde el diseño y por defecto.

En particular:

- No cargar reproductores externos automáticamente.
- No establecer conexiones con YouTube durante la carga inicial.
- Utilizar miniaturas locales.
- Utilizar fuentes e iconos locales.
- No incorporar analítica externa.
- No utilizar cookies innecesarias.
- No reproducir vídeos automáticamente.
- Informar antes de establecer conexiones con terceros.
- Cargar el reproductor únicamente después de una acción afirmativa.
- Utilizar el modo de privacidad mejorada de YouTube cuando proceda.
- Proporcionar una alternativa mediante transcripción y enlace externo.

Mostrar inicialmente un aviso:

> Este vídeo está alojado en un servicio externo. Al reproducirlo, se establecerá una conexión con dicho servicio, sujeto a sus propias condiciones y políticas de privacidad.

No afirmar que estas medidas garantizan por sí mismas el cumplimiento del RGPD.

Documentar las limitaciones de GitHub Pages y de los proveedores audiovisuales.

## 16. Accesibilidad

Tomar como referencia WCAG 2.2 AA y los requisitos de accesibilidad aplicables al sector público.

Incluir:

- Navegación mediante teclado.
- Contraste adecuado.
- Indicadores de foco.
- HTML semántico.
- Textos alternativos.
- Transcripciones.
- Subtítulos.
- Diseño adaptable.
- Compatibilidad con lectores de pantalla.
- Preferencias de movimiento reducido.

Incorporar pruebas automatizadas y documentar las comprobaciones manuales pendientes.

## 17. Seguridad y cadena de suministro

Aplicar buenas prácticas de desarrollo seguro.

Incluir:

- Validación de contenidos.
- Prevención de XSS.
- Validación de URLs.
- Lista de proveedores autorizados.
- Gestión segura de dependencias.
- Lockfiles.
- Dependabot.
- Análisis de composición del software.
- Generación de SBOM.
- Permisos mínimos en GitHub Actions.
- Ausencia de secretos y credenciales.
- Revisión de dependencias y acciones de terceros.

No utilizar GitHub Actions de terceros sin justificar su necesidad.

## 18. Estructura del repositorio

Proponer una estructura equivalente a:

```text
ia-en-un-minuto/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml
│   │   ├── deploy.yml
│   │   └── security.yml
│   ├── ISSUE_TEMPLATE/
│   ├── pull_request_template.md
│   └── dependabot.yml
├── public/
│   ├── images/
│   │   ├── branding/
│   │   └── videos/
│   ├── icons/
│   └── fonts/
├── src/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── content/
│   │   └── videos/
│   ├── config/
│   ├── providers/
│   ├── schemas/
│   ├── utils/
│   └── styles/
├── editorial/
│   ├── templates/
│   ├── sources/
│   ├── scripts/
│   ├── prompts/
│   └── reviews/
├── scripts/
├── tests/
├── docs/
│   ├── architecture/
│   ├── editorial/
│   ├── deployment/
│   ├── privacy/
│   ├── security/
│   ├── accessibility/
│   ├── decisions/
│   └── audits/
├── AGENTS.md
├── PROJECT_PLAN.md
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
├── CHANGELOG.md
├── astro.config.mjs
├── package.json
└── package-lock.json
```

Justificar cualquier modificación significativa de esta estructura.

## 19. Integración con la organización ULE-IAyGD

El proyecto deberá estar preparado para convivir con otros repositorios públicos de la organización.

Comprobar si la organización dispone de un repositorio `.github` con:

- Identidad visual.
- Plantillas.
- Políticas de contribución.
- Políticas de seguridad.
- Documentación común.
- Licencias.
- Flujos de trabajo reutilizables.

Si existen recursos comunes, analizar su reutilización.

No modificar otros repositorios de la organización sin autorización expresa.

Preparar el README para que incluya:

- Identidad institucional.
- Descripción del proyecto.
- Enlace a la web publicada.
- Enlace a la organización.
- Enlace a la web institucional.
- Estado de integración continua.
- Estado del despliegue.
- Instrucciones de instalación.
- Instrucciones editoriales.
- Información sobre contribuciones.
- Información sobre licencias.

## 20. Configuración de GitHub

Preparar la siguiente configuración del repositorio:

```yaml
name: ia-en-un-minuto
visibility: public
description: >
  Plataforma abierta de microformación en inteligencia
  artificial de la Universidad de León.
homepage: https://ule-iaygd.github.io/ia-en-un-minuto/
topics:
  - inteligencia-artificial
  - artificial-intelligence
  - microlearning
  - open-education
  - ai-literacy
  - universidad-de-leon
  - soberania-digital
  - ai-governance
  - github-pages
  - astro
```

Preparar la publicación mediante GitHub Pages.

Configurar correctamente la ruta base:

```javascript
site: 'https://ule-iaygd.github.io',
base: '/ia-en-un-minuto/'
```

Contemplar la posibilidad de utilizar un dominio institucional personalizado en el futuro.

No asumir que se dispone de permisos para crear repositorios dentro de la organización.

Antes de realizar operaciones remotas:

- Comprobar la autenticación.
- Comprobar los permisos.
- Comprobar si existe el repositorio.
- Mostrar las operaciones previstas.
- Solicitar autorización expresa.

No solicitar ni almacenar tokens de acceso en archivos del proyecto.

## 21. Integración y despliegue continuo

Configurar GitHub Actions para ejecutar:

- Instalación reproducible.
- Validación de contenidos.
- Comprobación de tipos.
- Análisis estático.
- Pruebas unitarias.
- Pruebas funcionales.
- Pruebas de accesibilidad.
- Análisis de dependencias.
- Generación de SBOM.
- Compilación.
- Despliegue en GitHub Pages.

El despliegue deberá realizarse únicamente después de superar las comprobaciones obligatorias.

## 22. Licencias y conocimiento abierto

Diferenciar entre:

- Código fuente.
- Documentación técnica.
- Materiales educativos.
- Guiones.
- Prompts.
- Transcripciones.
- Recursos gráficos.
- Vídeos.
- Identidad institucional.

Analizar como posibles opciones:

- MIT o Apache-2.0 para el código.
- Creative Commons BY 4.0 para materiales educativos.
- Creative Commons BY-SA 4.0 cuando se quiera favorecer la continuidad de los recursos abiertos.

La selección definitiva de licencias requerirá autorización institucional.

No aplicar automáticamente una licencia abierta a logotipos, marcas, recursos de terceros o materiales cuya titularidad no esté acreditada.

Documentar estas decisiones en `docs/decisions/`.

## 23. Documentación

Generar documentación en español.

Diferenciar:

### Documentación técnica

- Arquitectura.
- Instalación.
- Desarrollo.
- Validación.
- Pruebas.
- Seguridad.
- Privacidad.
- Accesibilidad.
- Despliegue.
- Mantenimiento.

### Documentación editorial

- Cómo crear un nuevo vídeo.
- Cómo registrar sus fuentes.
- Cómo incorporar un guion.
- Cómo añadir una transcripción.
- Cómo generar los metadatos.
- Cómo revisar un contenido.
- Cómo publicar un vídeo.
- Cómo actualizarlo.
- Cómo archivarlo.

Crear una guía rápida que permita incorporar nuevos vídeos sin conocimientos avanzados de programación.

## 24. Contenidos iniciales

Generar al menos 30 propuestas editoriales de vídeos distribuidas entre los colectivos y categorías definidos.

Incluir especialmente contenidos sobre:

- Uso responsable de la IA.
- Docencia.
- Investigación.
- Estudiantes.
- Privacidad.
- Seguridad.
- Protección de datos.
- Pensamiento crítico.
- IA soberana.
- Modelos locales.
- Modelos de pesos abiertos.
- IA agéntica.
- Supervisión humana.

No inventar vídeos publicados, identificadores de YouTube, fechas, referencias bibliográficas ni enlaces.

Los contenidos iniciales deberán estar en estado `draft`.

Crear un modo de demostración local para validar la interfaz sin publicar contenidos ficticios.

## 25. Auditoría del proceso de desarrollo mediante IA

Utilizar la skill transversal `ai-process-audit`, si está disponible.

Utilizar el agente `process-auditor`, si está disponible.

Si estos recursos no existen, implementar un procedimiento equivalente.

Al finalizar cada fase, generar una auditoría en:

```text
docs/audits/
```

Cada auditoría deberá recoger:

- Objetivos.
- Aproximación adoptada.
- Alternativas consideradas.
- Decisiones técnicas.
- Justificación de decisiones.
- Fuentes consultadas.
- Supuestos.
- Archivos creados y modificados.
- Pruebas ejecutadas.
- Evidencias verificables.
- Problemas encontrados.
- Correcciones realizadas.
- Riesgos pendientes.
- Limitaciones.
- Intervenciones humanas necesarias.

Registrar decisiones arquitectónicas mediante ADR.

No inventar resultados ni evidencias.

Documentar las decisiones observables del proceso, sin solicitar razonamientos internos privados del modelo.

## 26. Fases de desarrollo

### Fase 0 — Análisis y planificación

Analizar requisitos, documentación oficial, arquitectura, riesgos, integración institucional y criterios de aceptación.

### Fase 1 — Infraestructura

Inicializar Astro, configurar dependencias, establecer estructura y herramientas de calidad.

### Fase 2 — Identidad visual

Implementar componentes institucionales, navegación, estilos y recursos gráficos autorizados.

### Fase 3 — Catálogo

Implementar contenidos, tarjetas, categorías, colectivos, búsqueda y filtros.

### Fase 4 — Reproducción audiovisual

Implementar proveedores, reproductores y mecanismos de privacidad.

### Fase 5 — Gestión editorial

Implementar validación, plantillas, procedimientos editoriales y contenidos de ejemplo.

### Fase 6 — Calidad y seguridad

Implementar pruebas, análisis de seguridad, accesibilidad y revisión de privacidad.

### Fase 7 — Integración con GitHub

Configurar workflows, despliegue, documentación y preparación del repositorio remoto.

### Fase 8 — Auditoría final

Verificar requisitos, ejecutar pruebas, revisar documentación y elaborar un informe de preparación para publicación.

## 27. Criterios de aceptación

El proyecto deberá:

- Compilar correctamente.
- Funcionar localmente.
- Ser compatible con GitHub Pages.
- Utilizar correctamente las rutas de la organización.
- Permitir incorporar vídeos sin modificar componentes.
- Disponer de búsqueda y filtros.
- Proporcionar URLs permanentes.
- Excluir borradores de la web pública.
- Evitar conexiones audiovisuales externas prematuras.
- No contener credenciales.
- Disponer de documentación técnica y editorial.
- Disponer de pruebas automatizadas.
- Documentar sus limitaciones.
- Permitir cambiar de proveedor audiovisual.
- Poder mantenerse por otras personas.
- Estar preparado para su integración en el ecosistema público ULE-IAyGD.

## 28. Instrucciones iniciales

Comienza exclusivamente por la Fase 0.

Realiza las siguientes acciones:

1. Inspecciona el directorio de trabajo.
2. Comprueba si existe un repositorio Git.
3. Consulta la documentación oficial.
4. Inspecciona la configuración pública de la organización ULE-IAyGD.
5. Comprueba si existe el repositorio previsto.
6. Analiza los requisitos.
7. Propón la arquitectura definitiva.
8. Identifica decisiones pendientes.
9. Genera `PROJECT_PLAN.md`.
10. Genera `AGENTS.md`.
11. Genera `docs/REQUIREMENTS_TRACEABILITY.md`.
12. Genera `docs/PROJECT_STATUS.md`.
13. Genera el primer informe de auditoría.
14. Presenta un resumen de resultados.

No comiences la implementación hasta recibir autorización.

No crees el repositorio remoto, no publiques contenidos y no realices operaciones de escritura sobre la organización sin autorización expresa.

Prioriza una solución funcional, sencilla, abierta, mantenible y verificable.
