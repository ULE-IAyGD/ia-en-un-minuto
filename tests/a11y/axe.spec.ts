import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const basePath = '/ia-en-un-minuto/';

const pages = [
  { name: 'inicio', path: basePath },
  { name: 'catálogo', path: `${basePath}videos/` },
  { name: 'colectivos', path: `${basePath}colectivos/` },
  { name: 'temáticas', path: `${basePath}tematicas/` },
  { name: 'vídeo', path: `${basePath}videos/que-es-la-ia-generativa/` },
  { name: 'solicitud de vídeos', path: `${basePath}solicitar-video/` },
];

for (const entry of pages) {
  test(`sin violaciones graves de accesibilidad en ${entry.name}`, async ({ page }) => {
    await page.goto(entry.path, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);

    const results = await new AxeBuilder({ page }).analyze();
    const blocking = results.violations.filter(
      (violation) => violation.impact === 'serious' || violation.impact === 'critical',
    );

    expect(blocking).toEqual([]);
  });
}
