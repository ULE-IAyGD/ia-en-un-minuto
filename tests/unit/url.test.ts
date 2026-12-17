import { describe, expect, it } from 'vitest';
import { isSafeHttpsUrl, isSafeLocalPath, isSafeVideoUrl, withBase } from '../../src/utils/url';

describe('URLs', () => {
  it('acepta solo HTTPS externo', () => {
    expect(isSafeHttpsUrl('https://example.com/video.mp4')).toBe(true);
    expect(isSafeHttpsUrl('http://example.com/video.mp4')).toBe(false);
    expect(isSafeHttpsUrl('javascript:alert(1)')).toBe(false);
  });

  it('acepta rutas locales seguras', () => {
    expect(isSafeLocalPath('videos/demo.mp4')).toBe(true);
    expect(isSafeLocalPath('/videos/demo.mp4')).toBe(true);
    expect(isSafeLocalPath('../secreto.mp4')).toBe(false);
    expect(isSafeLocalPath('https://example.com/video.mp4')).toBe(false);
  });

  it('valida URLs de vídeo', () => {
    expect(isSafeVideoUrl('videos/demo.mp4')).toBe(true);
    expect(isSafeVideoUrl('https://example.com/video.mp4')).toBe(true);
    expect(isSafeVideoUrl('data:text/html,hola')).toBe(false);
    expect(isSafeVideoUrl('javascript:alert(1)')).toBe(false);
  });

  it('antepone la ruta base', () => {
    expect(withBase('/videos/')).toBe('/videos/');
    expect(withBase('images/videos/placeholder.svg')).toBe('/images/videos/placeholder.svg');
  });
});
