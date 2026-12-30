import { normalizeText, tokenize } from './search';

export type ReferenceOrder = 'year-desc' | 'year-asc' | 'title-asc';

export type ReferenceTypeValue =
  'normative' | 'scientific-article' | 'technical-report' | 'institutional-guide' | 'divulgative';

export interface ReferenceTypeMeta {
  label: string;
  icon: 'normative' | 'research' | 'technical' | 'institution' | 'divulgative';
}

export const referenceTypeMeta: Record<ReferenceTypeValue, ReferenceTypeMeta> = {
  normative: { label: 'Normativa', icon: 'normative' },
  'scientific-article': { label: 'Artículo científico', icon: 'research' },
  'technical-report': { label: 'Informe técnico', icon: 'technical' },
  'institutional-guide': { label: 'Guía institucional', icon: 'institution' },
  divulgative: { label: 'Recurso divulgativo', icon: 'divulgative' },
};

export const referenceTypeOrder: ReferenceTypeValue[] = [
  'normative',
  'scientific-article',
  'technical-report',
  'institutional-guide',
  'divulgative',
];

export interface ReferenceSearchInput {
  title: string;
  authors: string[];
  institution: string | null;
  publisher: string | null;
  journal: string | null;
  description: string | null;
  tags: string[];
  citation: string;
  categoryName?: string;
}

export interface ReferenceFilterItem {
  id: string;
  title: string;
  category: string;
  type: string;
  year: number | null;
  tags: string[];
  searchText: string;
}

export interface ReferenceFilters {
  query: string;
  category: string;
  type: string;
  year: string;
  topic: string;
}

export interface ReferenceState extends ReferenceFilters {
  order: ReferenceOrder;
}

export const defaultReferenceFilters: ReferenceFilters = {
  query: '',
  category: '',
  type: '',
  year: '',
  topic: '',
};

export const defaultReferenceState: ReferenceState = {
  ...defaultReferenceFilters,
  order: 'year-desc',
};

export function buildReferenceSearchText(input: ReferenceSearchInput): string {
  return normalizeText(
    [
      input.title,
      input.authors.join(' '),
      input.institution ?? '',
      input.publisher ?? '',
      input.journal ?? '',
      input.description ?? '',
      input.tags.join(' '),
      input.citation,
      input.categoryName ?? '',
    ].join(' '),
  );
}

export function matchesReferenceQuery(searchText: string, query: string): boolean {
  const tokens = tokenize(query);
  if (tokens.length === 0) {
    return true;
  }

  return tokens.every((token) => searchText.includes(token));
}

export function filterReferences<T extends ReferenceFilterItem>(
  references: T[],
  filters: ReferenceFilters,
): T[] {
  return references.filter((entry) => {
    if (filters.query && !matchesReferenceQuery(entry.searchText, filters.query)) {
      return false;
    }

    if (filters.category && entry.category !== filters.category) {
      return false;
    }

    if (filters.type && entry.type !== filters.type) {
      return false;
    }

    if (filters.year && (entry.year === null || String(entry.year) !== filters.year)) {
      return false;
    }

    if (filters.topic && !entry.tags.includes(filters.topic)) {
      return false;
    }

    return true;
  });
}

function compareTitles(a: ReferenceFilterItem, b: ReferenceFilterItem): number {
  return a.title.localeCompare(b.title, 'es');
}

export function sortReferences<T extends ReferenceFilterItem>(
  references: T[],
  order: ReferenceOrder,
): T[] {
  return [...references].sort((a, b) => {
    if (order === 'title-asc') {
      return compareTitles(a, b);
    }

    if (a.year === null && b.year === null) {
      return compareTitles(a, b);
    }

    if (a.year === null) {
      return 1;
    }

    if (b.year === null) {
      return -1;
    }

    if (a.year !== b.year) {
      return order === 'year-asc' ? a.year - b.year : b.year - a.year;
    }

    return compareTitles(a, b);
  });
}

function parseOrder(value: string | null): ReferenceOrder {
  return value === 'year-asc' || value === 'title-asc' || value === 'year-desc'
    ? value
    : 'year-desc';
}

export function parseReferenceParams(params: URLSearchParams): ReferenceState {
  return {
    query: params.get('q')?.trim() ?? '',
    category: params.get('categoria') ?? '',
    type: params.get('tipo') ?? '',
    year: params.get('anio') ?? '',
    topic: params.get('tematica') ?? '',
    order: parseOrder(params.get('orden')),
  };
}

export function serializeReferenceParams(state: ReferenceState): URLSearchParams {
  const params = new URLSearchParams();

  if (state.query) params.set('q', state.query);
  if (state.category) params.set('categoria', state.category);
  if (state.type) params.set('tipo', state.type);
  if (state.year) params.set('anio', state.year);
  if (state.topic) params.set('tematica', state.topic);
  if (state.order !== 'year-desc') params.set('orden', state.order);

  return params;
}

export function formatReferenceAuthors(authors: string[]): string {
  if (authors.length <= 1) {
    return authors[0] ?? '';
  }

  return `${authors.slice(0, -1).join(', ')} y ${authors[authors.length - 1]}`;
}
