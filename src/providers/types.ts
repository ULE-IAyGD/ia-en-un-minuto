export interface ProviderVideoData {
  provider: string;
  videoId: string | null;
  videoUrl: string | null;
}

export interface ProviderValidation {
  valid: boolean;
  errors: string[];
}

export interface VideoProvider {
  id: string;
  label: string;
  renderKind: 'iframe' | 'video';
  validate(video: ProviderVideoData): ProviderValidation;
  getEmbedUrl(video: ProviderVideoData): string | null;
  getExternalUrl(video: ProviderVideoData): string | null;
}
