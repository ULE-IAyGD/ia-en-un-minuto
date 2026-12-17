import { durationBuckets } from '../config/site';

export type SearchOrder = 'date-desc' | 'title-asc' | 'duration-asc';

export interface SearchIndexVideo {
  slug: string;
  title: string;
  description: string;
  body: string;
  audiences: string[];
  audienceNames: string[];
  categories: string[];
  categoryNames: string[];
  groupNames: string[];
  tags: string[];
  level: string;
  language: string;
  durationSeconds: number;
  publicationDate: string | null;
  featured: boolean;
  thumbnail: string | null;
  url: string;
  status: string;
}

export interface SearchFilters {
  query: string;
  audiences: string[];
  categories: string[];
  levels: string[];
  durations: string[];
  languages: string[];
}

export interface SearchState extends SearchFilters {
  order: SearchOrder;
}

export const emptySearchFilters: SearchFilters = {
  query: '',
  audiences: [],
  categories: [],
  levels: [],
  durations: [],
  languages: [],
};

export const defaultSearchState: SearchState = {
  ...emptySearchFilters,
  order: 'date-desc',
};

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function tokenize(value: string): string[] {
  const normalized = normalizeText(value);
  return normalized ? normalized.split(/\s+/).filter(Boolean) : [];
}

export function scoreVideo(video: SearchIndexVideo, query: string): number {
  const tokens = tokenize(query);
  if (tokens.length === 0) {
    return 0;
  }

  const title = normalizeText(video.title);
  const description = normalizeText(video.description);
  const tags = normalizeText(video.tags.join(' '));
  const taxonomy = normalizeText(
    [...video.audienceNames, ...video.categoryNames, ...video.groupNames].join(' '),
  );
  const body = normalizeText(video.body);

  let score = 0;
  for (const token of tokens) {
    let tokenScore = 0;
    if (title.includes(token)) tokenScore += 8;
    if (tags.includes(token)) tokenScore += 5;
    if (description.includes(token)) tokenScore += 3;
    if (taxonomy.includes(token)) tokenScore += 3;
    if (body.includes(token)) tokenScore += 1;

    if (tokenScore === 0) {
      return 0;
    }

    score += tokenScore;
  }

  return score;
}

export function matchesDuration(seconds: number, bucketId: string): boolean {
  const bucket = durationBuckets.find((item) => item.id === bucketId);
  if (!bucket) {
    return false;
  }

  return seconds >= bucket.min && seconds <= bucket.max;
}

export function filterVideos(
  videos: SearchIndexVideo[],
  filters: SearchFilters,
): SearchIndexVideo[] {
  return videos.filter((video) => {
    if (filters.query && scoreVideo(video, filters.query) === 0) {
      return false;
    }

    if (
      filters.audiences.length > 0 &&
      !filters.audiences.some((audience) => video.audiences.includes(audience))
    ) {
      return false;
    }

    if (
      filters.categories.length > 0 &&
      !filters.categories.some((category) => video.categories.includes(category))
    ) {
      return false;
    }

    if (filters.levels.length > 0 && !filters.levels.includes(video.level)) {
      return false;
    }

    if (
      filters.durations.length > 0 &&
      !filters.durations.some((duration) => matchesDuration(video.durationSeconds, duration))
    ) {
      return false;
    }

    if (filters.languages.length > 0 && !filters.languages.includes(video.language)) {
      return false;
    }

    return true;
  });
}

export function sortVideos(videos: SearchIndexVideo[], order: SearchOrder): SearchIndexVideo[] {
  return [...videos].sort((a, b) => {
    if (order === 'title-asc') {
      return a.title.localeCompare(b.title, 'es');
    }

    if (order === 'duration-asc') {
      return a.durationSeconds - b.durationSeconds || a.title.localeCompare(b.title, 'es');
    }

    const aDate = a.publicationDate ? Date.parse(a.publicationDate) : 0;
    const bDate = b.publicationDate ? Date.parse(b.publicationDate) : 0;
    if (aDate !== bDate) {
      return bDate - aDate;
    }

    return a.title.localeCompare(b.title, 'es');
  });
}

function splitList(value: string | null): string[] {
  if (!value) {
    return [];
  }

  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseSearchParams(params: URLSearchParams): SearchState {
  const order = params.get('orden');
  const validOrder: SearchOrder =
    order === 'title-asc' || order === 'duration-asc' || order === 'date-desc'
      ? order
      : 'date-desc';

  return {
    query: params.get('q')?.trim() ?? '',
    audiences: splitList(params.get('audiencia')),
    categories: splitList(params.get('categoria')),
    levels: splitList(params.get('nivel')),
    durations: splitList(params.get('duracion')),
    languages: splitList(params.get('idioma')),
    order: validOrder,
  };
}

export function serializeSearchParams(state: SearchState): URLSearchParams {
  const params = new URLSearchParams();

  if (state.query) params.set('q', state.query);
  if (state.audiences.length > 0) params.set('audiencia', state.audiences.join(','));
  if (state.categories.length > 0) params.set('categoria', state.categories.join(','));
  if (state.levels.length > 0) params.set('nivel', state.levels.join(','));
  if (state.durations.length > 0) params.set('duracion', state.durations.join(','));
  if (state.languages.length > 0) params.set('idioma', state.languages.join(','));
  if (state.order !== 'date-desc') params.set('orden', state.order);

  return params;
}
