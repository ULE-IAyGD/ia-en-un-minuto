import { describe, expect, it } from 'vitest';
import {
  filterVideos,
  matchesDuration,
  normalizeText,
  parseSearchParams,
  scoreVideo,
  serializeSearchParams,
  sortVideos,
  tokenize,
  type SearchIndexVideo,
} from '../../src/utils/search';

function makeVideo(overrides: Partial<SearchIndexVideo> = {}): SearchIndexVideo {
  return {
    slug: 'video-de-prueba',
    title: 'Privacidad y datos personales',
    description: 'Recomendaciones para proteger la información personal.',
    body: 'No compartas datos personales con servicios no autorizados.',
    audiences: ['estudiantes'],
    audienceNames: ['Estudiantes'],
    categories: ['privacidad'],
    categoryNames: ['Privacidad'],
    groupNames: ['Seguridad y gobernanza'],
    tags: ['RGPD', 'datos personales'],
    level: 'basic',
    language: 'es',
    durationSeconds: 60,
    publicationDate: '2026-01-10T00:00:00.000Z',
    featured: false,
    thumbnail: null,
    url: '/videos/video-de-prueba/',
    status: 'published',
    ...overrides,
  };
}

describe('normalización y búsqueda', () => {
  it('normaliza mayúsculas, diacríticos y signos', () => {
    expect(normalizeText('¿Qué es la IA generativa?')).toBe('que es la ia generativa');
  });

  it('tokeniza una consulta', () => {
    expect(tokenize('Privacidad, datos')).toEqual(['privacidad', 'datos']);
  });

  it('puntúa coincidencias en título y cuerpo', () => {
    const video = makeVideo();
    expect(scoreVideo(video, 'privacidad')).toBeGreaterThan(0);
    expect(scoreVideo(video, 'transcripción inexistente')).toBe(0);
  });

  it('filtra por consulta', () => {
    const videos = [makeVideo(), makeVideo({ slug: 'otro', title: 'Docencia con IA', body: '' })];
    expect(
      filterVideos(videos, {
        query: 'docencia',
        audiences: [],
        categories: [],
        levels: [],
        durations: [],
        languages: [],
      }),
    ).toHaveLength(1);
  });

  it('filtra por colectivo, categoría, nivel, duración e idioma', () => {
    const videos = [
      makeVideo(),
      makeVideo({
        slug: 'otro',
        audiences: ['docentes'],
        categories: ['docencia'],
        level: 'intermediate',
        durationSeconds: 120,
        language: 'es',
      }),
    ];

    expect(
      filterVideos(videos, {
        query: '',
        audiences: ['docentes'],
        categories: [],
        levels: [],
        durations: [],
        languages: [],
      }),
    ).toHaveLength(1);

    expect(
      filterVideos(videos, {
        query: '',
        audiences: [],
        categories: ['privacidad'],
        levels: ['basic'],
        durations: ['standard'],
        languages: ['es'],
      }),
    ).toHaveLength(1);
  });

  it('comprueba los intervalos de duración', () => {
    expect(matchesDuration(45, 'short')).toBe(true);
    expect(matchesDuration(60, 'standard')).toBe(true);
    expect(matchesDuration(120, 'long')).toBe(true);
    expect(matchesDuration(120, 'short')).toBe(false);
  });
});

describe('ordenación y parámetros de URL', () => {
  it('ordena por fecha descendente y título ascendente', () => {
    const videos = [
      makeVideo({ slug: 'a', title: 'B', publicationDate: '2026-01-01T00:00:00.000Z' }),
      makeVideo({ slug: 'b', title: 'A', publicationDate: '2026-02-01T00:00:00.000Z' }),
    ];

    expect(sortVideos(videos, 'date-desc').map((video) => video.slug)).toEqual(['b', 'a']);
    expect(sortVideos(videos, 'title-asc').map((video) => video.slug)).toEqual(['b', 'a']);
  });

  it('ordena por duración ascendente', () => {
    const videos = [
      makeVideo({ slug: 'larga', durationSeconds: 120 }),
      makeVideo({ slug: 'corta', durationSeconds: 30 }),
    ];

    expect(sortVideos(videos, 'duration-asc').map((video) => video.slug)).toEqual([
      'corta',
      'larga',
    ]);
  });

  it('lee y escribe parámetros de búsqueda', () => {
    const params = new URLSearchParams(
      'q=privacidad&audiencia=docentes,estudiantes&categoria=privacidad&nivel=basic&duracion=short&idioma=es&orden=title-asc',
    );
    const state = parseSearchParams(params);

    expect(state.query).toBe('privacidad');
    expect(state.audiences).toEqual(['docentes', 'estudiantes']);
    expect(state.categories).toEqual(['privacidad']);
    expect(state.levels).toEqual(['basic']);
    expect(state.durations).toEqual(['short']);
    expect(state.languages).toEqual(['es']);
    expect(state.order).toBe('title-asc');

    const serialized = serializeSearchParams(state);
    expect(serialized.get('q')).toBe('privacidad');
    expect(serialized.get('audiencia')).toBe('docentes,estudiantes');
    expect(serialized.get('orden')).toBe('title-asc');
  });

  it('usa valores por defecto con parámetros vacíos o no válidos', () => {
    const state = parseSearchParams(new URLSearchParams('orden=invalido'));
    expect(state.order).toBe('date-desc');
    expect(state.query).toBe('');
    expect(state.audiences).toEqual([]);
  });
});
