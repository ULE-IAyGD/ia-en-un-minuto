import {
  defaultReferenceState,
  filterReferences,
  parseReferenceParams,
  serializeReferenceParams,
  sortReferences,
  type ReferenceFilterItem,
  type ReferenceOrder,
  type ReferenceState,
} from '../utils/references';

interface CardEntry extends ReferenceFilterItem {
  element: HTMLElement;
}

function parseTags(value: string | undefined): string[] {
  if (!value) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) && parsed.every((tag) => typeof tag === 'string') ? parsed : [];
  } catch {
    return [];
  }
}

function getCardEntries(): CardEntry[] {
  return Array.from(document.querySelectorAll<HTMLElement>('[data-reference-card]')).map(
    (element) => {
      const yearValue = element.dataset.year ?? '';
      return {
        id: element.dataset.referenceCard ?? '',
        title: element.dataset.title ?? '',
        category: element.dataset.category ?? '',
        type: element.dataset.type ?? '',
        year: yearValue ? Number(yearValue) : null,
        tags: parseTags(element.dataset.tags),
        searchText: element.dataset.search ?? '',
        element,
      };
    },
  );
}

function readFormState(form: HTMLFormElement): ReferenceState {
  const data = new FormData(form);
  const read = (name: string) => String(data.get(name) ?? '').trim();
  const orderValue = read('orden');
  const order: ReferenceOrder =
    orderValue === 'year-asc' || orderValue === 'title-asc' ? orderValue : 'year-desc';

  return {
    query: read('q'),
    category: read('categoria'),
    type: read('tipo'),
    year: read('anio'),
    topic: read('tematica'),
    order,
  };
}

function setFormState(form: HTMLFormElement, state: ReferenceState): void {
  const setField = (name: string, value: string) => {
    const field = form.elements.namedItem(name);
    if (field instanceof HTMLInputElement) {
      field.value = value;
      return;
    }
    if (field instanceof HTMLSelectElement) {
      field.value = Array.from(field.options).some((option) => option.value === value) ? value : '';
    }
  };

  setField('q', state.query);
  setField('categoria', state.category);
  setField('tipo', state.type);
  setField('anio', state.year);
  setField('tematica', state.topic);
  setField('orden', state.order);
}

function updateUrl(state: ReferenceState): void {
  const params = serializeReferenceParams(state).toString();
  const url = params ? `${window.location.pathname}?${params}` : window.location.pathname;
  window.history.replaceState(null, '', url);
}

function pluralizeReferences(count: number): string {
  return `${count} referencia${count === 1 ? '' : 's'}`;
}

function updateCategoryVisibility(cards: CardEntry[], visibleIds: Set<string>): void {
  const visibleByCategory = new Map<string, number>();
  for (const card of cards) {
    if (visibleIds.has(card.id)) {
      visibleByCategory.set(card.category, (visibleByCategory.get(card.category) ?? 0) + 1);
    }
  }

  for (const section of document.querySelectorAll<HTMLElement>(
    '[data-reference-category-section]',
  )) {
    const categoryId = section.dataset.referenceCategorySection ?? '';
    const count = visibleByCategory.get(categoryId) ?? 0;
    section.hidden = count === 0;

    const countLabel = document.querySelector<HTMLElement>(
      `[data-reference-category-count="${categoryId}"]`,
    );
    if (countLabel) {
      countLabel.textContent = pluralizeReferences(count);
    }

    const navLink = document.querySelector<HTMLElement>(
      `[data-reference-category-link="${categoryId}"]`,
    );
    if (navLink) {
      navLink.hidden = count === 0;
    }
  }
}

