import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { guides, type Guide } from '../config/guides';
import { withBase } from './url';

export type VideoEntry = CollectionEntry<'videos'>;
export type ReferenceEntry = CollectionEntry<'references'>;
export type AudienceEntry = CollectionEntry<'audiences'>;
export type CategoryGroupEntry = CollectionEntry<'categoryGroups'>;
export type CategoryEntry = CollectionEntry<'categories'>;

export function isDemoMode(): boolean {
  return import.meta.env.DEV;
}

function sortByTitle(videos: VideoEntry[]): VideoEntry[] {
  return videos.sort((a, b) => a.data.title.localeCompare(b.data.title, 'es'));
}

function sortByDateDesc(videos: VideoEntry[]): VideoEntry[] {
  return videos.sort((a, b) => {
    const aDate = a.data.publicationDate?.valueOf() ?? 0;
    const bDate = b.data.publicationDate?.valueOf() ?? 0;
    if (aDate !== bDate) {
      return bDate - aDate;
    }
    return a.data.title.localeCompare(b.data.title, 'es');
  });
}

export async function getVideos(options: { includeDrafts?: boolean } = {}): Promise<VideoEntry[]> {
  const includeDrafts = options.includeDrafts ?? isDemoMode();
  const videos = await getCollection(
    'videos',
    ({ data }) => includeDrafts || data.status !== 'draft',
  );
  return sortByTitle(videos);
}

export async function getListedVideos(): Promise<VideoEntry[]> {
  const includeDrafts = isDemoMode();
  const videos = await getCollection(
    'videos',
    ({ data }) => data.status === 'published' || (includeDrafts && data.status === 'draft'),
  );
  return sortByDateDesc(videos);
}

export async function getPublicVideos(): Promise<VideoEntry[]> {
  const includeDrafts = isDemoMode();
  const videos = await getCollection(
    'videos',
    ({ data }) => data.status !== 'draft' || includeDrafts,
  );
  return sortByDateDesc(videos);
}

export async function getFeaturedVideos(limit = 3): Promise<VideoEntry[]> {
  const videos = await getListedVideos();
  return videos.filter((video) => video.data.featured).slice(0, limit);
}

export async function getLatestVideos(limit = 6): Promise<VideoEntry[]> {
  const videos = await getListedVideos();
  return videos.slice(0, limit);
}

export async function getVideoBySlug(slug: string): Promise<VideoEntry | undefined> {
  const entry = await getEntry('videos', slug);
  if (entry) {
    return entry;
  }

  const videos = await getVideos({ includeDrafts: true });
  return videos.find((video) => video.data.slug === slug);
}

export async function getAudiences(): Promise<AudienceEntry[]> {
  const audiences = await getCollection('audiences');
  return audiences.sort((a, b) => a.data.order - b.data.order);
}

export async function getCategoryGroups(): Promise<CategoryGroupEntry[]> {
  const groups = await getCollection('categoryGroups');
  return groups.sort((a, b) => a.data.order - b.data.order);
}

export async function getCategories(): Promise<CategoryEntry[]> {
  const categories = await getCollection('categories');
  return categories.sort((a, b) => a.data.order - b.data.order);
}

export interface TaxonomyMaps {
  audienceNames: Map<string, string>;
  categoryNames: Map<string, string>;
  audiencesById: Map<string, AudienceEntry>;
  categoriesById: Map<string, CategoryEntry>;
  groupsById: Map<string, CategoryGroupEntry>;
}

export async function getTaxonomyMaps(): Promise<TaxonomyMaps> {
  const [audiences, categories, groups] = await Promise.all([
    getAudiences(),
    getCategories(),
    getCategoryGroups(),
  ]);

  return {
    audienceNames: new Map(audiences.map((audience) => [audience.id, audience.data.name])),
    categoryNames: new Map(categories.map((category) => [category.id, category.data.name])),
    audiencesById: new Map(audiences.map((audience) => [audience.id, audience])),
    categoriesById: new Map(categories.map((category) => [category.id, category])),
    groupsById: new Map(groups.map((group) => [group.id, group])),
  };
}

export function videoAudienceNames(video: VideoEntry, maps: TaxonomyMaps): string[] {
  return video.data.audiences.map((audience) => maps.audienceNames.get(audience.id) ?? audience.id);
}

export function videoCategoryNames(video: VideoEntry, maps: TaxonomyMaps): string[] {
  return video.data.categories.map(
    (category) => maps.categoryNames.get(category.id) ?? category.id,
  );
}

export async function getVideosByAudience(audienceId: string): Promise<VideoEntry[]> {
  const videos = await getListedVideos();
  return videos.filter((video) =>
    video.data.audiences.some((audience) => audience.id === audienceId),
  );
}

export async function getVideosByCategory(categoryId: string): Promise<VideoEntry[]> {
  const videos = await getListedVideos();
  return videos.filter((video) =>
    video.data.categories.some((category) => category.id === categoryId),
  );
}

export async function getVideosByGroup(groupId: string): Promise<VideoEntry[]> {
  const categories = await getCategories();
  const categoryIds = new Set(
    categories
      .filter((category) => category.data.group.id === groupId)
      .map((category) => category.id),
  );
  const videos = await getListedVideos();
  return videos.filter((video) =>
    video.data.categories.some((category) => categoryIds.has(category.id)),
  );
}

export async function getRelatedVideos(video: VideoEntry, limit = 3): Promise<VideoEntry[]> {
  const listed = await getListedVideos();
  const manualIds = new Set(video.data.relatedVideos.map((related) => related.id));
  const categoryIds = new Set(video.data.categories.map((category) => category.id));
  const tagSet = new Set(video.data.tags);

  const scored = listed
    .filter((candidate) => candidate.id !== video.id)
    .map((candidate) => {
      const manual = manualIds.has(candidate.id) ? 10 : 0;
      const sharedCategories = candidate.data.categories.filter((category) =>
        categoryIds.has(category.id),
      ).length;
      const sharedTags = candidate.data.tags.filter((tag) => tagSet.has(tag)).length;
      return { candidate, score: manual + sharedCategories * 3 + sharedTags };
    })
    .filter(({ score }) => score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || a.candidate.data.title.localeCompare(b.candidate.data.title, 'es'),
    );

  return scored.slice(0, limit).map(({ candidate }) => candidate);
}

export function getGuidesForVideo(video: VideoEntry): Guide[] {
  return video.data.guideIds
    .map((id) => guides.find((guide) => guide.id === id))
    .filter((guide): guide is Guide => Boolean(guide));
}

export function videoUrl(video: VideoEntry): string {
  return withBase(`/videos/${video.data.slug}/`);
}

export function audienceUrl(audience: AudienceEntry): string {
  return withBase(`/colectivos/${audience.id}/`);
}

export function categoryUrl(category: CategoryEntry): string {
  return withBase(`/tematicas/${category.id}/`);
}

export function groupUrl(group: CategoryGroupEntry): string {
  return withBase(`/tematicas/${group.id}/`);
}
