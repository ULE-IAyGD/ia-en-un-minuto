export const videoRequestEmail = 'ia@unileon.es';

export const videoRequestSubject = 'Propuesta de vídeo corto — IA en la ULE en un minuto';

export interface VideoRequestFields {
  topic: string;
  audience?: string;
  name?: string;
  email?: string;
  comments?: string;
}

function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export function buildVideoRequestMailto(fields: VideoRequestFields): string {
  const lines = [
    'Propuesta de vídeo corto para IA en la ULE en un minuto',
    '',
    `Tema o idea: ${singleLine(fields.topic)}`,
  ];

  if (fields.audience && singleLine(fields.audience)) {
    lines.push(`Colectivo destinatario: ${singleLine(fields.audience)}`);
  }
  if (fields.name && singleLine(fields.name)) {
    lines.push(`Nombre: ${singleLine(fields.name)}`);
  }
  if (fields.email && singleLine(fields.email)) {
    lines.push(`Correo de contacto: ${singleLine(fields.email)}`);
  }
  if (fields.comments && fields.comments.trim()) {
    lines.push('', 'Comentarios:', fields.comments.trim());
  }

  const body = lines.join('\n');

  return `mailto:${videoRequestEmail}?subject=${encodeURIComponent(
    videoRequestSubject,
  )}&body=${encodeURIComponent(body)}`;
}
