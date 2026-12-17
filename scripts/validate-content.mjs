import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const root = process.cwd();
const errors = [];
const warnings = [];

const allowedProviders = new Set(['youtube', 'html5']);
const allowedLevels = new Set(['basic', 'intermediate', 'advanced']);
const allowedLanguages = new Set(['es']);
const allowedStatuses = new Set(['draft', 'published', 'archived']);
const requiredSections = [
  '## Objetivo de aprendizaje',
  '## Idea principal',
  '## Transcripción',
  '## Referencias',
  '## Recursos complementarios',
];
const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const youtubeIdPattern = /^[A-Za-z0-9_-]{11}$/;
const forbiddenMarkup =
  /<\s*(script|iframe|object|embed|style|link|meta)\b|on[a-z]+\s*=|javascript:/i;

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isValidDate(value) {
  return value instanceof Date && !Number.isNaN(value.valueOf());
}

const audiences = readJson(path.join(root, 'src/content/audiences.json'));
const groups = readJson(path.join(root, 'src/content/category-groups.json'));
const categories = readJson(path.join(root, 'src/content/categories.json'));

const audienceIds = new Set(audiences.map((audience) => audience.id));
const groupIds = new Set(groups.map((group) => group.id));
const categoryIds = new Set(categories.map((category) => category.id));

for (const audience of audiences) {
  if (!idPattern.test(audience.id)) errors.push(`Colectivo con id no válido: ${audience.id}`);
}
for (const group of groups) {
  if (!idPattern.test(group.id)) errors.push(`Grupo con id no válido: ${group.id}`);
}
for (const category of categories) {
  if (!idPattern.test(category.id)) errors.push(`Categoría con id no válido: ${category.id}`);
  if (!groupIds.has(category.group)) {
    errors.push(`La categoría ${category.id} referencia un grupo inexistente: ${category.group}`);
  }
}

const videosDirectory = path.join(root, 'src/content/videos');
const videoFiles = fs
  .readdirSync(videosDirectory)
  .filter((file) => file.endsWith('.md'))
  .sort();

const seenIds = new Set();
const seenSlugs = new Set();
const videoIds = new Set();
const draftSlugs = [];

