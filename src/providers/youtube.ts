import type { ProviderValidation, ProviderVideoData, VideoProvider } from './types';

const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

function validateYoutube(video: ProviderVideoData): ProviderValidation {
  if (!video.videoId) {
    return { valid: false, errors: ['El proveedor YouTube requiere videoId.'] };
  }

  if (!YOUTUBE_ID_PATTERN.test(video.videoId)) {
    return { valid: false, errors: ['El identificador de YouTube no es válido.'] };
  }

  return { valid: true, errors: [] };
}

export const youtubeProvider: VideoProvider = {
  id: 'youtube',
  label: 'YouTube',
  renderKind: 'iframe',
  validate: validateYoutube,
  getEmbedUrl(video) {
    if (!validateYoutube(video).valid || !video.videoId) {
      return null;
    }

    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
      video.videoId,
    )}?autoplay=1&playsinline=1&rel=0`;
  },
  getExternalUrl(video) {
    if (!validateYoutube(video).valid || !video.videoId) {
      return null;
    }

    return `https://www.youtube.com/watch?v=${encodeURIComponent(video.videoId)}`;
  },
};