function sortGrids(sorted: CardEntry[]): void {
  const byId = new Map(sorted.map((entry) => [entry.id, entry.element]));
  const grids = document.querySelectorAll<HTMLElement>('[data-reference-grid]');

  for (const grid of grids) {
    const gridCards = Array.from(grid.querySelectorAll<HTMLElement>('[data-reference-card]'))
      .map((element) => element.dataset.referenceCard ?? '')
      .filter((id) => byId.has(id));
    const orderedIds = sorted.map((entry) => entry.id).filter((id) => gridCards.includes(id));
    for (const id of orderedIds) {
      const element = byId.get(id);
      if (element) {
        grid.append(element);
      }
    }
  }
}

function initReferencesPage(): void {
  const form = document.querySelector<HTMLFormElement>('[data-reference-form]');
  const status = document.querySelector<HTMLElement>('[data-reference-status]');
  const empty = document.querySelector<HTMLElement>('[data-reference-empty]');

  if (!form || !status) {
    return;
  }

  const cards = getCardEntries();
  const total = cards.length;
  const resetButtons = document.querySelectorAll<HTMLButtonElement>('[data-reference-reset]');
  let feedbackTimer: number | undefined;

  const applyFilters = (updateLocation = true): void => {
    const state = readFormState(form);
    const filtered = sortReferences(filterReferences(cards, state), state.order);
    const visibleIds = new Set(filtered.map((entry) => entry.id));

    for (const card of cards) {
      card.element.hidden = !visibleIds.has(card.id);
    }

    sortGrids(filtered);
    updateCategoryVisibility(cards, visibleIds);

    const visibleCount = filtered.length;
    status.textContent =
      visibleCount === total
        ? `Mostrando las ${pluralizeReferences(total)}.`
        : `Mostrando ${pluralizeReferences(visibleCount)} de ${total}.`;

    if (empty) {
      empty.hidden = visibleCount > 0;
    }

    if (updateLocation) {
      updateUrl(state);
    }
  };

  const resetFilters = (): void => {
    form.reset();
    setFormState(form, defaultReferenceState);
    applyFilters();
    const searchInput = form.elements.namedItem('q');
    if (searchInput instanceof HTMLInputElement) {
      searchInput.focus();
    }
  };

  const initialParams = new URLSearchParams(window.location.search);
  const initialState = parseReferenceParams(initialParams);
  setFormState(form, initialState);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    applyFilters();
  });

  form.addEventListener('input', (event) => {
    if (event.target instanceof HTMLInputElement) {
      applyFilters();
    }
  });

  form.addEventListener('change', () => {
    applyFilters();
  });

  for (const button of resetButtons) {
    button.addEventListener('click', resetFilters);
  }

  const copyButtons = document.querySelectorAll<HTMLButtonElement>('[data-copy-citation]');
  for (const button of copyButtons) {
    button.addEventListener('click', () => {
      const citation = button.dataset.copyCitation ?? '';
      const card = button.closest<HTMLElement>('[data-reference-card]');
      const copyStatus = card?.querySelector<HTMLElement>('.reference-card__copy-status');

      const showFeedback = (message: string): void => {
        if (!copyStatus) return;
        copyStatus.textContent = message;
        window.clearTimeout(feedbackTimer);
        feedbackTimer = window.setTimeout(() => {
          copyStatus.textContent = '';
        }, 4000);
      };

      const fallbackCopy = (): boolean => {
        const textarea = document.createElement('textarea');
        textarea.value = citation;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.append(textarea);
        textarea.select();
        const copied = document.execCommand('copy');
        textarea.remove();
        return copied;
      };

      if (navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText(citation)
          .then(() => showFeedback('Cita copiada al portapapeles.'))
          .catch(() => {
            showFeedback(
              fallbackCopy() ? 'Cita copiada al portapapeles.' : 'No se pudo copiar la cita.',
            );
          });
      } else {
        showFeedback(
          fallbackCopy() ? 'Cita copiada al portapapeles.' : 'No se pudo copiar la cita.',
        );
      }
    });
  }

  if (serializeReferenceParams(initialState).toString()) {
    applyFilters(false);
  } else {
    applyFilters(false);
  }
}

initReferencesPage();