for (const file of videoFiles) {
  const filePath = path.join(videosDirectory, file);
  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);
  const label = file;

  if (fs.statSync(filePath).size > 1_000_000) {
    errors.push(`${label}: el fichero supera 1 MB.`);
  }

  if (!isNonEmptyString(data.id) || !idPattern.test(data.id)) {
    errors.push(`${label}: id ausente o no válido.`);
  } else if (seenIds.has(data.id)) {
    errors.push(`${label}: id duplicado (${data.id}).`);
  } else {
    seenIds.add(data.id);
    videoIds.add(data.id);
  }

  if (!isNonEmptyString(data.slug) || !idPattern.test(data.slug)) {
    errors.push(`${label}: slug ausente o no válido.`);
  } else if (seenSlugs.has(data.slug)) {
    errors.push(`${label}: slug duplicado (${data.slug}).`);
  } else {
    seenSlugs.add(data.slug);
  }

  if (!isNonEmptyString(data.title)) errors.push(`${label}: title ausente.`);
  if (!isNonEmptyString(data.description)) errors.push(`${label}: description ausente.`);
  if (!allowedProviders.has(data.provider)) errors.push(`${label}: proveedor no autorizado.`);
  if (!allowedLevels.has(data.level)) errors.push(`${label}: nivel no válido.`);
  if (!allowedLanguages.has(data.language)) errors.push(`${label}: idioma no válido.`);
  if (!allowedStatuses.has(data.status)) errors.push(`${label}: estado no válido.`);

  if (!Number.isInteger(data.durationSeconds) || data.durationSeconds <= 0) {
    errors.push(`${label}: durationSeconds debe ser un entero positivo.`);
  }

  if (!Array.isArray(data.audiences) || data.audiences.length === 0) {
    errors.push(`${label}: debe tener al menos un colectivo.`);
  } else {
    for (const audience of data.audiences) {
      if (!audienceIds.has(audience)) {
        errors.push(`${label}: colectivo inexistente (${audience}).`);
      }
    }
  }

  if (!Array.isArray(data.categories) || data.categories.length === 0) {
    errors.push(`${label}: debe tener al menos una categoría.`);
  } else {
    for (const category of data.categories) {
      if (!categoryIds.has(category)) {
        errors.push(`${label}: categoría inexistente (${category}).`);
      }
    }
  }

  if (!Array.isArray(data.tags)) errors.push(`${label}: tags debe ser un array.`);
  if (typeof data.featured !== 'boolean') errors.push(`${label}: featured debe ser booleano.`);
  if (typeof data.aiAssisted !== 'boolean') errors.push(`${label}: aiAssisted debe ser booleano.`);

  if (data.publicationDate !== null && !isValidDate(data.publicationDate)) {
    errors.push(`${label}: publicationDate no es una fecha válida o null.`);
  }
  if (data.lastReviewDate !== null && !isValidDate(data.lastReviewDate)) {
    errors.push(`${label}: lastReviewDate no es una fecha válida o null.`);
  }

  if (data.thumbnail !== null) {
    if (!isNonEmptyString(data.thumbnail) || data.thumbnail.startsWith('http')) {
      errors.push(`${label}: thumbnail debe ser una ruta local o null.`);
    } else {
      const thumbnailPath = path.join(root, 'public', data.thumbnail);
      if (!fs.existsSync(thumbnailPath)) {
        errors.push(`${label}: la miniatura local no existe (${data.thumbnail}).`);
      }
    }
  }

  if (data.provider === 'youtube' && data.videoId !== null) {
    if (!youtubeIdPattern.test(data.videoId)) {
      errors.push(`${label}: videoId de YouTube no válido.`);
    }
  }

  if (data.provider === 'html5' && data.videoUrl !== null) {
    if (!isNonEmptyString(data.videoUrl)) {
      errors.push(`${label}: videoUrl de HTML5 no válido.`);
    }
  }

  if (Array.isArray(data.relatedVideos)) {
    for (const related of data.relatedVideos) {
      if (!videoIds.has(related) && !seenSlugs.has(related)) {
        warnings.push(
          `${label}: relatedVideos referencia un vídeo aún no verificado (${related}).`,
        );
      }
    }
  }

  if (forbiddenMarkup.test(content) || forbiddenMarkup.test(JSON.stringify(data))) {
    errors.push(`${label}: contiene HTML o JavaScript no permitido.`);
  }

  for (const section of requiredSections) {
    if (!content.includes(section)) {
      errors.push(`${label}: falta la sección "${section}".`);
    }
  }

  if (data.status !== 'draft') {
    if (!isValidDate(data.publicationDate)) {
      errors.push(`${label}: publicationDate es obligatoria para ${data.status}.`);
    }
    if (!isValidDate(data.lastReviewDate)) {
      errors.push(`${label}: lastReviewDate es obligatoria para ${data.status}.`);
    }
    if (!data.thumbnail) {
      errors.push(`${label}: thumbnail es obligatoria para ${data.status}.`);
    }
    if (data.provider === 'youtube' && !data.videoId) {
      errors.push(`${label}: videoId es obligatorio para YouTube en ${data.status}.`);
    }
    if (data.provider === 'html5' && !data.videoUrl) {
      errors.push(`${label}: videoUrl es obligatorio para HTML5 en ${data.status}.`);
    }
    if (content.includes('Pendiente.')) {
      errors.push(`${label}: un contenido ${data.status} no puede contener secciones "Pendiente."`);
    }
  }

  if (data.status === 'draft') {
    draftSlugs.push(data.slug);
  }
}

if (videoFiles.length < 30) {
  errors.push(`Se esperaban al menos 30 propuestas editoriales; hay ${videoFiles.length}.`);
}

if (draftSlugs.length < 30) {
  errors.push(`Se esperaban al menos 30 borradores; hay ${draftSlugs.length}.`);
}

if (warnings.length > 0) {
  for (const warning of warnings) {
    console.warn(`Aviso: ${warning}`);
  }
}

if (errors.length > 0) {
  for (const error of errors) {
    console.error(`Error: ${error}`);
  }
  process.exitCode = 1;
} else {
  console.log(`Validación correcta: ${videoFiles.length} vídeos, ${draftSlugs.length} borradores.`);
}
