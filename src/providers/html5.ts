import { isSafeVideoUrl } from '../utils/url';
import type { ProviderValidation, ProviderVideoData, VideoProvider } from './types';

function validateHtml5(video: ProviderVideoData): ProviderValidation {
  if (!video.videoUrl) {
    return { valid: false, errors: ['El proveedor HTML5 requiere videoUrl.'] };
  }

  if (!isSafeVideoUrl(video.videoUrl)) {
    return { valid: false, errors: ['La URL del vídeo HTML5 no es segura.'] };
  }

  return { valid: true, errors: [] };
}

export const html5Provider: VideoProvider = {
  id: 'html5',
  label: 'Vídeo HTML5',
  renderKind: 'video',
  validate: validateHtml5,
  getEmbedUrl(video) {
    return validateHtml5(video).valid ? video.videoUrl : null;
  },
  getExternalUrl(video) {
    return validateHtml5(video).valid ? video.videoUrl : null;
  },
};
