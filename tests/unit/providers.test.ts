import { describe, expect, it } from 'vitest';
import { getProvider } from '../../src/providers/registry';
import type { ProviderVideoData } from '../../src/providers/types';

const baseVideo: ProviderVideoData = {
  provider: 'youtube',
  videoId: 'abcdefghijk',
  videoUrl: null,
};

describe('proveedor YouTube', () => {
  it('valida identificadores de 11 caracteres', () => {
    const provider = getProvider('youtube');
    expect(provider).toBeDefined();
    expect(provider?.validate(baseVideo).valid).toBe(true);
    expect(provider?.validate({ ...baseVideo, videoId: 'corto' }).valid).toBe(false);
    expect(provider?.validate({ ...baseVideo, videoId: null }).valid).toBe(false);
  });

  it('genera una URL de incrustación con privacidad mejorada y reproducción tras la acción', () => {
    const provider = getProvider('youtube');
    const embedUrl = provider?.getEmbedUrl(baseVideo);
    expect(embedUrl).toContain('https://www.youtube-nocookie.com/embed/abcdefghijk');
    expect(embedUrl).toContain('autoplay=1');
    expect(embedUrl).toContain('playsinline=1');
    expect(provider?.getExternalUrl(baseVideo)).toBe('https://www.youtube.com/watch?v=abcdefghijk');
  });

  it('no genera URLs si el identificador no es válido', () => {
    const provider = getProvider('youtube');
    expect(provider?.getEmbedUrl({ ...baseVideo, videoId: 'x' })).toBeNull();
    expect(provider?.getExternalUrl({ ...baseVideo, videoId: 'x' })).toBeNull();
  });
});

describe('proveedor HTML5', () => {
  it('acepta rutas locales y URLs HTTPS', () => {
    const provider = getProvider('html5');
    expect(
      provider?.validate({ provider: 'html5', videoId: null, videoUrl: 'videos/demo.mp4' }).valid,
    ).toBe(true);
    expect(
      provider?.validate({
        provider: 'html5',
        videoId: null,
        videoUrl: 'https://example.com/video.mp4',
      }).valid,
    ).toBe(true);
  });

  it('rechaza URLs inseguras', () => {
    const provider = getProvider('html5');
    expect(
      provider?.validate({ provider: 'html5', videoId: null, videoUrl: 'javascript:alert(1)' })
        .valid,
    ).toBe(false);
    expect(
      provider?.validate({
        provider: 'html5',
        videoId: null,
        videoUrl: 'http://example.com/video.mp4',
      }).valid,
    ).toBe(false);
    expect(provider?.validate({ provider: 'html5', videoId: null, videoUrl: null }).valid).toBe(
      false,
    );
  });
});

describe('registro de proveedores', () => {
  it('solo expone proveedores autorizados', () => {
    expect(getProvider('youtube')).toBeDefined();
    expect(getProvider('html5')).toBeDefined();
    expect(getProvider('desconocido')).toBeUndefined();
  });
});
