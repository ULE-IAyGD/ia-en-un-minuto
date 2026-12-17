import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDirectory = path.join(root, 'dist');

if (!fs.existsSync(distDirectory)) {
  console.error('Error: no existe dist/. Ejecuta el build antes de esta comprobación.');
  process.exit(1);
}

const projectConfig = fs.readFileSync(path.join(root, 'src/config/project.ts'), 'utf8');
const baseMatch = projectConfig.match(/base:\s*'([^']+)'/);
const base = baseMatch ? baseMatch[1] : '/';

const errors = [];
const warnings = [];
const htmlFiles = [];
const cssFiles = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }
    if (entry.name.endsWith('.html')) htmlFiles.push(fullPath);
    if (entry.name.endsWith('.css')) cssFiles.push(fullPath);
  }
}

walk(distDirectory);

const idsCache = new Map();

function idsFor(file) {
  if (!idsCache.has(file)) {
    const html = fs.readFileSync(file, 'utf8');
    const ids = new Set();
    for (const match of html.matchAll(/\bid="([^"]+)"/g)) ids.add(match[1]);
    idsCache.set(file, ids);
  }
  return idsCache.get(file);
}

function isExternal(value) {
  return (
    !value ||
    value.startsWith('http://') ||
    value.startsWith('https://') ||
    value.startsWith('mailto:') ||
    value.startsWith('tel:') ||
    value.startsWith('data:') ||
    value.startsWith('javascript:') ||
    value.startsWith('//')
  );
}

function checkTarget(relativePath, raw, sourceFile) {
  const clean = relativePath.split('#')[0].split('?')[0];
  const decoded = decodeURIComponent(clean);
  const candidates = [];

  if (decoded === '' || decoded.endsWith('/')) {
    candidates.push(path.join(distDirectory, decoded, 'index.html'));
  } else {
    candidates.push(path.join(distDirectory, decoded));
    candidates.push(path.join(distDirectory, decoded, 'index.html'));
  }

  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return null;
  }

  return { source: sourceFile, raw, target: decoded, reason: 'destino inexistente' };
}

function checkReference(sourceFile, raw) {
  if (isExternal(raw)) return null;

  if (raw.startsWith('#')) {
    const id = decodeURIComponent(raw.slice(1));
    if (!id) return null;
    if (idsFor(sourceFile).has(id)) return null;
    warnings.push({
      source: sourceFile,
      raw,
      target: `${path.relative(distDirectory, sourceFile)}#${id}`,
      reason: 'ancla no presente en el HTML estático (puede generarse con JavaScript)',
    });
    return null;
  }

  if (raw.startsWith('/')) {
    if (base !== '/' && !raw.startsWith(base)) {
      return { source: sourceFile, raw, target: raw, reason: 'ruta absoluta sin base' };
    }
    const relative = base === '/' ? raw.slice(1) : raw.slice(base.length);
    return checkTarget(relative, raw, sourceFile);
  }

  const relative = path.normalize(
    path.join(path.dirname(path.relative(distDirectory, sourceFile)), raw),
  );
  return checkTarget(relative, raw, sourceFile);
}

