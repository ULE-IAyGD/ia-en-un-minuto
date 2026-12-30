import { reference } from 'astro:content';
import { z } from 'astro/zod';
import { idSchema } from './common';

const httpsUrlSchema = z.string().refine((value) => {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}, 'La URL debe ser una URL HTTPS válida.');

export const referenceTypeSchema = z.enum([
  'normative',
  'scientific-article',
  'technical-report',
  'institutional-guide',
  'divulgative',
]);

export const referenceIconSchema = z.enum([
  'institution',
  'normative',
  'competences',
  'wellbeing',
  'research',
  'technical',
  'ethics',
  'security',
  'divulgative',
]);

export const referenceCategorySchema = z.object({
  id: idSchema,
  name: z.string().min(1).max(120),
  description: z.string().max(500).default(''),
  icon: referenceIconSchema,
  order: z.number().int().nonnegative().default(0),
});

const relatedPartSchema = z.object({
  id: idSchema,
  label: z.string().min(1).max(120),
  title: z.string().min(1).max(240).nullable().default(null),
  description: z.string().min(1).max(600).nullable().default(null),
  url: httpsUrlSchema.nullable().default(null),
});

const referenceLinkSchema = z.object({
  label: z.string().min(1).max(200),
  url: httpsUrlSchema,
  note: z.string().min(1).max(300).nullable().default(null),
});

export const referenceSchema = z.object({
  id: idSchema,
  title: z.string().min(1).max(300),
  authors: z.array(z.string().min(1).max(160)).default([]),
  year: z.number().int().min(1000).max(2100).nullable().default(null),
  institution: z.string().min(1).max(200).nullable().default(null),
  publisher: z.string().min(1).max(200).nullable().default(null),
  journal: z.string().min(1).max(200).nullable().default(null),
  type: referenceTypeSchema,
  category: reference('referenceCategories'),
  description: z.string().min(1).max(600).nullable().default(null),
  citation: z.string().min(1).max(800),
  doi: z
    .string()
    .regex(/^10\.\d{4,9}\/\S+$/, 'El DOI no tiene un formato válido.')
    .nullable()
    .default(null),
  url: httpsUrlSchema.nullable().default(null),
  urlLabel: z.string().min(1).max(160).nullable().default(null),
  alternativeUrls: z.array(referenceLinkSchema).default([]),
  tags: z.array(z.string().min(1).max(80)).default([]),
  relatedVideos: z.array(reference('videos')).default([]),
  relatedParts: z.array(relatedPartSchema).default([]),
  verificationPending: z.array(z.string().min(1).max(160)).default([]),
});

export type ReferenceData = z.infer<typeof referenceSchema>;
export type ReferenceCategoryData = z.infer<typeof referenceCategorySchema>;
export type ReferenceType = z.infer<typeof referenceTypeSchema>;
export type ReferenceIcon = z.infer<typeof referenceIconSchema>;
