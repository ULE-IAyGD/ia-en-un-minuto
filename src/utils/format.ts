import { levels, languageLabels } from '../config/site';

export function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function formatDate(value: Date | null | undefined): string {
  if (!value) {
    return 'Pendiente';
  }

  return new Intl.DateTimeFormat('es-ES', { dateStyle: 'long' }).format(value);
}

export function formatLevel(level: keyof typeof levels): string {
  return levels[level];
}

export function formatLanguage(language: string): string {
  return languageLabels[language] ?? language;
}

export function formatAudienceList(names: string[]): string {
  return names.join(', ');
}
