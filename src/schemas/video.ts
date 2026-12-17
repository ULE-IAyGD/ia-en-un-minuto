import { reference } from 'astro:content';
import { z } from 'astro/zod';
import { supportedLanguages } from '../config/site';
import { getProvider } from '../providers/registry';
import { idSchema, localImagePathSchema, slugSchema } from './common';

export const videoSchema = z
  .object({
    id: idSchema,
    slug: slugSchema,
    title: z.string().min(1).max(120),
    description: z.string().min(1).max(300),
    provider: z.string().refine((value) => getProvider(value) !== undefined, {
      message: 'Proveedor audiovisual no autorizado.',
    }),
    videoId: z.string().nullable().default(null),
    videoUrl: z.string().nullable().default(null),
    durationSeconds: z.number().int().positive().max(3600),
    audiences: z.array(reference('audiences')).min(1),
    categories: z.array(reference('categories')).min(1),
    tags: z.array(z.string().min(1).max(40)).default([]),
    level: z.enum(['basic', 'intermediate', 'advanced']),
    language: z.enum(supportedLanguages).default('es'),
    publicationDate: z.coerce.date().nullable().default(null),
    lastReviewDate: z.coerce.date().nullable().default(null),
    featured: z.boolean().default(false),
    status: z.enum(['draft', 'published', 'archived']),
    thumbnail: localImagePathSchema.nullable().default(null),
    aiAssisted: z.boolean().default(false),
    aiDisclosure: z.string().max(500).nullable().default(null),
    relatedVideos: z.array(reference('videos')).default([]),
    guideIds: z.array(z.string().min(1).max(80)).default([]),
  })
  .superRefine((video, context) => {
    const provider = getProvider(video.provider);

    if (provider) {
      const providerValidation = provider.validate(video);
      if (video.status !== 'draft' && !providerValidation.valid) {
        for (const error of providerValidation.errors) {
          context.addIssue({ code: 'custom', message: error, path: ['provider'] });
        }
      }
    }

    if (video.status === 'draft') {
      return;
    }

    if (!video.publicationDate) {
      context.addIssue({
        code: 'custom',
        message: 'La fecha de publicación es obligatoria para vídeos publicados o archivados.',
        path: ['publicationDate'],
      });
    }

    if (!video.lastReviewDate) {
      context.addIssue({
        code: 'custom',
        message: 'La fecha de última revisión es obligatoria para vídeos publicados o archivados.',
        path: ['lastReviewDate'],
      });
    }

    if (!video.thumbnail) {
      context.addIssue({
        code: 'custom',
        message: 'La miniatura local es obligatoria para vídeos publicados o archivados.',
        path: ['thumbnail'],
      });
    }
  });

export type VideoData = z.infer<typeof videoSchema>;
