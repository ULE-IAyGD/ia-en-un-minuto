import { expect, test } from '@playwright/test';

const basePath = '/ia-en-un-minuto/';

test('la página principal presenta la iniciativa y el buscador', async ({ page }) => {
  await page.goto(basePath);

  await expect(page.getByRole('heading', { level: 1 })).toContainText('IA en la ULE en un minuto');
  await expect(page.getByRole('searchbox', { name: 'Buscar' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Explorar el catálogo' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Acceso por colectivos' })).toBeVisible();
  await expect(page.locator('.site-footer')).toContainText('Google Gemini');
});

test('la cabecera y el pie siguen el estilo institucional de la ULE', async ({ page }) => {
  await page.goto(basePath);

  const header = page.locator('.site-header');
  await expect(header.locator('.brand-logo')).toHaveAttribute(
    'src',
    /images\/branding\/escudo-ule\.svg$/,
  );
  await expect(header.locator('.brand-txt strong')).toHaveText(
    'Inteligencia Artificial y Gobierno del Dato',
  );
  await expect(header.locator('.brand-txt > span')).toContainText('Vicerrectorado');
  await expect(header.getByRole('link', { name: /EURECA-PRO/ })).toBeVisible();
  await expect(header.getByRole('link', { name: 'Campus' })).toBeVisible();
  await expect(header.getByRole('link', { name: 'Internacional' })).toBeVisible();
  await expect(header.getByRole('link', { name: 'Biblioteca' })).toBeVisible();

  const footer = page.locator('.site-footer');
  await expect(footer.getByRole('heading', { name: 'Vive Unileon' })).toBeVisible();
  await expect(footer.getByRole('heading', { name: 'Portales Unileon' })).toBeVisible();
  await expect(footer.getByRole('heading', { name: 'Recursos en línea' })).toBeVisible();
  await expect(footer.getByRole('link', { name: 'Aviso legal' })).toBeVisible();
  await expect(footer.locator('.socicon-btn')).toHaveCount(5);
  await expect(footer.locator('.footer-logos img')).toHaveCount(5);
  await expect(footer).toContainText('Google Gemini');
});

test('el catálogo muestra los borradores en modo demostración y permite buscar', async ({
  page,
}) => {
  await page.goto(`${basePath}videos/`);

  const cards = page.locator('[data-video-grid] > [data-slug]');
  await expect(cards).toHaveCount(35);

  await page.getByRole('searchbox', { name: 'Buscar' }).fill('privacidad');
  await expect(page.locator('[data-search-status]')).toContainText('encontrado');
  await expect(page).toHaveURL(/q=privacidad/);

  const visibleCards = page.locator('[data-video-grid] > [data-slug]:not([hidden])');
  const visibleCount = await visibleCards.count();
  expect(visibleCount).toBeGreaterThan(0);
  expect(visibleCount).toBeLessThan(35);
});

test('las propuestas sin vídeo se marcan como «Saldrá pronto»', async ({ page }) => {
  await page.goto(`${basePath}videos/`);

  const soonBadges = page.locator('[data-video-grid] .badge--soon');
  await expect(soonBadges).toHaveCount(16);
  await expect(soonBadges.first()).toHaveText('Saldrá pronto');

  const genericCard = page.locator(
    '[data-video-grid] [data-slug="privacidad-que-datos-no-compartir"]',
  );
  await expect(genericCard).toContainText('Saldrá pronto');
  await expect(genericCard).toContainText('Duración por confirmar');
  await expect(genericCard.locator('h3 a')).toHaveAttribute(
    'href',
    /videos\/privacidad-que-datos-no-compartir\/$/,
  );
});

test('los filtros se combinan y actualizan la URL', async ({ page }) => {
  await page.goto(`${basePath}videos/`);

  await page.locator('#filtro-audiencia').selectOption('estudiantes');
  await expect(page.locator('[data-search-status]')).toContainText('encontrado');
  await expect(page).toHaveURL(/audiencia=estudiantes/);

  await page.locator('#filtro-nivel').selectOption('basic');
  await expect(page).toHaveURL(/nivel=basic/);

  await page.getByRole('button', { name: 'Limpiar filtros' }).click();
  expect(new URL(page.url()).search).toBe('');
});

test('la fachada de YouTube no carga el reproductor hasta la acción del usuario', async ({
  page,
}) => {
  const externalRequests: string[] = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.origin !== 'http://127.0.0.1:4321') {
      externalRequests.push(request.url());
    }
  });

  await page.goto(`${basePath}videos/que-es-la-ia-generativa/`);

  await expect(page.getByRole('heading', { level: 1 })).toContainText('IA generativa');
  await expect(page.locator('.video-player__facade')).toBeVisible();
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(page.locator('video')).toHaveCount(0);
  expect(externalRequests).toEqual([]);
  await expect(
    page.locator('aside[aria-label="Aviso de elaboración asistida por IA"]'),
  ).toContainText('Google Gemini');

  await page.getByRole('button', { name: /Cargar reproductor/ }).click();
  const iframe = page.locator('iframe');
  await expect(iframe).toHaveCount(1);
  await expect(iframe).toHaveAttribute(
    'src',
    /^https:\/\/www\.youtube-nocookie\.com\/embed\/CvFWgBjG80c\?autoplay=1&playsinline=1&rel=0$/,
  );
  await expect(iframe).toHaveAttribute('allow', /autoplay/);

  const transcriptLink = page.getByRole('link', { name: 'Ir a la transcripción' });
  await transcriptLink.click();
  await expect(page.locator('#transcripcion')).toBeVisible();
});

test('el reproductor usa formato vertical en móvil', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(`${basePath}videos/que-es-la-ia-generativa/`);

  const ratio = await page
    .locator('.video-player__facade')
    .evaluate((el) => getComputedStyle(el).aspectRatio);
  expect(ratio).toBe('9 / 16');
});

test('tocar la fachada del reproductor lo carga', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(`${basePath}videos/que-es-la-ia-generativa/`);

  await page.locator('.video-player__facade').click({ position: { x: 8, y: 8 } });
  await expect(page.locator('iframe')).toHaveCount(1);
});

test('el enlace de salto y la navegación por teclado funcionan', async ({ page }) => {
  await page.goto(basePath);
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
});

test('la solicitud de vídeos está en la navegación y ofrece contacto por correo', async ({
  page,
}) => {
  await page.goto(basePath);

  const nav = page.getByRole('navigation', { name: 'Navegación principal' });
  await expect(nav.getByRole('link', { name: 'Propón un vídeo' })).toBeVisible();

  await page.goto(`${basePath}solicitar-video/`);

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Propón un vídeo');
  await expect(page.getByLabel('Tema o idea')).toBeVisible();
  await expect(page.getByLabel('Colectivo destinatario')).toBeVisible();
  await expect(page.getByLabel('Nombre')).toBeVisible();
  await expect(page.getByLabel('Correo de contacto')).toBeVisible();
  await expect(page.getByLabel('Comentarios')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Preparar correo' })).toBeVisible();

  const direct = page.locator('#contenido').getByRole('link', { name: 'ia@unileon.es' });
  await expect(direct).toHaveAttribute('href', /^mailto:ia@unileon\.es/);
});

test('no hay desbordamiento horizontal en móvil en catálogo y solicitud', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });

  for (const path of [`${basePath}videos/`, `${basePath}solicitar-video/`]) {
    await page.goto(path);
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  }
});

test('el diseño se adapta a una pantalla pequeña', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(basePath);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Navegación principal' })).toBeVisible();
});
