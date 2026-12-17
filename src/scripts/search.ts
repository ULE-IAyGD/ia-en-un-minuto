import {
  filterVideos,
  parseSearchParams,
  serializeSearchParams,
  sortVideos,
  type SearchIndexVideo,
  type SearchOrder,
  type SearchState,
} from '../utils/search';
import { withBase } from '../utils/url';

let indexPromise: Promise<SearchIndexVideo[]> | null = null;

function loadIndex(): Promise<SearchIndexVideo[]> {
  if (!indexPromise) {
    indexPromise = fetch(withBase('/search-index.json'), {
      headers: { Accept: 'application/json' },
    }).then((response) => {
      if (!response.ok) {
        throw new Error(`No se pudo cargar el índice: ${response.status}`);
      }
      return response.json() as Promise<SearchIndexVideo[]>;
    });
  }

  return indexPromise;
}

function getFormState(form: HTMLFormElement): SearchState {
  const data = new FormData(form);
  const get = (name: string) => String(data.get(name) ?? '').trim();
  const orderValue = get('orden');
  const order: SearchOrder =
    orderValue === 'title-asc' || orderValue === 'duration-asc' ? orderValue : 'date-desc';

  return {
    query: get('q'),
    audiences: get('audiencia') ? [get('audiencia')] : [],
    categories: get('categoria') ? [get('categoria')] : [],
    levels: get('nivel') ? [get('nivel')] : [],
    durations: get('duracion') ? [get('duracion')] : [],
    languages: get('idioma') ? [get('idioma')] : [],
    order,
  };
}

function setFormValue(form: HTMLFormElement, name: string, value: string): void {
  const field = form.elements.namedItem(name);
  if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) {
    field.value = value;
  }
}

function setFormState(form: HTMLFormElement, state: SearchState): void {
  setFormValue(form, 'q', state.query);
  setFormValue(form, 'audiencia', state.audiences[0] ?? '');
  setFormValue(form, 'categoria', state.categories[0] ?? '');
  setFormValue(form, 'nivel', state.levels[0] ?? '');
  setFormValue(form, 'duracion', state.durations[0] ?? '');
  setFormValue(form, 'idioma', state.languages[0] ?? '');
  setFormValue(form, 'orden', state.order);
}

function updateUrl(state: SearchState): void {
  const params = serializeSearchParams(state).toString();
  const url = params ? `${window.location.pathname}?${params}` : window.location.pathname;
  window.history.replaceState(null, '', url);
}

async function applyFilters(): Promise<void> {
  const form = document.querySelector<HTMLFormElement>('[data-search-form]');
  const grid = document.querySelector<HTMLElement>('[data-video-grid]');
  const status = document.querySelector<HTMLElement>('[data-search-status]');

  if (!form || !grid || !status) {
    return;
  }

  const state = getFormState(form);
  const cards = new Map<string, HTMLElement>();
  grid.querySelectorAll<HTMLElement>('[data-slug]').forEach((card) => {
    const slug = card.dataset.slug;
    if (slug) {
      cards.set(slug, card);
    }
  });

  status.textContent = 'Cargando resultados…';
  grid.setAttribute('aria-busy', 'true');

  try {
    const index = await loadIndex();
    const results = sortVideos(filterVideos(index, state), state.order);
    const resultSlugs = new Set(results.map((video) => video.slug));

    for (const [slug, card] of cards) {
      card.hidden = !resultSlugs.has(slug);
    }

    for (const video of results) {
      const card = cards.get(video.slug);
      if (card) {
        grid.append(card);
      }
    }

    status.textContent = `${results.length} vídeo${results.length === 1 ? '' : 's'} encontrado${
      results.length === 1 ? '' : 's'
    }.`;
    updateUrl(state);
  } catch {
    for (const card of cards.values()) {
      card.hidden = false;
    }
    status.textContent = 'No se pudieron cargar los resultados. Se muestran todos los vídeos.';
  } finally {
    grid.removeAttribute('aria-busy');
  }
}

export function initSearch(): void {
  const form = document.querySelector<HTMLFormElement>('[data-search-form]');
  const status = document.querySelector<HTMLElement>('[data-search-status]');
  const reset = document.querySelector<HTMLButtonElement>('[data-search-reset]');

  if (!form || !status) {
    return;
  }

  const initialState = parseSearchParams(new URLSearchParams(window.location.search));
  setFormState(form, initialState);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    void applyFilters();
  });

  form.addEventListener('input', () => {
    void applyFilters();
  });

  form.addEventListener('change', () => {
    void applyFilters();
  });

  reset?.addEventListener('click', () => {
    form.reset();
    setFormState(form, {
      query: '',
      audiences: [],
      categories: [],
      levels: [],
      durations: [],
      languages: [],
      order: 'date-desc',
    });
    void applyFilters();
  });

  if (serializeSearchParams(initialState).toString()) {
    void applyFilters();
  } else {
    status.textContent = 'Mostrando todos los vídeos.';
  }
}
