import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { audienceSchema, categoryGroupSchema, categorySchema } from './schemas/taxonomy';
import { referenceCategorySchema, referenceSchema } from './schemas/reference';
import { videoSchema } from './schemas/video';

const videos = defineCollection({
  loader: glob({ base: './src/content/videos', pattern: '**/*.md' }),
  schema: videoSchema,
});

const audiences = defineCollection({
  loader: file('./src/content/audiences.json'),
  schema: audienceSchema,
});

const categoryGroups = defineCollection({
  loader: file('./src/content/category-groups.json'),
  schema: categoryGroupSchema,
});

const categories = defineCollection({
  loader: file('./src/content/categories.json'),
  schema: categorySchema,
});

const referenceCategories = defineCollection({
  loader: file('./src/content/reference-categories.json'),
  schema: referenceCategorySchema,
});

const references = defineCollection({
  loader: file('./src/content/references.json'),
  schema: referenceSchema,
});

export const collections = {
  videos,
  audiences,
  categoryGroups,
  categories,
  referenceCategories,
  references,
};
