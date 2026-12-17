import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const root = process.cwd();
const videosDirectory = path.join(root, 'src/content/videos');
const distDirectory = path.join(root, 'dist');

if (!fs.existsSync(distDirectory)) {
  console.error('Error: no existe dist/. Ejecuta el build antes de esta comprobación.');
  process.exit(1);
}

const videos = fs
  .readdirSync(videosDirectory)
  .filter((file) => file.endsWith('.md'))
  .map((file) => matter(fs.readFileSync(path.join(videosDirectory, file), 'utf8')).data);

const draftSlugs = videos.filter((data) => data.status === 'draft').map((data) => data.slug);

const draftThumbnails = videos
  .filter((data) => data.status === 'draft' && typeof data.thumbnail === 'string')
  .map((data) => data.thumbnail);

const textExtensions = new Set(['.html', '.json', '.js', '.mjs', '.css', '.xml', '.txt', '.svg']);
const findings = [];

for (const thumbnail of draftThumbnails) {
  const relative = thumbnail.replace(/^\/+/, '');
  if (fs.existsSync(path.join(distDirectory, relative))) {
    findings.push(`${relative}: miniatura de borrador presente en dist/.`);
  }
}

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }

    const relative = path.relative(distDirectory, fullPath);
    for (const slug of draftSlugs) {
      if (relative.includes(slug)) {
        findings.push(`${relative}: el nombre de archivo contiene el slug de borrador "${slug}".`);
      }
    }

    if (!textExtensions.has(path.extname(entry.name))) {
      continue;
    }

    const stats = fs.statSync(fullPath);
    if (stats.size > 5_000_000) {
      continue;
    }

    const content = fs.readFileSync(fullPath, 'utf8');
    for (const slug of draftSlugs) {
      if (content.includes(slug)) {
        findings.push(`${relative}: contiene el slug de borrador "${slug}".`);
      }
    }
  }
}

walk(distDirectory);

if (findings.length > 0) {
  for (const finding of findings) {
    console.error(`Error: ${finding}`);
  }
  process.exitCode = 1;
} else {
  console.log(
    `Comprobación correcta: ${draftSlugs.length} borradores no aparecen en dist/ y ${draftThumbnails.length} miniaturas de borrador no están presentes.`,
  );
}
