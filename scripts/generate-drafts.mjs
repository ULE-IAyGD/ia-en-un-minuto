import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const videos = [
  {
    slug: 'que-es-la-inteligencia-artificial',
    title: '¿Qué es la inteligencia artificial?',
    description:
      'Una introducción sencilla al concepto de inteligencia artificial y a sus usos cotidianos.',
    audiences: ['comunidad-universitaria', 'estudiantes'],
    categories: ['inteligencia-artificial'],
    tags: ['fundamentos', 'IA'],
    level: 'basic',
  },
  {
    slug: 'que-es-la-ia-generativa',
    title: '¿Qué es la IA generativa?',
    description: 'Qué significa que un sistema de IA genere texto, imágenes u otros contenidos.',
    audiences: ['estudiantes', 'comunidad-universitaria'],
    categories: ['ia-generativa'],
    tags: ['IA generativa', 'contenidos'],
    level: 'basic',
  },
  {
    slug: 'como-funcionan-los-modelos-de-lenguaje',
    title: '¿Cómo funcionan los modelos de lenguaje?',
    description: 'Una aproximación divulgativa a los modelos de lenguaje y a sus implicaciones.',
    audiences: ['investigadores', 'docentes'],
    categories: ['modelos-de-lenguaje'],
    tags: ['modelos de lenguaje', 'LLM'],
    level: 'intermediate',
  },
  {
    slug: 'capacidades-y-limites-de-la-ia',
    title: 'Capacidades y límites de la IA',
    description:
      'Qué puede hacer la IA, qué no puede garantizar y por qué conviene mantener criterio.',
    audiences: ['docentes', 'comunidad-universitaria'],
    categories: ['capacidades-limitaciones', 'pensamiento-critico'],
    tags: ['límites', 'pensamiento crítico'],
    level: 'basic',
  },
  {
    slug: 'escribir-mejores-prompts',
    title: 'Cómo escribir mejores prompts',
    description:
      'Recomendaciones básicas para formular instrucciones claras a una herramienta de IA.',
    audiences: ['docentes', 'estudiantes'],
    categories: ['ingenieria-de-prompts'],
    tags: ['prompts', 'instrucciones'],
    level: 'basic',
  },
  {
    slug: 'herramientas-de-ia-para-el-dia-a-dia',
    title: 'Herramientas de IA para el día a día',
    description: 'Criterios para elegir herramientas de IA y utilizarlas con prudencia.',
    audiences: ['ptgas', 'comunidad-universitaria'],
    categories: ['herramientas'],
    tags: ['herramientas', 'uso responsable'],
    level: 'basic',
  },
  {
    slug: 'productividad-con-ia-sin-perder-control',
    title: 'Productividad con IA sin perder el control',
    description: 'Cómo apoyarse en la IA para tareas cotidianas manteniendo la supervisión humana.',
    audiences: ['ptgas'],
    categories: ['productividad', 'supervision-humana'],
    tags: ['productividad', 'supervisión'],
    level: 'basic',
  },
  {
    slug: 'automatizar-tareas-repetitivas-con-ia',
    title: 'Automatizar tareas repetitivas con IA',
    description: 'Qué tareas se pueden automatizar y qué controles conviene mantener.',
    audiences: ['ptgas'],
    categories: ['automatizacion'],
    tags: ['automatización', 'procesos'],
    level: 'intermediate',
  },
  {
    slug: 'pensamiento-critico-ante-la-ia',
    title: 'Pensamiento crítico ante la IA',
    description:
      'Cómo evaluar respuestas, sesgos y límites de las herramientas de inteligencia artificial.',
    audiences: ['estudiantes'],
    categories: ['pensamiento-critico'],
    tags: ['pensamiento crítico', 'sesgos'],
    level: 'basic',
  },
  {
    slug: 'verificar-informacion-generada-por-ia',
    title: 'Verificar información generada por IA',
    description: 'Pautas para comprobar datos, fuentes y afirmaciones producidas por IA.',
    audiences: ['estudiantes', 'investigadores'],
    categories: ['verificacion-informacion', 'pensamiento-critico'],
    tags: ['verificación', 'fuentes'],
    level: 'basic',
  },
  {
    slug: 'ia-en-la-docencia-primeras-reflexiones',
    title: 'IA en la docencia: primeras reflexiones',
    description: 'Ideas iniciales para incorporar la IA a la docencia con criterios pedagógicos.',
    audiences: ['docentes'],
    categories: ['docencia'],
    tags: ['docencia', 'enseñanza'],
    level: 'basic',
  },
  {
    slug: 'disenar-actividades-con-ia',
    title: 'Diseñar actividades con IA',
    description: 'Consideraciones para diseñar actividades de aprendizaje que integren la IA.',
    audiences: ['docentes'],
    categories: ['docencia', 'evaluacion'],
    tags: ['actividades', 'evaluación'],
    level: 'intermediate',
  },
  {
    slug: 'ia-en-la-investigacion-oportunidades-y-cautelas',
    title: 'IA en la investigación: oportunidades y cautelas',
    description: 'Posibilidades y precauciones del uso de la IA en el proceso investigador.',
    audiences: ['investigadores'],
    categories: ['investigacion'],
    tags: ['investigación', 'cautelas'],
    level: 'intermediate',
  },
  {
    slug: 'apoyo-al-aprendizaje-con-ia',
    title: 'Apoyo al aprendizaje con IA',
    description: 'Cómo utilizar la IA como apoyo al estudio sin sustituir el aprendizaje propio.',
    audiences: ['estudiantes'],
    categories: ['aprendizaje'],
    tags: ['aprendizaje', 'estudio'],
    level: 'basic',
  },
  {
    slug: 'ia-en-la-gestion-universitaria',
    title: 'IA en la gestión universitaria',
    description: 'Aplicaciones prudentes de la IA en tareas de gestión y administración.',
    audiences: ['ptgas'],
    categories: ['gestion-universitaria'],
    tags: ['gestión', 'administración'],
    level: 'basic',
  },
  {
    slug: 'evaluacion-y-ia-criterios-basicos',
    title: 'Evaluación y IA: criterios básicos',
    description: 'Criterios para revisar el uso de la IA en actividades evaluables.',
    audiences: ['docentes'],
    categories: ['evaluacion', 'integridad-academica'],
    tags: ['evaluación', 'integridad'],
    level: 'intermediate',
  },
  {
    slug: 'integridad-academica-y-ia',
    title: 'Integridad académica y IA',
    description: 'Qué significa usar la IA de forma honesta y transparente en la universidad.',
    audiences: ['estudiantes', 'docentes'],
    categories: ['integridad-academica'],
    tags: ['integridad', 'transparencia'],
    level: 'basic',
  },
  {
    slug: 'seguridad-basica-al-usar-ia',
    title: 'Seguridad básica al usar IA',
    description:
      'Riesgos habituales y medidas sencillas para utilizar servicios de IA con seguridad.',
    audiences: ['comunidad-universitaria'],
    categories: ['seguridad'],
    tags: ['seguridad', 'riesgos'],
    level: 'basic',
  },
  {
    slug: 'privacidad-que-datos-no-compartir',
    title: 'Privacidad: qué datos no compartir',
    description: 'Recomendaciones básicas para proteger la información personal al usar IA.',
    audiences: ['comunidad-universitaria', 'estudiantes'],
    categories: ['privacidad', 'proteccion-de-datos'],
    tags: ['privacidad', 'datos personales'],
    level: 'basic',
  },
  {
    slug: 'proteccion-de-datos-en-herramientas-de-ia',
    title: 'Protección de datos en herramientas de IA',
    description:
      'Aspectos que conviene revisar antes de introducir datos en una herramienta de IA.',
    audiences: ['ptgas'],
    categories: ['proteccion-de-datos', 'privacidad'],
    tags: ['protección de datos', 'RGPD'],
    level: 'intermediate',
  },
  {
    slug: 'etica-y-sesgos-en-ia',
    title: 'Ética y sesgos en IA',
    description: 'Cómo identificar sesgos y valorar las consecuencias éticas del uso de la IA.',
    audiences: ['investigadores', 'docentes'],
    categories: ['etica'],
    tags: ['ética', 'sesgos'],
    level: 'intermediate',
  },
  {
    slug: 'reglamento-europeo-de-ia-ideas-clave',
    title: 'Reglamento Europeo de IA: ideas clave',
    description: 'Una introducción a los aspectos principales de la regulación europea de IA.',
    audiences: ['comunidad-universitaria', 'ptgas'],
    categories: ['regulacion', 'reglamento-ia'],
    tags: ['regulación', 'Unión Europea'],
    level: 'basic',
  },
  {
    slug: 'transparencia-y-supervision-humana',
    title: 'Transparencia y supervisión humana',
    description: 'Por qué es importante informar sobre el uso de IA y mantener el control humano.',
    audiences: ['docentes', 'ptgas'],
    categories: ['transparencia', 'supervision-humana'],
    tags: ['transparencia', 'supervisión'],
    level: 'basic',
  },
  {
    slug: 'gobierno-del-dato-en-la-universidad',
    title: 'Gobierno del dato en la universidad',
    description: 'Calidad, procedencia y uso responsable de los datos en proyectos de IA.',
    audiences: ['ptgas', 'investigadores'],
    categories: ['gobierno-del-dato'],
    tags: ['datos', 'gobernanza'],
    level: 'intermediate',
  },
  {
    slug: 'que-es-la-ia-soberana',
    title: '¿Qué es la IA soberana?',
    description:
      'Qué significa que una institución pueda decidir sobre su infraestructura y modelos de IA.',
    audiences: ['investigadores', 'comunidad-universitaria'],
    categories: ['ia-soberana'],
    tags: ['soberanía digital', 'IA'],
    level: 'basic',
  },
  {
    slug: 'modelos-locales-primeras-nociones',
    title: 'Modelos locales: primeras nociones',
    description:
      'Ventajas y requisitos básicos de ejecutar modelos de IA en infraestructura propia.',
    audiences: ['investigadores'],
    categories: ['modelos-locales', 'infraestructuras-propias'],
    tags: ['modelos locales', 'infraestructura'],
    level: 'intermediate',
  },
  {
    slug: 'modelos-de-pesos-abiertos',
    title: 'Modelos de pesos abiertos',
    description: 'Qué son los modelos de pesos abiertos y qué implica utilizarlos.',
    audiences: ['investigadores'],
    categories: ['modelos-pesos-abiertos'],
    tags: ['pesos abiertos', 'modelos'],
    level: 'intermediate',
  },
  {
    slug: 'infraestructuras-propias-e-independencia-tecnologica',
    title: 'Infraestructuras propias e independencia tecnológica',
    description:
      'Relación entre infraestructura, autonomía institucional y dependencia de proveedores.',
    audiences: ['ptgas', 'investigadores'],
    categories: ['infraestructuras-propias', 'independencia-tecnologica'],
    tags: ['infraestructura', 'independencia'],
    level: 'intermediate',
  },
  {
    slug: 'agentes-de-ia-que-son-y-que-pueden-hacer',
    title: 'Agentes de IA: qué son y qué pueden hacer',
    description: 'Introducción a los agentes de IA, sus herramientas y sus límites.',
    audiences: ['investigadores', 'estudiantes'],
    categories: ['agentes-ia', 'herramientas-permisos'],
    tags: ['agentes', 'herramientas'],
    level: 'intermediate',
  },
  {
    slug: 'supervision-humana-de-agentes',
    title: 'Supervisión humana de agentes',
    description: 'Cómo mantener control y trazabilidad sobre las acciones de un agente de IA.',
    audiences: ['docentes', 'estudiantes'],
    categories: ['supervision-humana-agentes', 'riesgos-autonomia'],
    tags: ['supervisión', 'autonomía'],
    level: 'intermediate',
  },
];

