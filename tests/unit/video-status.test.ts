import { describe, expect, it } from 'vitest';
import { isComingSoon } from '../../src/utils/video-status';

describe('isComingSoon', () => {
  it('marca como próximamente un borrador sin vídeo', () => {
    expect(isComingSoon({ status: 'draft', videoId: null, videoUrl: null })).toBe(true);
  });

  it('no marca como próximamente un borrador con vídeo de YouTube', () => {
    expect(isComingSoon({ status: 'draft', videoId: 'CvFWgBjG80c', videoUrl: null })).toBe(false);
  });

  it('no marca como próximamente un vídeo publicado', () => {
    expect(isComingSoon({ status: 'published', videoId: null, videoUrl: null })).toBe(false);
  });
});
