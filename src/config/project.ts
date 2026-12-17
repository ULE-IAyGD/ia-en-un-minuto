export const project = {
  name: 'IA en la ULE en un minuto',
  shortName: 'IA en un minuto',
  subtitle: 'Microformación en inteligencia artificial',
  description:
    'Plataforma abierta de microformación en inteligencia artificial de la Universidad de León.',
  repository: 'ia-en-un-minuto',
  organization: 'ULE-IAyGD',
  repositoryUrl: 'https://github.com/ULE-IAyGD/ia-en-un-minuto',
  websiteUrl: 'https://ule-iaygd.github.io/ia-en-un-minuto/',
  institutionalUrl: 'https://ia.unileon.es/',
  language: 'es',
  visibility: 'public',
  responsibleUnit: 'Área de Inteligencia Artificial y Gobierno del Dato',
  institution: 'Universidad de León',
  site: 'https://ule-iaygd.github.io',
  base: '/ia-en-un-minuto/',
} as const;

export type Project = typeof project;
