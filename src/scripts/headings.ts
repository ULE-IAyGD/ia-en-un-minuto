function slugifyHeading(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function addHeadingIds(): void {
  const headings = document.querySelectorAll<HTMLHeadingElement>('.prose h2, .prose h3');

  headings.forEach((heading) => {
    const text = heading.textContent?.trim();
    if (!text) {
      return;
    }

    const normalizedId = slugifyHeading(text);
    if (normalizedId) {
      heading.id = normalizedId;
    }
  });
}

export function initHeadingIds(): void {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addHeadingIds, { once: true });
  } else {
    addHeadingIds();
  }
}
