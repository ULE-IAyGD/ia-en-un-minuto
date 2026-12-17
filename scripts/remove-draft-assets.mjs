import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const root = process.cwd();
const videosDirectory = path.join(root, 'src/content/videos');
const distDirectory = path.join(root, 'dist');

if (!fs.existsSync(distDirectory)) {
  console.log('No existe dist/; no hay assets que retirar.');
  process.exit(0);
}

const videos = fs
  .readdirSync(videosDirectory)
  .filter((file) => file.endsWith('.md'))
  .map((file) => matter(fs.readFileSync(path.join(videosDirectory, file), 'utf8')).data);

const draftThumbnails = new Set(
  videos
    .filter((video) => video.status === 'draft' && typeof video.thumbnail === 'string')
    .map((video) => video.thumbnail),
);

const publishedThumbnails = new Set(
  videos
    .filter((video) => video.status !== 'draft' && typeof video.thumbnail === 'string')
    .map((video) => video.thumbnail),
);

let removed = 0;
let kept = 0;

for (const thumbnail of draftThumbnails) {
  if (publishedThumbnails.has(thumbnail)) {
    kept += 1;
    continue;
  }

  const relative = thumbnail.replace(/^\/+/, '');
  const target = path.resolve(distDirectory, relative);

  if (!target.startsWith(`${distDirectory}${path.sep}`)) {
    console.warn(`Se omite una ruta fuera de dist/: ${thumbnail}`);
    continue;
  }

  if (fs.existsSync(target)) {
    fs.rmSync(target);
    removed += 1;
    console.log(`Retirado de dist/: ${relative}`);
  }
}

console.log(
  `Assets de borradores: ${removed} retirados; ${kept} conservados por uso en contenidos publicados o archivados.`,
);
