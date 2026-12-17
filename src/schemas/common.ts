import { z } from 'astro/zod';

export const idSchema = z
  .string()
  .min(1)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'El identificador debe usar minúsculas, dígitos y guiones.');

export const slugSchema = z
  .string()
  .min(1)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'El slug debe usar minúsculas, dígitos y guiones.');

export const localImagePathSchema = z
  .string()
  .min(1)
  .max(200)
  .refine(
    (value) =>
      !value.startsWith('http://') && !value.startsWith('https://') && !value.includes('..'),
    'La imagen debe ser una ruta local.',
  )
  .refine((value) => /^[A-Za-z0-9._/-]+$/.test(value), 'La ruta de la imagen no es válida.');
