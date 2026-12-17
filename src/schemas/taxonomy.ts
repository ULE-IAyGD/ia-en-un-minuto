import { reference } from 'astro:content';
import { z } from 'astro/zod';
import { idSchema } from './common';

export const audienceSchema = z.object({
  id: idSchema,
  name: z.string().min(1).max(80),
  description: z.string().max(300).default(''),
  order: z.number().int().nonnegative().default(0),
});

export const categoryGroupSchema = z.object({
  id: idSchema,
  name: z.string().min(1).max(80),
  description: z.string().max(300).default(''),
  order: z.number().int().nonnegative().default(0),
});

export const categorySchema = z.object({
  id: idSchema,
  name: z.string().min(1).max(80),
  description: z.string().max(300).default(''),
  group: reference('categoryGroups'),
  order: z.number().int().nonnegative().default(0),
});
