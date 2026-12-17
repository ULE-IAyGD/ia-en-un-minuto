import { stripMarkdown } from './body';
import {
  getAudiences,
  getCategories,
  getCategoryGroups,
  videoUrl,
  type VideoEntry,
} from './content';
import type { SearchIndexVideo } from './search';

export async function buildSearchIndex(videos: VideoEntry[]): Promise<SearchIndexVideo[]> {
  const [audiences, categories, groups] = await Promise.all([
    getAudiences(),
    getCategories(),
    getCategoryGroups(),
  ]);

  const audienceMap = new Map(audiences.map((audience) => [audience.id, audience.data.name]));
  const categoryMap = new Map(
    categories.map((category) => [
      category.id,
      {
        name: category.data.name,
        groupName: groups.find((group) => group.id === category.data.group.id)?.data.name ?? '',
      },
    ]),
  );

  return videos.map((video) => {
    const audienceNames = video.data.audiences.map(
      (audience) => audienceMap.get(audience.id) ?? audience.id,
    );
    const categoryEntries = video.data.categories.map((category) => categoryMap.get(category.id));
    const categoryNames = categoryEntries.map((category) => category?.name ?? '').filter(Boolean);
    const groupNames = categoryEntries.map((category) => category?.groupName ?? '').filter(Boolean);

    return {
      slug: video.data.slug,
      title: video.data.title,
      description: video.data.description,
      body: stripMarkdown(video.body ?? ''),
      audiences: video.data.audiences.map((audience) => audience.id),
      audienceNames,
      categories: video.data.categories.map((category) => category.id),
      categoryNames,
      groupNames: [...new Set(groupNames)],
      tags: video.data.tags,
      level: video.data.level,
      language: video.data.language,
      durationSeconds: video.data.durationSeconds,
      publicationDate: video.data.publicationDate?.toISOString() ?? null,
      featured: video.data.featured,
      thumbnail: video.data.thumbnail,
      url: videoUrl(video),
      status: video.data.status,
    };
  });
}