const body = `## Objetivo de aprendizaje

Pendiente.

## Idea principal

Pendiente.

## Transcripción

Pendiente.

## Referencias

Pendiente.

## Recursos complementarios

Pendiente.
`;

const outputDirectory = path.join(process.cwd(), 'src', 'content', 'videos');
fs.mkdirSync(outputDirectory, { recursive: true });

let created = 0;
let skipped = 0;

for (const [index, video] of videos.entries()) {
  const target = path.join(outputDirectory, `${video.slug}.md`);

  if (fs.existsSync(target)) {
    const existing = matter(fs.readFileSync(target, 'utf8')).data;
    if (
      existing.videoId ||
      existing.videoUrl ||
      existing.thumbnail ||
      existing.status !== 'draft'
    ) {
      console.log(`Se omite ${video.slug}: ya contiene datos de vídeo o no es un borrador.`);
    } else {
      console.log(`Se omite ${video.slug}: el archivo ya existe.`);
    }
    skipped += 1;
    continue;
  }

  const data = {
    id: video.slug,
    slug: video.slug,
    title: video.title,
    description: video.description,
    provider: 'youtube',
    videoId: null,
    videoUrl: null,
    durationSeconds: 60,
    audiences: video.audiences,
    categories: video.categories,
    tags: video.tags,
    level: video.level,
    language: 'es',
    publicationDate: null,
    lastReviewDate: null,
    featured: index < 3,
    status: 'draft',
    thumbnail: null,
    aiAssisted: true,
    aiDisclosure:
      'Propuesta editorial generada con asistencia de IA y pendiente de revisión humana.',
    relatedVideos: [],
    guideIds: [],
  };

  const fileContents = matter.stringify(body, data);
  fs.writeFileSync(target, fileContents, 'utf8');
  created += 1;
}

console.log(
  `Generadas ${created} propuestas editoriales; ${skipped} archivos existentes omitidos.`,
);
