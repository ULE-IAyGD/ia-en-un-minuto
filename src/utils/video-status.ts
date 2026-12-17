export interface VideoAvailability {
  status: string;
  videoId: string | null;
  videoUrl: string | null;
}

export function isComingSoon(video: VideoAvailability): boolean {
  return video.status === 'draft' && !video.videoId && !video.videoUrl;
}
