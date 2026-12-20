export const navigation = [
  { label: 'Inicio', href: '/' },
  { label: 'Vídeos', href: '/videos/' },
  { label: 'Colectivos', href: '/colectivos/' },
  { label: 'Temáticas', href: '/tematicas/' },
  { label: 'Guías', href: '/guias/' },
  { label: 'Referencias', href: '/referencias/' },
  { label: 'Propón un vídeo', href: '/solicitar-video/' },
] as const;

export const levels = {
  basic: 'Básico',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
} as const;

export type Level = keyof typeof levels;

export const supportedLanguages = ['es'] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

export const languageLabels: Record<string, string> = {
  es: 'Español',
};

export const durationBuckets = [
  { id: 'short', label: 'Menos de 60 s', min: 0, max: 59 },
  { id: 'standard', label: 'Entre 60 y 90 s', min: 60, max: 90 },
  { id: 'long', label: 'Más de 90 s', min: 91, max: Number.POSITIVE_INFINITY },
] as const;

export type DurationBucketId = (typeof durationBuckets)[number]['id'];

export const privacyNotice =
  'Este vídeo está alojado en un servicio externo. Al reproducirlo, se establecerá una conexión con dicho servicio, sujeto a sus propias condiciones y políticas de privacidad.';

export const demoNotice =
  'Modo de demostración local: se muestran borradores que no se publican en la web de producción.';

export const emptyCatalogNotice =
  'Todavía no hay vídeos publicados. Las propuestas editoriales están en estado borrador y no se muestran en la web pública.';

export const comingSoonLabel = 'Saldrá pronto';

export const comingSoonDurationLabel = 'Duración por confirmar';

export const aiGenerationNotice =
  'Los vídeos se han generado con diferentes herramientas de inteligencia artificial, como Google Gemini.';

export const searchPlaceholder = 'Buscar por título, tema, colectivo o transcripción';

export const defaultSeoDescription =
  'Microformación en inteligencia artificial de la Universidad de León: vídeos breves, recursos abiertos y uso crítico, responsable y seguro de la IA.';
