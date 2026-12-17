import { html5Provider } from './html5';
import type { VideoProvider } from './types';
import { youtubeProvider } from './youtube';

export const providers: Record<string, VideoProvider> = {
  youtube: youtubeProvider,
  html5: html5Provider,
};

export const SUPPORTED_PROVIDERS = Object.values(providers);

export function getProvider(id: string): VideoProvider | undefined {
  return providers[id];
}