function checkExternalResource(sourceFile, raw, reason) {
  if (!/^https?:\/\//.test(raw)) return false;
  errors.push({ source: sourceFile, raw, target: raw, reason });
  return true;
}

function checkResourceReference(sourceFile, raw, reason) {
  if (!raw) return;
  if (checkExternalResource(sourceFile, raw, reason)) return;
  const issue = checkReference(sourceFile, raw);
  if (issue) errors.push(issue);
}

const resourceRels = new Set([
  'stylesheet',
  'icon',
  'shortcut',
  'apple-touch-icon',
  'mask-icon',
  'preload',
  'modulepreload',
  'manifest',
  'prefetch',
  'dns-prefetch',
  'preconnect',
]);

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const issue = checkReference(file, match[1]);
    if (issue) errors.push(issue);
  }

  for (const match of html.matchAll(
    /<(?:img|script|iframe|video|source|embed|audio|track|object)\b[^>]*\bsrc="([^"]+)"/g,
  )) {
    checkExternalResource(file, match[1], 'recurso externo en HTML estático');
  }

  for (const match of html.matchAll(/<video\b[^>]*\bposter="([^"]+)"/g)) {
    checkResourceReference(file, match[1], 'póster externo en HTML estático');
  }

  for (const match of html.matchAll(/<(?:img|source)\b[^>]*\b(?:srcset|imagesrcset)="([^"]+)"/g)) {
    for (const candidate of match[1].split(',')) {
      const url = candidate.trim().split(/\s+/)[0];
      if (!url) continue;
      checkResourceReference(file, url, 'srcset externo en HTML estático');
    }
  }

  for (const match of html.matchAll(/<link\b[^>]*>/g)) {
    const tag = match[0];
    const relMatch = tag.match(/\brel="([^"]+)"/);
    const hrefMatch = tag.match(/\bhref="([^"]+)"/);
    if (!relMatch || !hrefMatch) continue;
    const rels = relMatch[1].toLowerCase().split(/\s+/);
    if (rels.some((rel) => resourceRels.has(rel))) {
      checkResourceReference(file, hrefMatch[1], 'recurso de <link> externo en HTML estático');
    }
  }

  for (const match of html.matchAll(/<object\b[^>]*\bdata="([^"]+)"/g)) {
    checkResourceReference(file, match[1], 'objeto externo en HTML estático');
  }

  if (/<iframe\b/i.test(html)) {
    errors.push({
      source: file,
      raw: '<iframe>',
      target: path.relative(distDirectory, file),
      reason: 'iframe presente en HTML estático',
    });
  }
}

for (const file of cssFiles) {
  const css = fs.readFileSync(file, 'utf8');
  for (const match of css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
    const raw = match[1].trim();
    if (/^https?:\/\//.test(raw)) {
      errors.push({
        source: file,
        raw,
        target: raw,
        reason: 'recurso externo en CSS',
      });
    }
  }
  for (const match of css.matchAll(/@import\s+(?:url\()?['"]?([^'")]+)['"]?\)?/g)) {
    const raw = match[1].trim();
    if (/^https?:\/\//.test(raw)) {
      errors.push({
        source: file,
        raw,
        target: raw,
        reason: 'import externo en CSS',
      });
    }
  }
}

const searchIndexPath = path.join(distDirectory, 'search-index.json');
if (!fs.existsSync(searchIndexPath)) {
  errors.push({
    source: searchIndexPath,
    raw: 'search-index.json',
    target: 'search-index.json',
    reason: 'índice de búsqueda ausente',
  });
} else {
  try {
    const index = JSON.parse(fs.readFileSync(searchIndexPath, 'utf8'));
    if (!Array.isArray(index)) {
      errors.push({
        source: searchIndexPath,
        raw: 'search-index.json',
        target: 'search-index.json',
        reason: 'el índice no es un array',
      });
    }
  } catch (error) {
    errors.push({
      source: searchIndexPath,
      raw: 'search-index.json',
      target: 'search-index.json',
      reason: `JSON inválido: ${error.message}`,
    });
  }
}

console.log(
  `HTML revisados: ${htmlFiles.length}; CSS revisados: ${cssFiles.length}; base: ${base}`,
);

if (warnings.length > 0) {
  console.warn(`Avisos: ${warnings.length}`);
  for (const warning of warnings.slice(0, 20)) {
    console.warn(`- ${warning.source}: ${warning.raw} (${warning.reason})`);
  }
}

if (errors.length > 0) {
  console.error(`Errores: ${errors.length}`);
  for (const error of errors.slice(0, 40)) {
    console.error(`- ${error.source}: ${error.raw} (${error.reason}; ${error.target})`);
  }
  process.exitCode = 1;
} else {
  console.log('Sin enlaces ni recursos locales rotos y sin recursos externos en HTML/CSS.');
}
